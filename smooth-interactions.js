/**
 * Smooth interactions — sixteen vanilla HTML/CSS/JS micro-interaction studies.
 * Zero libraries, critically damped springs, translate-only FLIP, optical blur swaps,
 * rolling tabular numerals, pointer-driven 3D sheen, and frosted-glass drag-and-drop.
 */
(function () {
  'use strict';

  var EASE_OUT = 'cubic-bezier(0.22, 1, 0.36, 1)';

  function isReduced() {
    return document.documentElement.getAttribute('data-motion') === 'reduce';
  }

  function createSpring(opts) {
    var stiffness = opts.stiffness || 440;
    var damping = opts.damping || 34;
    var mass = opts.mass || 0.9;
    var x = opts.value || 0;
    var target = x;
    var v = 0;
    var raf = 0;
    var lastT = 0;

    function tick(now) {
      if (!lastT) lastT = now;
      var dt = Math.min((now - lastT) / 1000, 0.032);
      lastT = now;

      var force = -stiffness * (x - target);
      var accel = (force - damping * v) / mass;
      v += accel * dt;
      x += v * dt;

      opts.onUpdate(x, v);

      if (Math.abs(target - x) < 0.05 && Math.abs(v) < 0.05) {
        x = target;
        v = 0;
        raf = 0;
        lastT = 0;
        opts.onUpdate(x, 0);
        if (opts.onRest) opts.onRest();
        return;
      }
      raf = requestAnimationFrame(tick);
    }

    return {
      get: function () { return x; },
      setTarget: function (next) {
        target = next;
        if (isReduced()) {
          if (raf) cancelAnimationFrame(raf);
          raf = 0;
          lastT = 0;
          x = next;
          v = 0;
          opts.onUpdate(x, 0);
          if (opts.onRest) opts.onRest();
          return;
        }
        if (!raf) {
          lastT = 0;
          raf = requestAnimationFrame(tick);
        }
      },
      snap: function (next) {
        if (raf) cancelAnimationFrame(raf);
        raf = 0;
        lastT = 0;
        x = next;
        target = next;
        v = 0;
        opts.onUpdate(x, 0);
      }
    };
  }

  function flipElements(els, mutate, opts) {
    opts = opts || {};
    var duration = opts.duration || 320;
    var stagger = opts.stagger || 0;
    var firstRects = new Map();

    els.forEach(function (el) {
      if (!el || !el.isConnected) return;
      if (el._flipAnim) {
        el._flipAnim.cancel();
        el._flipAnim = null;
      }
      firstRects.set(el, el.getBoundingClientRect());
    });

    mutate();

    if (isReduced()) return;

    var index = 0;
    firstRects.forEach(function (first, el) {
      if (!el.isConnected) return;
      var last = el.getBoundingClientRect();
      var dx = first.left - last.left;
      var dy = first.top - last.top;
      if (Math.abs(dx) < 0.5 && Math.abs(dy) < 0.5) return;

      var anim = el.animate(
        [
          { transform: 'translate3d(' + dx + 'px, ' + dy + 'px, 0)' },
          { transform: 'translate3d(0, 0, 0)' }
        ],
        {
          duration: duration,
          delay: index * stagger,
          easing: EASE_OUT,
          fill: 'backwards'
        }
      );
      el._flipAnim = anim;
      anim.onfinish = function () {
        if (el._flipAnim === anim) el._flipAnim = null;
      };
      index += 1;
    });
  }

  function initSlidingPill(groupEl, thumbEl, onChange) {
    if (!groupEl || !thumbEl) return null;
    var buttons = Array.prototype.slice.call(groupEl.querySelectorAll('.seg-btn'));
    var currentX = 0;
    var currentW = 0;

    function applyGeom() {
      thumbEl.style.transform = 'translate3d(' + currentX + 'px, 0, 0)';
      thumbEl.style.width = currentW + 'px';
    }

    var xSpring = createSpring({
      stiffness: 480,
      damping: 36,
      mass: 0.85,
      value: 0,
      onUpdate: function (val) {
        currentX = val;
        applyGeom();
      }
    });

    var wSpring = createSpring({
      stiffness: 480,
      damping: 36,
      mass: 0.85,
      value: 0,
      onUpdate: function (val) {
        currentW = val;
        applyGeom();
      }
    });

    function activeButton() {
      return groupEl.querySelector('.seg-btn[aria-selected="true"], .seg-btn.is-active') || buttons[0];
    }

    function measureAndSync(snap) {
      var btn = activeButton();
      if (!btn) return;
      var x = btn.offsetLeft;
      var w = btn.offsetWidth;
      if (snap) {
        xSpring.snap(x);
        wSpring.snap(w);
      } else {
        xSpring.setTarget(x);
        wSpring.setTarget(w);
      }
    }

    buttons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        if (btn.getAttribute('aria-selected') === 'true') return;
        buttons.forEach(function (b) {
          b.setAttribute('aria-selected', b === btn ? 'true' : 'false');
        });
        measureAndSync(false);
        if (onChange) onChange(btn);
      });
    });

    measureAndSync(true);
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(function () { measureAndSync(true); });
    }
    if (typeof ResizeObserver !== 'undefined') {
      new ResizeObserver(function () { measureAndSync(true); }).observe(groupEl);
    } else {
      window.addEventListener('resize', function () { measureAndSync(true); });
    }

    return {
      sync: function (snap) { measureAndSync(!!snap); }
    };
  }

  function buildRollerMarkup(containerEl, str) {
    containerEl.innerHTML = '';
    var cols = [];
    for (var i = 0; i < str.length; i++) {
      var ch = str.charAt(i);
      if (/[0-9]/.test(ch)) {
        var col = document.createElement('span');
        col.className = 'roller-col';
        col.setAttribute('aria-hidden', 'true');
        var strip = document.createElement('span');
        strip.className = 'roller-strip';
        for (var d = 0; d <= 9; d++) {
          var cell = document.createElement('span');
          cell.className = 'roller-cell';
          cell.textContent = String(d);
          strip.appendChild(cell);
        }
        col.appendChild(strip);
        containerEl.appendChild(col);
        var num = parseInt(ch, 10);
        strip.style.transform = 'translateY(-' + (num * 10) + '%)';
        cols.push({ type: 'digit', strip: strip, val: num });
      } else {
        var st = document.createElement('span');
        st.className = 'roller-static';
        st.setAttribute('aria-hidden', 'true');
        st.textContent = ch;
        containerEl.appendChild(st);
        cols.push({ type: 'static', el: st, val: ch });
      }
    }
    var sr = document.createElement('span');
    sr.className = 'vh';
    sr.textContent = str;
    containerEl.appendChild(sr);
    containerEl._rollerData = { str: str, cols: cols, sr: sr };
  }

  function setRollerValue(containerEl, nextVal) {
    if (!containerEl) return;
    var str = String(nextVal);
    var data = containerEl._rollerData;
    if (!data || data.str.length !== str.length) {
      buildRollerMarkup(containerEl, str);
      return;
    }
    var structureChanged = false;
    for (var i = 0; i < str.length; i++) {
      var isDig = /[0-9]/.test(str.charAt(i));
      if ((isDig && data.cols[i].type !== 'digit') || (!isDig && data.cols[i].type !== 'static')) {
        structureChanged = true;
        break;
      }
    }
    if (structureChanged) {
      buildRollerMarkup(containerEl, str);
      return;
    }
    data.str = str;
    data.sr.textContent = str;
    for (var j = 0; j < str.length; j++) {
      var ch = str.charAt(j);
      var c = data.cols[j];
      if (c.type === 'digit') {
        var d = parseInt(ch, 10);
        if (c.val !== d) {
          c.val = d;
          if (!isReduced()) {
            c.strip.classList.add('is-rolling');
            clearTimeout(c.blurTimer);
            c.blurTimer = setTimeout((function (stripRef) {
              return function () { stripRef.classList.remove('is-rolling'); };
            })(c.strip), 240);
          }
          c.strip.style.transform = 'translateY(-' + (d * 10) + '%)';
        }
      } else if (c.val !== ch) {
        c.val = ch;
        c.el.textContent = ch;
      }
    }
  }

  function animateHeight(el, mutate, opts) {
    if (!el) return;
    opts = opts || {};
    clearTimeout(el._hTimer);

    if (isReduced()) {
      mutate();
      el.style.height = opts.collapsed ? '0px' : 'auto';
      return;
    }

    var startH = el.getBoundingClientRect().height;
    el.style.height = startH + 'px';
    void el.offsetHeight;

    mutate();

    var endH;
    if (opts.collapsed) {
      endH = 0;
    } else {
      el.style.height = 'auto';
      endH = el.scrollHeight;
      el.style.height = startH + 'px';
      void el.offsetHeight;
    }

    el.style.height = endH + 'px';
    el._hTimer = setTimeout(function () {
      if (!opts.collapsed && !opts.keepExplicit) {
        el.style.height = 'auto';
      }
    }, opts.duration || 320);
  }

  function blurSwapUpdate(el, updateFn) {
    if (!el) return;
    clearTimeout(el._swapTimer);
    if (isReduced()) {
      el.classList.remove('is-leaving', 'is-entering');
      updateFn();
      return;
    }
    el.classList.remove('is-entering');
    el.classList.add('is-leaving');
    el._swapTimer = setTimeout(function () {
      el.classList.remove('is-leaving');
      el.classList.add('is-entering');
      updateFn();
      void el.offsetHeight;
      el.classList.remove('is-entering');
    }, 135);
  }

  function copyText(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(text).catch(function () {});
    }
    try {
      var ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
    } catch (e) {}
    return Promise.resolve();
  }

  // Initialize existing .roller elements cleanly on load
  Array.prototype.forEach.call(document.querySelectorAll('.roller'), function (el) {
    setRollerValue(el, el.textContent.trim());
  });

  // Sticky jump bar scrollspy
  (function initJumpSpy() {
    var jumpEl = document.querySelector('.jump');
    var links = Array.prototype.slice.call(document.querySelectorAll('.jump a'));
    if (!links.length || typeof IntersectionObserver === 'undefined') return;
    var map = {};
    links.forEach(function (a) {
      var id = (a.getAttribute('href') || '').replace('#', '');
      if (id) map[id] = a;
    });
    var currentId = 'onboarding';
    function setActive(id) {
      if (!map[id]) return;
      currentId = id;
      links.forEach(function (a) {
        a.setAttribute('aria-current', a === map[id] ? 'true' : 'false');
      });
      if (jumpEl && jumpEl.scrollTo) {
        var el = map[id];
        var left = el.offsetLeft - (jumpEl.clientWidth - el.offsetWidth) / 2;
        jumpEl.scrollTo({ left: Math.max(0, left), behavior: isReduced() ? 'auto' : 'smooth' });
      }
    }
    setActive(currentId);

    var io = new IntersectionObserver(function (entries) {
      var best = null;
      entries.forEach(function (entry) {
        if (entry.isIntersecting && (!best || entry.intersectionRatio > best.intersectionRatio)) {
          best = entry;
        }
      });
      if (best && best.target && best.target.id) {
        setActive(best.target.id);
      }
    }, { rootMargin: '-20% 0px -60% 0px', threshold: [0.1, 0.4] });

    Object.keys(map).forEach(function (id) {
      var sec = document.getElementById(id);
      if (sec) io.observe(sec);
    });
  })();

  /* =========================================================
     01 · Onboarding checklist
     ========================================================= */
  (function initOnboarding() {
    var card = document.getElementById('ob-card');
    var titleEl = document.getElementById('ob-title');
    var countEl = document.getElementById('ob-done-count');
    var ringSvg = document.getElementById('ob-ring-svg');
    var activeList = document.getElementById('ob-active-list');
    var completedToggle = document.getElementById('ob-completed-toggle');
    var completedNum = document.getElementById('ob-completed-num');
    var completedDrawer = document.getElementById('ob-completed-drawer');
    var completedList = document.getElementById('ob-completed-list');
    var finishCta = document.getElementById('ob-finish-cta');
    var resetBtn = document.getElementById('ob-reset');
    var dashboardBtn = document.getElementById('ob-dashboard-btn');

    var INITIAL_DONE = ['Create workspace', 'Invite teammates'];
    var INITIAL_TODO = [
      { id: 'domain', title: 'Connect a domain', note: 'Verify DNS records for custom URLs', action: 'Start', busy: 'Checking…' },
      { id: 'payments', title: 'Set up payments', note: 'Connect payouts and tax settings', action: 'Start', busy: 'Connecting…' },
      { id: 'launch', title: 'Launch your store', note: 'Publish live to your customers', action: 'Publish', busy: 'Publishing…' }
    ];

    var doneItems = [];
    var todoItems = [];
    var drawerOpen = false;
    var timers = [];

    // Build 5-segment SVG ring
    var R = 16;
    var C = 2 * Math.PI * R;
    var segLen = C / 5 - 5;
    var segNodes = [];
    for (var i = 0; i < 5; i++) {
      var c = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
      c.setAttribute('class', 'ob-ring-seg');
      c.setAttribute('cx', '20');
      c.setAttribute('cy', '20');
      c.setAttribute('r', String(R));
      c.setAttribute('stroke-dasharray', segLen.toFixed(2) + ' ' + C.toFixed(2));
      c.setAttribute('transform', 'rotate(' + (i * 72) + ' 20 20)');
      ringSvg.appendChild(c);
      segNodes.push(c);
    }

    function updateRing(doneCount) {
      segNodes.forEach(function (node, idx) {
        node.classList.toggle('is-done', idx < doneCount);
      });
    }

    function addDoneItem(label) {
      var item = document.createElement('div');
      item.className = 'ob-done-item';
      item.innerHTML = '<span class="ob-done-dot" aria-hidden="true">✓</span><span></span>';
      item.lastChild.textContent = label;
      completedList.appendChild(item);
      if (drawerOpen && !isReduced()) {
        completedDrawer.style.height = completedDrawer.scrollHeight + 'px';
      }
    }

    function completeStep(step, wrap, row, btn) {
      if (btn.disabled) return;
      btn.disabled = true;
      btn.innerHTML = '<span class="shimmer-text">' + step.busy + '</span>';

      var waitMs = isReduced() ? 80 : 620;
      var t1 = setTimeout(function () {
        row.classList.add('is-fading');
        var t2 = setTimeout(function () {
          var h = wrap.getBoundingClientRect().height;
          wrap.style.height = h + 'px';
          void wrap.offsetHeight;
          wrap.style.height = '0px';
          wrap.style.opacity = '0';

          doneItems.push(step.title);
          todoItems = todoItems.filter(function (s) { return s.id !== step.id; });

          setRollerValue(countEl, String(doneItems.length));
          setRollerValue(completedNum, String(doneItems.length));
          updateRing(doneItems.length);
          addDoneItem(step.title);

          if (doneItems.length === 5) {
            card.classList.add('is-complete');
            blurSwapUpdate(titleEl, function () {
              titleEl.textContent = "You’re all set";
            });
            animateHeight(finishCta, function () {
              finishCta.style.opacity = '1';
            }, { keepExplicit: false });
          }

          var t3 = setTimeout(function () {
            if (wrap.parentNode) wrap.parentNode.removeChild(wrap);
          }, isReduced() ? 10 : 340);
          timers.push(t3);
        }, isReduced() ? 10 : 180);
        timers.push(t2);
      }, waitMs);
      timers.push(t1);
    }

    function render() {
      timers.forEach(clearTimeout);
      timers = [];
      doneItems = INITIAL_DONE.slice();
      todoItems = INITIAL_TODO.slice();
      drawerOpen = false;

      card.classList.remove('is-complete');
      titleEl.textContent = 'Get started';
      setRollerValue(countEl, '2');
      setRollerValue(completedNum, '2');
      updateRing(2);

      activeList.innerHTML = '';
      todoItems.forEach(function (step) {
        var wrap = document.createElement('div');
        wrap.className = 'ob-row-wrap';
        var row = document.createElement('div');
        row.className = 'ob-row';

        var info = document.createElement('div');
        info.className = 'ob-row-info';
        var t = document.createElement('span');
        t.className = 'ob-row-title';
        t.textContent = step.title;
        var n = document.createElement('span');
        n.className = 'ob-row-note';
        n.textContent = step.note;
        info.appendChild(t);
        info.appendChild(n);

        var btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'ui-btn ui-btn--sm';
        btn.textContent = step.action;
        btn.addEventListener('click', function () {
          completeStep(step, wrap, row, btn);
        });

        row.appendChild(info);
        row.appendChild(btn);
        wrap.appendChild(row);
        activeList.appendChild(wrap);
      });

      completedList.innerHTML = '';
      doneItems.forEach(addDoneItem);
      completedToggle.setAttribute('aria-expanded', 'false');
      completedDrawer.style.height = '0px';
      finishCta.style.height = '0px';
      finishCta.style.opacity = '0';
      dashboardBtn.textContent = 'Go to dashboard →';
    }

    completedToggle.addEventListener('click', function () {
      drawerOpen = !drawerOpen;
      completedToggle.setAttribute('aria-expanded', drawerOpen ? 'true' : 'false');
      animateHeight(completedDrawer, function () {}, { collapsed: !drawerOpen });
    });

    dashboardBtn.addEventListener('click', function () {
      dashboardBtn.textContent = 'Opening dashboard…';
      setTimeout(function () {
        dashboardBtn.textContent = 'Go to dashboard →';
      }, 900);
    });

    resetBtn.addEventListener('click', render);
    render();
  })();

  /* =========================================================
     02 · Email OTP verification
     ========================================================= */
  (function initOtp() {
    var card = document.getElementById('otp-card');
    var titleEl = document.getElementById('otp-title');
    var subEl = document.getElementById('otp-sub');
    var wrap = document.getElementById('otp-boxes-wrap');
    var ring = document.getElementById('otp-focus-ring');
    var boxes = Array.prototype.slice.call(wrap.querySelectorAll('.otp-box'));
    var statusEl = document.getElementById('otp-status');
    var actionsEl = document.getElementById('otp-actions');
    var autofillBtn = document.getElementById('otp-autofill-btn');
    var wrongBtn = document.getElementById('otp-wrong-btn');
    var resetBtn = document.getElementById('otp-reset');

    var attempts = 3;
    var fillTimers = [];
    var ringX = createSpring({
      stiffness: 520,
      damping: 36,
      mass: 0.75,
      value: 0,
      onUpdate: function (val) { ring.style.transform = 'translate3d(' + val + 'px, 0, 0)'; }
    });

    function moveRingTo(idx, snap) {
      var box = boxes[idx];
      if (!box) return;
      wrap.classList.add('has-focus');
      if (snap) ringX.snap(box.offsetLeft);
      else ringX.setTarget(box.offsetLeft);
    }

    function codeValue() {
      return boxes.map(function (b) { return b.value.trim(); }).join('');
    }

    function evaluateCode() {
      var val = codeValue();
      if (val.length < 6) return;

      if (val === '204816') {
        card.classList.remove('is-error');
        card.classList.add('is-verified');
        wrap.classList.remove('has-focus');
        boxes.forEach(function (b) { b.disabled = true; });
        blurSwapUpdate(titleEl, function () { titleEl.textContent = 'Welcome back, Maya'; });
        blurSwapUpdate(subEl, function () { subEl.textContent = 'Signed in cleanly as maya@arden.studio'; });
        blurSwapUpdate(statusEl, function () {
          statusEl.classList.remove('is-error');
          statusEl.textContent = 'Code accepted · redirecting workspace…';
        });
        actionsEl.style.opacity = '0.45';
        actionsEl.style.pointerEvents = 'none';
      } else {
        attempts = Math.max(1, attempts - 1);
        card.classList.add('is-error');
        wrap.classList.remove('is-shaking');
        void wrap.offsetWidth;
        wrap.classList.add('is-shaking');
        blurSwapUpdate(statusEl, function () {
          statusEl.classList.add('is-error');
          statusEl.textContent = 'That code didn’t work · ' + attempts + (attempts === 1 ? ' attempt left' : ' attempts left');
        });
      }
    }

    function fillDigitsStaggered(digits, stepMs) {
      fillTimers.forEach(clearTimeout);
      fillTimers = [];
      card.classList.remove('is-error', 'is-verified');
      boxes.forEach(function (b) {
        b.disabled = false;
        b.value = '';
        b.classList.remove('is-filled');
      });

      var interval = isReduced() ? 0 : stepMs;
      digits.split('').forEach(function (ch, idx) {
        var t = setTimeout(function () {
          moveRingTo(idx, idx === 0);
          boxes[idx].value = ch;
          boxes[idx].classList.add('is-filled');
          if (idx === digits.length - 1) evaluateCode();
        }, idx * interval);
        fillTimers.push(t);
      });
    }

    boxes.forEach(function (box, idx) {
      box.addEventListener('focus', function () {
        moveRingTo(idx, !wrap.classList.contains('has-focus'));
      });
      box.addEventListener('input', function () {
        var digit = box.value.replace(/\D/g, '').slice(-1);
        box.value = digit;
        box.classList.toggle('is-filled', !!digit);
        card.classList.remove('is-error');
        if (digit && idx < boxes.length - 1) {
          boxes[idx + 1].focus();
        }
        evaluateCode();
      });
      box.addEventListener('keydown', function (e) {
        if (e.key === 'Backspace' && !box.value && idx > 0) {
          boxes[idx - 1].focus();
          boxes[idx - 1].value = '';
          boxes[idx - 1].classList.remove('is-filled');
        }
      });
      box.addEventListener('paste', function (e) {
        var pasted = (e.clipboardData && e.clipboardData.getData('text') || '').replace(/\D/g, '').slice(0, 6);
        if (!pasted) return;
        e.preventDefault();
        fillDigitsStaggered(pasted, 30);
      });
    });

    wrap.addEventListener('focusout', function () {
      setTimeout(function () {
        if (!wrap.contains(document.activeElement)) {
          wrap.classList.remove('has-focus');
        }
      }, 10);
    });

    autofillBtn.addEventListener('click', function () {
      fillDigitsStaggered('204816', 50);
    });

    wrongBtn.addEventListener('click', function () {
      fillDigitsStaggered('481920', 35);
    });

    function resetOtp() {
      fillTimers.forEach(clearTimeout);
      fillTimers = [];
      attempts = 3;
      card.classList.remove('is-error', 'is-verified');
      wrap.classList.remove('has-focus', 'is-shaking');
      boxes.forEach(function (b) {
        b.disabled = false;
        b.value = '';
        b.classList.remove('is-filled');
      });
      titleEl.textContent = 'Check your email';
      subEl.textContent = 'Enter the 6-digit code sent to maya@arden.studio';
      statusEl.classList.remove('is-error');
      statusEl.textContent = 'Type any code or use a preset below.';
      actionsEl.style.opacity = '';
      actionsEl.style.pointerEvents = '';
    }

    resetBtn.addEventListener('click', resetOtp);
  })();

  /* =========================================================
     03 · SDK code tabs
     ========================================================= */
  (function initSdkTabs() {
    var seg = document.getElementById('sdk-seg');
    var thumb = seg.querySelector('.seg-thumb');
    var shell = document.getElementById('sdk-code-shell');
    var pre = document.getElementById('sdk-pre');
    var codeEl = document.getElementById('sdk-code');
    var copyBtn = document.getElementById('sdk-copy-btn');

    var SNIPPETS = {
      node: {
        plain: 'import { track } from "@arden/sdk";\n\nawait track({\n  event: "checkout.completed",\n  userId: "usr_2910",\n  properties: { plan: "ultra", amount: 2400 }\n});',
        html: '<span class="tok-k">import</span> { track } <span class="tok-k">from</span> <span class="tok-s">"@arden/sdk"</span>;\n\n<span class="tok-k">await</span> <span class="tok-f">track</span>({\n  event: <span class="tok-s">"checkout.completed"</span>,\n  userId: <span class="tok-s">"usr_2910"</span>,\n  properties: { plan: <span class="tok-s">"ultra"</span>, amount: <span class="tok-f">2400</span> }\n});'
      },
      python: {
        plain: 'from arden import track\n\ntrack(\n  event="checkout.completed",\n  user_id="usr_2910",\n  properties={\n    "plan": "ultra",\n    "amount": 2400,\n    "currency": "USD"\n  }\n)',
        html: '<span class="tok-k">from</span> arden <span class="tok-k">import</span> track\n\n<span class="tok-f">track</span>(\n  event=<span class="tok-s">"checkout.completed"</span>,\n  user_id=<span class="tok-s">"usr_2910"</span>,\n  properties={\n    <span class="tok-s">"plan"</span>: <span class="tok-s">"ultra"</span>,\n    <span class="tok-s">"amount"</span>: <span class="tok-f">2400</span>,\n    <span class="tok-s">"currency"</span>: <span class="tok-s">"USD"</span>\n  }\n)'
      },
      go: {
        plain: 'arden.Track(ctx, arden.Event{\n  Name:   "checkout.completed",\n  UserID: "usr_2910",\n  Props:  arden.Props{"plan": "ultra"},\n})',
        html: 'arden.<span class="tok-f">Track</span>(ctx, arden.Event{\n  Name:   <span class="tok-s">"checkout.completed"</span>,\n  UserID: <span class="tok-s">"usr_2910"</span>,\n  Props:  arden.Props{<span class="tok-s">"plan"</span>: <span class="tok-s">"ultra"</span>},\n})'
      },
      curl: {
        plain: 'curl -X POST https://api.arden.studio/v1/track \\\n  -H "Authorization: Bearer sk_live_2910" \\\n  -d \'{"event":"checkout.completed","userId":"usr_2910"}\'',
        html: '<span class="tok-f">curl</span> -X POST https://api.arden.studio/v1/track \\\n  -H <span class="tok-s">"Authorization: Bearer sk_live_2910"</span> \\\n  -d <span class="tok-s">\'{"event":"checkout.completed","userId":"usr_2910"}\'</span>'
      }
    };

    var activeLang = 'node';
    codeEl.innerHTML = SNIPPETS.node.html;

    initSlidingPill(seg, thumb, function (btn) {
      activeLang = btn.getAttribute('data-lang');
      animateHeight(shell, function () {
        codeEl.innerHTML = SNIPPETS[activeLang].html;
        if (!isReduced()) {
          pre.classList.remove('is-blur-entering');
          void pre.offsetWidth;
          pre.classList.add('is-blur-entering');
        }
      });
    });

    var copyTimer = 0;
    copyBtn.addEventListener('click', function () {
      copyText(SNIPPETS[activeLang].plain);
      copyBtn.textContent = '✓ Copied';
      copyBtn.classList.add('ui-btn--dark');
      clearTimeout(copyTimer);
      copyTimer = setTimeout(function () {
        copyBtn.textContent = 'Copy';
        copyBtn.classList.remove('ui-btn--dark');
      }, 1500);
    });
  })();

  /* =========================================================
     04 · Soft delete & Undo pill
     ========================================================= */
  (function initSoftDelete() {
    var listEl = document.getElementById('del-list');
    var countEl = document.getElementById('del-count-num');
    var countLabel = document.getElementById('del-count-label');
    var deleteBtn = document.getElementById('del-action-btn');
    var resetBtn = document.getElementById('del-reset');
    var toastEl = document.getElementById('undo-toast');
    var toastText = document.getElementById('undo-toast-text');
    var undoBtn = document.getElementById('undo-toast-btn');
    var progressEl = document.getElementById('undo-progress');

    var FILES = [
      { id: 'f0', name: 'Brand guidelines.pdf', meta: '4.2 MB', checked: true },
      { id: 'f1', name: 'Landing page v3.fig', meta: '18.6 MB', checked: true },
      { id: 'f2', name: 'Moodboard.png', meta: '9.1 MB', checked: true },
      { id: 'f3', name: 'Q4 budget.xlsx', meta: '1.4 MB', checked: false }
    ];

    var items = [];
    var lastDeleted = [];
    var toastTimer = 0;
    var rowTimers = [];

    function updateSelectionUI() {
      var sel = items.filter(function (it) { return it.checked; }).length;
      setRollerValue(countEl, String(sel));
      countLabel.textContent = sel === 1 ? 'selected' : 'selected';
      deleteBtn.disabled = sel === 0;
    }

    function createRow(it) {
      var wrap = document.createElement('div');
      wrap.className = 'del-row-wrap';
      wrap.dataset.fileId = it.id;

      var row = document.createElement('div');
      row.className = 'del-row';
      row.setAttribute('role', 'option');
      row.setAttribute('tabindex', '0');
      row.setAttribute('aria-checked', it.checked ? 'true' : 'false');

      var chk = document.createElement('span');
      chk.className = 'del-check';
      chk.setAttribute('aria-hidden', 'true');
      chk.textContent = it.checked ? '✓' : '';

      var name = document.createElement('span');
      name.className = 'del-name';
      name.textContent = it.name;

      var meta = document.createElement('span');
      meta.className = 'del-meta';
      meta.textContent = it.meta;

      row.appendChild(chk);
      row.appendChild(name);
      row.appendChild(meta);
      wrap.appendChild(row);

      function toggle() {
        it.checked = !it.checked;
        row.setAttribute('aria-checked', it.checked ? 'true' : 'false');
        chk.textContent = it.checked ? '✓' : '';
        updateSelectionUI();
      }

      row.addEventListener('click', toggle);
      row.addEventListener('keydown', function (e) {
        if (e.key === ' ' || e.key === 'Enter') {
          e.preventDefault();
          toggle();
        }
      });

      it._wrap = wrap;
      it._row = row;
      return wrap;
    }

    function hideToast() {
      clearTimeout(toastTimer);
      toastEl.classList.remove('is-open');
      progressEl.style.transition = 'none';
      progressEl.style.transform = 'scaleX(0)';
    }

    function showToast(n) {
      clearTimeout(toastTimer);
      toastText.textContent = n + (n === 1 ? ' file deleted' : ' files deleted');
      toastEl.classList.add('is-open');
      progressEl.style.transition = 'none';
      progressEl.style.transform = 'scaleX(1)';
      void progressEl.offsetWidth;
      if (!isReduced()) {
        progressEl.style.transition = 'transform 5000ms linear';
        progressEl.style.transform = 'scaleX(0)';
      }
      toastTimer = setTimeout(hideToast, 5000);
    }

    function checkEmpty() {
      var existing = listEl.querySelector('.del-empty');
      if (items.length === 0 && !existing) {
        var em = document.createElement('p');
        em.className = 'del-empty';
        em.textContent = 'All files moved to trash.';
        listEl.appendChild(em);
      } else if (items.length > 0 && existing) {
        existing.parentNode.removeChild(existing);
      }
    }

    deleteBtn.addEventListener('click', function () {
      var toRemove = [];
      items.forEach(function (it, idx) {
        if (it.checked) toRemove.push({ item: it, index: idx });
      });
      if (!toRemove.length) return;

      lastDeleted = toRemove;
      items = items.filter(function (it) { return !it.checked; });
      updateSelectionUI();

      toRemove.forEach(function (entry, i) {
        var w = entry.item._wrap;
        var r = entry.item._row;
        var delay = isReduced() ? 0 : i * 35;
        var t1 = setTimeout(function () {
          r.classList.add('is-exiting');
          var t2 = setTimeout(function () {
            var h = w.getBoundingClientRect().height;
            w.style.height = h + 'px';
            void w.offsetHeight;
            w.style.height = '0px';
            w.style.opacity = '0';
            var t3 = setTimeout(function () {
              if (w.parentNode) w.parentNode.removeChild(w);
              checkEmpty();
            }, isReduced() ? 10 : 310);
            rowTimers.push(t3);
          }, isReduced() ? 10 : 170);
          rowTimers.push(t2);
        }, delay);
        rowTimers.push(t1);
      });

      showToast(toRemove.length);
    });

    undoBtn.addEventListener('click', function () {
      if (!lastDeleted.length) return;
      hideToast();
      var empty = listEl.querySelector('.del-empty');
      if (empty) empty.parentNode.removeChild(empty);

      var sorted = lastDeleted.slice().sort(function (a, b) { return a.index - b.index; });
      sorted.forEach(function (entry) {
        var it = entry.item;
        it.checked = true;
        var wrap = createRow(it);
        var refNode = listEl.children[entry.index] || null;
        listEl.insertBefore(wrap, refNode);
        if (!isReduced()) {
          var targetH = wrap.scrollHeight;
          wrap.style.height = '0px';
          wrap.style.opacity = '0';
          void wrap.offsetHeight;
          wrap.style.height = targetH + 'px';
          wrap.style.opacity = '1';
          setTimeout(function () { wrap.style.height = 'auto'; }, 310);
        }
        items.splice(entry.index, 0, it);
      });
      lastDeleted = [];
      updateSelectionUI();
    });

    function resetDelete() {
      rowTimers.forEach(clearTimeout);
      rowTimers = [];
      hideToast();
      lastDeleted = [];
      items = FILES.map(function (f) {
        return { id: f.id, name: f.name, meta: f.meta, checked: f.checked };
      });
      listEl.innerHTML = '';
      items.forEach(function (it) {
        listEl.appendChild(createRow(it));
      });
      updateSelectionUI();
    }

    resetBtn.addEventListener('click', resetDelete);
    resetDelete();
  })();

  /* =========================================================
     05 · Commute mode switcher
     ========================================================= */
  (function initCommute() {
    var seg = document.getElementById('commute-seg');
    var thumb = seg.querySelector('.seg-thumb');
    var minEl = document.getElementById('commute-min');
    var etaEl = document.getElementById('commute-eta');
    var viaEl = document.getElementById('commute-via');
    var lineEl = document.getElementById('commute-route-line');
    var nodeA = document.getElementById('commute-node-a');
    var nodeB = document.getElementById('commute-node-b');

    var MODES = {
      drive: { min: '16', eta: 'Arrive 8:56 AM', via: 'via Howard St · 2.6 mi · light traffic', cls: '', color: '#2563eb' },
      transit: { min: '28', eta: 'Arrive 9:08 AM', via: 'via BART & Muni · 2.9 mi · 2 stops', cls: 'is-transit', color: '#7c3aed' },
      walk: { min: '49', eta: 'Arrive 9:29 AM', via: 'via Valencia St · 2.4 mi · gentle path', cls: 'is-walk', color: '#2563eb' },
      bike: { min: '21', eta: 'Arrive 9:01 AM', via: 'via Polk St lane · 2.7 mi · tailwind', cls: 'is-bike', color: '#15803d' }
    };

    initSlidingPill(seg, thumb, function (btn) {
      var mode = MODES[btn.getAttribute('data-mode')];
      if (!mode) return;
      setRollerValue(minEl, mode.min);
      blurSwapUpdate(etaEl, function () { etaEl.textContent = mode.eta; });
      blurSwapUpdate(viaEl, function () { viaEl.textContent = mode.via; });
      lineEl.setAttribute('class', 'route-line ' + mode.cls);
      nodeA.style.stroke = mode.color;
      nodeB.style.stroke = mode.color;
    });
  })();

  /* =========================================================
     06 · 3D holographic checkout card
     ========================================================= */
  (function initHoloCheckout() {
    var seg = document.getElementById('checkout-seg');
    var thumb = seg.querySelector('.seg-thumb');
    var priceEl = document.getElementById('checkout-price');
    var periodEl = document.getElementById('checkout-period');
    var cardEl = document.getElementById('holo-card-el');
    var brandEl = document.getElementById('holo-brand');
    var numEl = document.getElementById('holo-num');
    var expEl = document.getElementById('holo-exp');
    var changeBtn = document.getElementById('holo-change-btn');
    var payBtn = document.getElementById('holo-pay-btn');
    var fbWrap = document.getElementById('checkout-feedback-wrap');
    var fbEl = document.getElementById('checkout-feedback');
    var resetBtn = document.getElementById('holo-reset');

    var isMastercard = false;
    var payTimer = 0;

    initSlidingPill(seg, thumb, function (btn) {
      var yearly = btn.getAttribute('data-bill') === 'yearly';
      setRollerValue(priceEl, yearly ? '$2,400.00' : '$250.00');
      blurSwapUpdate(periodEl, function () {
        periodEl.textContent = yearly ? 'per year' : 'per month';
      });
    });

    var rxSpring = createSpring({
      stiffness: 320, damping: 28, mass: 0.9, value: 0,
      onUpdate: function (val) { cardEl.style.setProperty('--rx', val.toFixed(2) + 'deg'); }
    });
    var rySpring = createSpring({
      stiffness: 320, damping: 28, mass: 0.9, value: 0,
      onUpdate: function (val) { cardEl.style.setProperty('--ry', val.toFixed(2) + 'deg'); }
    });

    cardEl.addEventListener('pointermove', function (e) {
      if (isReduced()) return;
      var r = cardEl.getBoundingClientRect();
      var px = Math.max(0, Math.min(1, (e.clientX - r.left) / r.width));
      var py = Math.max(0, Math.min(1, (e.clientY - r.top) / r.height));
      cardEl.classList.add('is-active');
      rxSpring.setTarget((0.5 - py) * 18);
      rySpring.setTarget((px - 0.5) * 18);
      cardEl.style.setProperty('--gx', (px * 100).toFixed(1) + '%');
      cardEl.style.setProperty('--gy', (py * 100).toFixed(1) + '%');
    });

    cardEl.addEventListener('pointerleave', function () {
      cardEl.classList.remove('is-active');
      rxSpring.setTarget(0);
      rySpring.setTarget(0);
    });

    function showFeedback(text, kind) {
      fbEl.className = 'checkout-feedback ' + kind;
      fbEl.textContent = text;
      animateHeight(fbWrap, function () {
        fbWrap.style.opacity = '1';
      });
    }

    function hideFeedback() {
      animateHeight(fbWrap, function () {
        fbWrap.style.opacity = '0';
      }, { collapsed: true });
    }

    changeBtn.addEventListener('click', function () {
      isMastercard = !isMastercard;
      cardEl.classList.toggle('is-dark', isMastercard);
      rySpring.snap(isMastercard ? -10 : 10);
      rySpring.setTarget(0);
      brandEl.textContent = isMastercard ? 'Mastercard' : 'Visa';
      numEl.textContent = isMastercard ? '•••• •••• •••• 8210' : '•••• •••• •••• 4242';
      expEl.textContent = isMastercard ? '11 / 30' : '08 / 29';
      payBtn.disabled = false;
      payBtn.textContent = 'Subscribe';
      hideFeedback();
    });

    payBtn.addEventListener('click', function () {
      if (payBtn.disabled) return;
      payBtn.disabled = true;
      payBtn.innerHTML = '<span class="shimmer-text">Processing…</span>';
      clearTimeout(payTimer);
      payTimer = setTimeout(function () {
        if (!isMastercard) {
          payBtn.disabled = false;
          payBtn.textContent = 'Subscribe';
          showFeedback('Visa ···· 4242 was declined. Click Change to try Mastercard.', 'is-error');
        } else {
          payBtn.textContent = '✓ Subscribed';
          showFeedback('✓ Subscribed · Receipt sent to hello@arden.studio', 'is-ok');
        }
      }, isReduced() ? 80 : 650);
    });

    resetBtn.addEventListener('click', function () {
      clearTimeout(payTimer);
      isMastercard = false;
      cardEl.classList.remove('is-dark');
      brandEl.textContent = 'Visa';
      numEl.textContent = '•••• •••• •••• 4242';
      expEl.textContent = '08 / 29';
      payBtn.disabled = false;
      payBtn.textContent = 'Subscribe';
      hideFeedback();
    });
  })();

  /* =========================================================
     07 · Project cover import
     ========================================================= */
  (function initCoverImport() {
    var thumbs = Array.prototype.slice.call(document.querySelectorAll('.import-thumb'));
    var canvasEl = document.getElementById('import-canvas');
    var artEl = document.getElementById('import-cover-art');
    var nameEl = document.getElementById('import-filename');
    var pctEl = document.getElementById('import-pct');
    var fillEl = document.getElementById('import-fill');

    var PHOTOS = [
      'coast-street.jpg · 2.6 MB',
      'cedar-gate.jpg · 3.1 MB',
      'kyoto-dusk.jpg · 2.2 MB',
      'alley-rain.jpg · 4.0 MB'
    ];

    var importRaf = 0;

    function selectPhoto(idx, animate) {
      if (!thumbs[idx]) return;
      thumbs.forEach(function (t, i) {
        t.classList.toggle('is-selected', i === idx);
      });
      artEl.innerHTML = thumbs[idx].innerHTML;
      nameEl.textContent = PHOTOS[idx];

      if (!animate || isReduced()) {
        canvasEl.classList.remove('is-loading');
        fillEl.style.transform = 'scaleX(1)';
        setRollerValue(pctEl, '100');
        return;
      }

      if (importRaf) cancelAnimationFrame(importRaf);
      canvasEl.classList.add('is-loading');
      var start = 0;
      var dur = 760;

      function step(now) {
        if (!start) start = now;
        var p = Math.min(1, (now - start) / dur);
        var eased = 1 - Math.pow(1 - p, 3);
        var pct = Math.max(8, Math.round(eased * 100));
        fillEl.style.transform = 'scaleX(' + (pct / 100).toFixed(3) + ')';
        setRollerValue(pctEl, String(pct));
        if (p < 1) {
          importRaf = requestAnimationFrame(step);
        } else {
          importRaf = 0;
          canvasEl.classList.remove('is-loading');
        }
      }
      importRaf = requestAnimationFrame(step);
    }

    thumbs.forEach(function (btn, idx) {
      btn.addEventListener('click', function () {
        selectPhoto(idx, true);
      });
    });

    selectPhoto(0, false);
  })();

  /* =========================================================
     08 · Interactive weather scrubber
     ========================================================= */
  (function initWeatherScrubber() {
    var cardEl = document.getElementById('weather-card');
    var dateEl = document.getElementById('weather-date');
    var condEl = document.getElementById('weather-cond');
    var tempEl = document.getElementById('weather-temp-val');
    var areaEl = document.getElementById('weather-scrub-area');
    var pillEl = document.getElementById('weather-time-pill');
    var linePath = document.getElementById('weather-line-path');
    var fillPath = document.getElementById('weather-fill-path');
    var guideEl = document.getElementById('weather-guide');
    var dotEl = document.getElementById('weather-dot');
    var dayBtns = Array.prototype.slice.call(document.querySelectorAll('.weather-day'));

    var DAYS = [
      { date: 'Monday, Nov 9', cond: 'Clear · H 12° L 4°', knots: [5, 4, 6, 11, 12, 9, 6] },
      { date: 'Tuesday, Nov 10', cond: 'Sunny · H 14° L 5°', knots: [6, 5, 8, 13, 14, 10, 7] },
      { date: 'Wednesday, Nov 11', cond: 'Crisp · H 9° L 2°', knots: [3, 2, 4, 8, 9, 6, 4] },
      { date: 'Thursday, Nov 12', cond: 'Windy · H 11° L 3°', knots: [4, 3, 5, 10, 11, 8, 5] },
      { date: 'Friday, Nov 13', cond: 'Breezy · H 13° L 4°', knots: [5, 4, 7, 11, 13, 9, 6] }
    ];

    var currentDay = 3;
    var activeKnots = DAYS[currentDay].knots.slice();
    var morphRaf = 0;

    function sampleTemp(knots, hourFloat) {
      var pos = (hourFloat / 24) * (knots.length - 1);
      var i0 = Math.max(0, Math.min(knots.length - 2, Math.floor(pos)));
      var t = pos - i0;
      var mu = (1 - Math.cos(t * Math.PI)) * 0.5;
      return knots[i0] * (1 - mu) + knots[i0 + 1] * mu;
    }

    function tempToY(temp) {
      var minT = 0;
      var maxT = 16;
      var norm = (temp - minT) / (maxT - minT);
      return 74 - norm * 58;
    }

    function drawCurve(knots) {
      var pts = [];
      for (var i = 0; i <= 48; i++) {
        var h = (i / 48) * 24;
        var x = (i / 48) * 360;
        var y = tempToY(sampleTemp(knots, h));
        pts.push([x, y]);
      }
      var d = 'M ' + pts[0][0].toFixed(1) + ' ' + pts[0][1].toFixed(1);
      for (var j = 1; j < pts.length; j++) {
        d += ' L ' + pts[j][0].toFixed(1) + ' ' + pts[j][1].toFixed(1);
      }
      linePath.setAttribute('d', d);
      fillPath.setAttribute('d', d + ' L 360 88 L 0 88 Z');
    }

    var scrubHour = 13;
    var hourSpring = createSpring({
      stiffness: 420,
      damping: 32,
      mass: 0.7,
      value: 13,
      onUpdate: function (h) {
        var clamped = Math.max(0, Math.min(23.75, h));
        var x = (clamped / 24) * 360;
        var temp = sampleTemp(activeKnots, clamped);
        var y = tempToY(temp);
        dotEl.setAttribute('cx', x.toFixed(1));
        dotEl.setAttribute('cy', y.toFixed(1));
        guideEl.setAttribute('x1', x.toFixed(1));
        guideEl.setAttribute('x2', x.toFixed(1));

        var pct = Math.max(8, Math.min(92, (clamped / 24) * 100));
        pillEl.style.left = pct.toFixed(2) + '%';

        var totalMins = Math.round(clamped * 60);
        var hh = String(Math.floor(totalMins / 60)).padStart(2, '0');
        var mm = String(Math.floor((totalMins % 60) / 15) * 15).padStart(2, '0');
        pillEl.textContent = hh + ':' + mm;

        setRollerValue(tempEl, String(Math.round(temp)));
        cardEl.classList.toggle('is-evening', clamped >= 18 || clamped < 6);
        cardEl.classList.toggle('is-cool', clamped >= 6 && clamped < 11);
      }
    });

    function setHourFromClientX(clientX) {
      var r = areaEl.getBoundingClientRect();
      var p = Math.max(0, Math.min(1, (clientX - r.left) / r.width));
      scrubHour = p * 23.75;
      areaEl.setAttribute('aria-valuenow', String(Math.round(scrubHour)));
      hourSpring.setTarget(scrubHour);
    }

    var dragging = false;
    areaEl.addEventListener('pointerdown', function (e) {
      dragging = true;
      if (areaEl.setPointerCapture) areaEl.setPointerCapture(e.pointerId);
      setHourFromClientX(e.clientX);
    });
    areaEl.addEventListener('pointermove', function (e) {
      if (!dragging) return;
      setHourFromClientX(e.clientX);
    });
    areaEl.addEventListener('pointerup', function () { dragging = false; });
    areaEl.addEventListener('pointercancel', function () { dragging = false; });

    areaEl.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
        e.preventDefault();
        scrubHour = Math.max(0, Math.min(23, scrubHour + (e.key === 'ArrowRight' ? 1 : -1)));
        areaEl.setAttribute('aria-valuenow', String(Math.round(scrubHour)));
        hourSpring.setTarget(scrubHour);
      }
    });

    dayBtns.forEach(function (btn, idx) {
      btn.addEventListener('click', function () {
        if (idx === currentDay) return;
        currentDay = idx;
        dayBtns.forEach(function (b, i) {
          b.setAttribute('aria-pressed', i === idx ? 'true' : 'false');
        });
        dateEl.textContent = DAYS[idx].date;
        condEl.textContent = DAYS[idx].cond;

        var fromKnots = activeKnots.slice();
        var toKnots = DAYS[idx].knots;
        if (morphRaf) cancelAnimationFrame(morphRaf);

        if (isReduced()) {
          activeKnots = toKnots.slice();
          drawCurve(activeKnots);
          hourSpring.snap(scrubHour);
          return;
        }

        var start = 0;
        function step(now) {
          if (!start) start = now;
          var p = Math.min(1, (now - start) / 320);
          var e = 1 - Math.pow(1 - p, 3);
          activeKnots = fromKnots.map(function (v, k) {
            return v + (toKnots[k] - v) * e;
          });
          drawCurve(activeKnots);
          hourSpring.snap(scrubHour);
          if (p < 1) morphRaf = requestAnimationFrame(step);
          else morphRaf = 0;
        }
        morphRaf = requestAnimationFrame(step);
      });
    });

    drawCurve(activeKnots);
    hourSpring.snap(13);
  })();

  /* =========================================================
     09 · Blur-reveal FAQ accordion
     ========================================================= */
  (function initFaq() {
    var listEl = document.getElementById('faq-list');
    var FAQS = [
      { q: 'Is there a free trial?', a: 'Every new workspace starts with a full 14-day Pro trial—no credit card needed until you invite a client or publish custom domains.' },
      { q: 'Can I change plans later?', a: 'Upgrade or downgrade at any time from billing settings. Unused time on annual seats prorates automatically toward your next cycle.' },
      { q: 'How do seats work?', a: 'Editors and admins count as paid seats. Unlimited viewers and guests can inspect prototypes and leave comments at zero cost.' },
      { q: 'Do you offer refunds?', a: 'If something feels off within the first 30 days of a paid renewal, message support and we will refund the invoice in full.' },
      { q: 'What happens if I cancel?', a: 'Your projects stay readable in archive mode forever, and you can export raw assets or resume your plan with one click.' }
    ];

    var items = [];
    FAQS.forEach(function (faq, idx) {
      var item = document.createElement('div');
      item.className = 'faq-item' + (idx === 0 ? ' is-open' : '');

      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'faq-trigger';
      btn.setAttribute('aria-expanded', idx === 0 ? 'true' : 'false');
      btn.innerHTML = '<span></span><svg class="faq-chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>';
      btn.firstChild.textContent = faq.q;

      var panel = document.createElement('div');
      panel.className = 'faq-panel';
      panel.style.height = idx === 0 ? 'auto' : '0px';

      var ans = document.createElement('p');
      ans.className = 'faq-answer';
      ans.textContent = faq.a;
      panel.appendChild(ans);

      btn.addEventListener('click', function () {
        var willOpen = !item.classList.contains('is-open');
        items.forEach(function (other) {
          if (other.item !== item && other.item.classList.contains('is-open')) {
            other.item.classList.remove('is-open');
            other.btn.setAttribute('aria-expanded', 'false');
            animateHeight(other.panel, function () {}, { collapsed: true });
          }
        });
        item.classList.toggle('is-open', willOpen);
        btn.setAttribute('aria-expanded', willOpen ? 'true' : 'false');
        animateHeight(panel, function () {}, { collapsed: !willOpen });
      });

      item.appendChild(btn);
      item.appendChild(panel);
      listEl.appendChild(item);
      items.push({ item: item, btn: btn, panel: panel });
    });
  })();

  /* =========================================================
     10 · Subscription pause picker
     ========================================================= */
  (function initPausePicker() {
    var seg = document.getElementById('pause-seg');
    var thumb = seg.querySelector('.seg-thumb');
    var nextEl = document.getElementById('pause-next-charge');
    var gridEl = document.getElementById('pause-months');
    var saveEl = document.getElementById('pause-save-val');
    var keepBtn = document.getElementById('pause-keep-btn');
    var confirmBtn = document.getElementById('pause-confirm-btn');

    var MONTHS = ['Dec', 'Jan', 'Feb', 'Mar', 'Apr', 'May'];
    var RESUME_DATES = {
      1: 'Jan 14, 2027 · $12.00',
      2: 'Feb 14, 2027 · $12.00',
      3: 'Mar 14, 2027 · $12.00'
    };

    var pauseMonths = 2;
    var cards = MONTHS.map(function (m) {
      var el = document.createElement('div');
      el.className = 'pause-month';
      el.innerHTML = '<strong>' + m + '</strong><span class="pause-month-tag">Active</span>';
      gridEl.appendChild(el);
      return { el: el, tag: el.lastChild };
    });

    function syncMonths(months) {
      pauseMonths = months;
      cards.forEach(function (c, idx) {
        c.el.style.transitionDelay = isReduced() ? '0ms' : (idx * 35) + 'ms';
        var paused = idx < months;
        var resume = idx === months;
        c.el.classList.toggle('is-paused', paused);
        c.el.classList.toggle('is-resume', resume);
        c.tag.textContent = paused ? 'Paused' : (resume ? 'Resumes' : 'Active');
      });
      setRollerValue(saveEl, String(months * 12));
      blurSwapUpdate(nextEl, function () {
        nextEl.textContent = 'Next charge after pause: ' + RESUME_DATES[months];
      });
      confirmBtn.textContent = months === 1 ? 'Pause 1 month' : 'Pause ' + months + ' months';
    }

    initSlidingPill(seg, thumb, function (btn) {
      syncMonths(parseInt(btn.getAttribute('data-months'), 10));
    });

    confirmBtn.addEventListener('click', function () {
      confirmBtn.textContent = '✓ Paused (' + pauseMonths + ' mo)';
    });
    keepBtn.addEventListener('click', function () {
      confirmBtn.textContent = pauseMonths === 1 ? 'Pause 1 month' : 'Pause ' + pauseMonths + ' months';
    });

    syncMonths(2);
  })();

  /* =========================================================
     11 · Browser tab grouping
     ========================================================= */
  (function initTabGrouping() {
    var shell = document.getElementById('browser-shell');
    var tabsEl = document.getElementById('browser-tabs');
    var groupBtn = document.getElementById('tabs-group-btn');
    var groupLabel = document.getElementById('tabs-group-label');
    var resetBtn = document.getElementById('tabs-reset');

    var TABS = [
      { id: 't0', title: 'Moodboard', color: '#60a5fa', selected: false },
      { id: 't1', title: 'Kyoto pins', color: '#fb923c', selected: true },
      { id: 't2', title: 'Ryokan list', color: '#34d399', selected: true },
      { id: 't3', title: 'Flight times', color: '#c084fc', selected: false }
    ];

    var tabs = [];
    var groupedIds = [];
    var groupCollapsed = false;
    var tabNodes = {};

    TABS.forEach(function (def) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'b-tab';
      btn.dataset.tabId = def.id;
      btn.innerHTML = '<span class="b-dot" style="background:' + def.color + '"></span><span></span>';
      btn.lastChild.textContent = def.title;
      btn.addEventListener('click', function () {
        if (groupedIds.indexOf(def.id) !== -1) return;
        var cur = tabs.filter(function (x) { return x.id === def.id; })[0];
        if (!cur) return;
        cur.selected = !cur.selected;
        btn.classList.toggle('is-selected', cur.selected);
        updateGroupPill();
      });
      tabNodes[def.id] = btn;
    });

    var groupCapsule = document.createElement('button');
    groupCapsule.type = 'button';
    groupCapsule.className = 'b-group-capsule';
    groupCapsule.innerHTML = '<span class="b-group-arrow">▸ Japan trip</span><span class="b-group-count">0</span>';
    groupCapsule.addEventListener('click', function () {
      groupCollapsed = !groupCollapsed;
      renderTabs(true);
    });

    function updateGroupPill() {
      var sel = tabs.filter(function (t) { return t.selected && groupedIds.indexOf(t.id) === -1; });
      groupBtn.classList.toggle('is-hidden', sel.length === 0);
      if (sel.length > 0) {
        groupLabel.textContent = 'Group ' + sel.length + (sel.length === 1 ? ' tab ⌘G' : ' tabs ⌘G');
      }
    }

    function renderTabs(useFlip) {
      var existing = Array.prototype.slice.call(tabsEl.children);
      var mutate = function () {
        while (tabsEl.firstChild) tabsEl.removeChild(tabsEl.firstChild);
        var insertedGroup = false;
        tabs.forEach(function (t) {
          var inGroup = groupedIds.indexOf(t.id) !== -1;
          if (inGroup) {
            if (!insertedGroup) {
              insertedGroup = true;
              groupCapsule.firstChild.textContent = (groupCollapsed ? '▸' : '▾') + ' Japan trip';
              groupCapsule.lastChild.textContent = String(groupedIds.length);
              tabsEl.appendChild(groupCapsule);
            }
            if (groupCollapsed) return;
          }

          var btn = tabNodes[t.id];
          btn.classList.toggle('is-selected', !!t.selected);
          tabsEl.appendChild(btn);
        });
      };

      if (useFlip && existing.length) {
        flipElements(existing, mutate, { duration: 280 });
      } else {
        mutate();
      }
      updateGroupPill();
    }

    function groupSelected() {
      var selIds = tabs.filter(function (t) { return t.selected; }).map(function (t) { return t.id; });
      if (!selIds.length) return;
      selIds.forEach(function (id) {
        if (groupedIds.indexOf(id) === -1) groupedIds.push(id);
      });
      tabs.forEach(function (t) { t.selected = false; });
      groupCollapsed = true;
      renderTabs(true);
    }

    groupBtn.addEventListener('click', groupSelected);
    shell.addEventListener('keydown', function (e) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'g') {
        e.preventDefault();
        groupSelected();
      }
    });

    function resetTabs() {
      tabs = TABS.map(function (t) {
        return { id: t.id, title: t.title, color: t.color, selected: t.selected };
      });
      groupedIds = [];
      groupCollapsed = false;
      renderTabs(false);
    }

    resetBtn.addEventListener('click', resetTabs);
    resetTabs();
  })();

  /* =========================================================
     12 · Folder breadcrumb drill-in
     ========================================================= */
  (function initFolderDrill() {
    var crumbsEl = document.getElementById('drill-crumbs');
    var panelEl = document.getElementById('drill-panel');

    var TREE = {
      id: 'root',
      name: 'Fieldwork',
      items: [
        { id: 'clients', name: 'Clients', meta: '3 folders · 30.2 MB', isDir: true },
        { id: 'holiday', name: 'Holiday 2026', meta: '2 folders · 18.4 MB', isDir: true },
        { id: 'press', name: 'Press kit.zip', meta: '64.0 MB', isDir: false }
      ]
    };

    var NODES = {
      root: TREE,
      clients: {
        id: 'clients',
        name: 'Clients',
        items: [
          { id: 'olive', name: 'Maison Olive', meta: '4 files · 12.1 MB', isDir: true },
          { id: 'halden', name: 'Halden Coffee', meta: '8 files · 11.4 MB', isDir: true },
          { id: 'north', name: 'Northpoint', meta: '6 files · 6.7 MB', isDir: true }
        ]
      },
      holiday: {
        id: 'holiday',
        name: 'Holiday 2026',
        items: [
          { id: 'selects', name: 'Final selects', meta: '24 photos · 14.2 MB', isDir: true },
          { id: 'contacts', name: 'Contact sheet.pdf', meta: '4.2 MB', isDir: false }
        ]
      },
      olive: {
        id: 'olive',
        name: 'Maison Olive',
        items: [
          { id: 'o1', name: 'lookbook-cover.jpg', meta: '4.8 MB', isDir: false },
          { id: 'o2', name: 'palette-notes.md', meta: '12 KB', isDir: false },
          { id: 'o3', name: 'packaging-dieline.svg', meta: '840 KB', isDir: false }
        ]
      },
      halden: {
        id: 'halden',
        name: 'Halden Coffee',
        items: [
          { id: 'h1', name: 'roast-menu.pdf', meta: '3.2 MB', isDir: false },
          { id: 'h2', name: 'counter-photo.jpg', meta: '5.1 MB', isDir: false }
        ]
      },
      north: {
        id: 'north',
        name: 'Northpoint',
        items: [
          { id: 'n1', name: 'deck-v4.pdf', meta: '6.7 MB', isDir: false }
        ]
      },
      selects: {
        id: 'selects',
        name: 'Final selects',
        items: [
          { id: 's1', name: 'kyoto-film-04.jpg', meta: '6.4 MB', isDir: false },
          { id: 's2', name: 'kamogawa-dawn.jpg', meta: '7.8 MB', isDir: false }
        ]
      }
    };

    var path = ['root'];
    var navTimer = 0;
    var crumbBtns = {};
    var crumbSeps = {};

    Object.keys(NODES).forEach(function (nodeId) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'crumb-btn';
      btn.textContent = NODES[nodeId].name;
      btn.addEventListener('click', function () {
        var idx = path.indexOf(nodeId);
        if (idx === -1 || idx === path.length - 1) return;
        path = path.slice(0, idx + 1);
        navigateTo(nodeId, 'back');
      });
      crumbBtns[nodeId] = btn;
    });

    function getSep(idx) {
      if (!crumbSeps[idx]) {
        var sep = document.createElement('span');
        sep.className = 'crumb-sep';
        sep.textContent = '/';
        crumbSeps[idx] = sep;
      }
      return crumbSeps[idx];
    }

    function renderCrumbs() {
      var prev = Array.prototype.slice.call(crumbsEl.children);
      flipElements(prev, function () {
        while (crumbsEl.firstChild) crumbsEl.removeChild(crumbsEl.firstChild);
        path.forEach(function (nodeId, idx) {
          if (idx > 0) {
            crumbsEl.appendChild(getSep(idx));
          }
          var btn = crumbBtns[nodeId];
          if (idx === path.length - 1) {
            btn.setAttribute('aria-current', 'location');
          } else {
            btn.removeAttribute('aria-current');
          }
          crumbsEl.appendChild(btn);
        });
      }, { duration: 240 });
    }

    function populatePanel(nodeId) {
      var node = NODES[nodeId];
      panelEl.innerHTML = '';
      node.items.forEach(function (item) {
        var btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'drill-row';
        var icon = item.isDir ? '📁' : '📄';
        btn.innerHTML = '<span class="drill-row-left"><span>' + icon + '</span><span></span></span><span class="drill-row-meta"></span>';
        btn.firstChild.lastChild.textContent = item.name;
        btn.lastChild.textContent = item.isDir ? item.meta + ' ›' : item.meta;
        if (item.isDir && NODES[item.id]) {
          btn.addEventListener('click', function () {
            path.push(item.id);
            navigateTo(item.id, 'forward');
          });
        }
        panelEl.appendChild(btn);
      });
    }

    function navigateTo(nodeId, dir) {
      clearTimeout(navTimer);
      renderCrumbs();

      if (isReduced()) {
        panelEl.className = 'drill-panel';
        populatePanel(nodeId);
        return;
      }

      var outCls = dir === 'forward' ? 'is-out-left' : 'is-out-right';
      var inCls = dir === 'forward' ? 'is-in-right' : 'is-in-left';
      panelEl.classList.add(outCls);
      navTimer = setTimeout(function () {
        panelEl.className = 'drill-panel ' + inCls;
        populatePanel(nodeId);
        void panelEl.offsetHeight;
        panelEl.classList.remove(inCls);
      }, 150);
    }

    renderCrumbs();
    populatePanel('root');
  })();

  /* =========================================================
     13 · AI search streaming
     ========================================================= */
  (function initAiStream() {
    var sec = document.getElementById('ai-stream');
    var statusEl = document.getElementById('stream-status');
    var bodyEl = document.getElementById('stream-body');
    var replayBtn = document.getElementById('stream-replay-btn');

    var TOKENS = [
      { t: 'Peak' }, { t: 'autumn' }, { t: 'foliage' }, { t: 'in' }, { t: 'Kyoto' },
      { t: 'typically' }, { t: 'lands' }, { t: 'between' }, { t: 'November' }, { t: '20' },
      { t: 'and' }, { t: 'December' }, { t: '5,' }, { pill: 'japan-guide' },
      { t: 'starting' }, { t: 'earliest' }, { t: 'at' }, { t: 'mountain' }, { t: 'temples' },
      { t: 'like' }, { t: 'Takao' }, { t: 'before' }, { t: 'reaching' }, { t: 'Arashiyama' },
      { t: 'and' }, { t: 'Tofuku-ji.' }, { pill: 'Inside Kyoto' },
      { t: 'Night' }, { t: 'illuminations' }, { t: 'at' }, { t: 'Kiyomizu-dera' }, { t: 'hold' },
      { t: 'crisp' }, { t: 'color' }, { t: 'through' }, { t: 'early' }, { t: 'December.' },
      { pill: 'tenki.jp +1' }
    ];

    var timer = 0;

    function playStream() {
      clearTimeout(timer);
      bodyEl.innerHTML = '';

      if (isReduced()) {
        statusEl.textContent = 'Kept 6 of 9 pages · Complete';
        TOKENS.forEach(function (tok) {
          if (tok.pill) {
            var p = document.createElement('span');
            p.className = 'stream-pill';
            p.textContent = tok.pill;
            bodyEl.appendChild(p);
            bodyEl.appendChild(document.createTextNode(' '));
          } else {
            bodyEl.appendChild(document.createTextNode(tok.t + ' '));
          }
        });
        return;
      }

      statusEl.textContent = 'Kept 6 of 9 pages · Writing…';
      var idx = 0;
      var recentWords = [];

      function step() {
        if (idx >= TOKENS.length) {
          statusEl.textContent = 'Kept 6 of 9 pages · Complete';
          setTimeout(function () {
            recentWords.forEach(function (w) {
              w.classList.remove('tint-0', 'tint-1', 'tint-2', 'tint-3', 'tint-4');
            });
          }, 220);
          return;
        }

        var tok = TOKENS[idx];
        if (tok.pill) {
          var pill = document.createElement('span');
          pill.className = 'stream-pill';
          pill.textContent = tok.pill;
          bodyEl.appendChild(pill);
          bodyEl.appendChild(document.createTextNode(' '));
        } else {
          var span = document.createElement('span');
          var tint = 'tint-' + (idx % 5);
          span.className = 'stream-word is-fresh ' + tint;
          span.textContent = tok.t;
          bodyEl.appendChild(span);
          bodyEl.appendChild(document.createTextNode(' '));
          void span.offsetWidth;
          span.classList.remove('is-fresh');
          recentWords.push(span);
          if (recentWords.length > 5) {
            var old = recentWords.shift();
            old.classList.remove('tint-0', 'tint-1', 'tint-2', 'tint-3', 'tint-4');
          }
        }

        idx += 1;
        timer = setTimeout(step, 52);
      }

      step();
    }

    replayBtn.addEventListener('click', playStream);

    if (typeof IntersectionObserver !== 'undefined') {
      var io = new IntersectionObserver(function (entries) {
        if (entries[0].isIntersecting) {
          io.disconnect();
          playStream();
        }
      }, { threshold: 0.25 });
      io.observe(sec);
    } else {
      playStream();
    }
  })();

  /* =========================================================
     14 · API key reveal & copy
     ========================================================= */
  (function initApiKeys() {
    var listEl = document.getElementById('key-list');
    var KEYS = [
      { name: 'Mobile app', scope: 'Read / track · Last used 4m ago', token: 'sk_live_71e9_arden_mob_98a2f40b11c6' },
      { name: 'Production server', scope: 'Full access · Last used just now', token: 'sk_live_44c2_arden_srv_319e0b82d4a7' },
      { name: 'Staging', scope: 'Read only · Last used 2d ago', token: 'sk_test_09d1_arden_stg_55a7c12fe801' }
    ];

    KEYS.forEach(function (k) {
      var item = document.createElement('div');
      item.className = 'key-item';

      var row = document.createElement('div');
      row.className = 'key-row';
      row.innerHTML = '<div><div class="key-name"></div><div class="key-scope"></div></div><button type="button" class="ui-btn ui-btn--sm">Copy key</button>';
      row.querySelector('.key-name').textContent = k.name;
      row.querySelector('.key-scope').textContent = k.scope;
      var btn = row.querySelector('button');

      var drawer = document.createElement('div');
      drawer.className = 'key-drawer';
      drawer.style.height = '0px';
      drawer.innerHTML = '<div class="key-drawer-inner"><div class="key-token"></div><div class="key-hint">Copied. Keep it somewhere safe.</div></div>';
      drawer.querySelector('.key-token').textContent = k.token;

      btn.addEventListener('click', function () {
        var open = !item.classList.contains('is-revealed');
        item.classList.toggle('is-revealed', open);
        animateHeight(drawer, function () {}, { collapsed: !open });
        if (open) {
          copyText(k.token);
          btn.textContent = '✓ Copied';
          btn.classList.add('ui-btn--dark');
        } else {
          btn.textContent = 'Copy key';
          btn.classList.remove('ui-btn--dark');
        }
      });

      item.appendChild(row);
      item.appendChild(drawer);
      listEl.appendChild(item);
    });
  })();

  /* =========================================================
     15 · Desk frosted-glass folder drag-and-drop
     ========================================================= */
  (function initDeskDrag() {
    var filesEl = document.getElementById('desk-files');
    var subEl = document.getElementById('desk-sub');
    var demoBtn = document.getElementById('desk-demo-btn');
    var resetBtn = document.getElementById('desk-reset-btn');
    var folderEls = Array.prototype.slice.call(document.querySelectorAll('.desk-folder'));

    var BASE_COUNTS = { brand: 12, clients: 4, archive: 31 };
    var BASE_FILES = [
      { id: 'd0', title: 'Moodboard', sub: '12 images', color: '#fed7aa', accent: '#ea580c', selected: true },
      { id: 'd1', title: 'Brief', sub: '4 pages', color: '#bae6fd', accent: '#0284c7', selected: false },
      { id: 'd2', title: 'Q4 budget', sub: '3 tabs', color: '#bbf7d0', accent: '#16a34a', selected: true },
      { id: 'd3', title: 'Pitch', sub: '18 slides', color: '#fecdd3', accent: '#e11d48', selected: true },
      { id: 'd4', title: 'Notes', sub: '2 pages', color: '#e9d5ff', accent: '#7c3aed', selected: false }
    ];

    var files = [];
    var counts = {};
    var demoBusy = false;

    function updateDeskSub() {
      var sel = files.filter(function (f) { return !f.moved && f.selected; }).length;
      if (files.every(function (f) { return f.moved; })) {
        subEl.textContent = 'Desk cleared · click Reset to replay';
        demoBtn.disabled = true;
      } else {
        subEl.textContent = sel + (sel === 1 ? ' file selected' : ' files selected') + ' · drag to a folder';
        demoBtn.disabled = sel === 0 || demoBusy;
      }
    }

    function makeMiniArt(f) {
      return '<svg viewBox="0 0 80 54" width="100%" aria-hidden="true">'
        + '<rect width="80" height="54" rx="5" fill="' + f.color + '"/>'
        + '<circle cx="24" cy="24" r="9" fill="' + f.accent + '" opacity=".75"/>'
        + '<rect x="38" y="18" width="28" height="4" rx="2" fill="#181715" opacity=".45"/>'
        + '<rect x="38" y="26" width="20" height="4" rx="2" fill="#181715" opacity=".28"/>'
        + '</svg>';
    }

    function spawnDragStack(selectedFiles, startX, startY) {
      var stack = document.createElement('div');
      stack.className = 'drag-stack';
      var shown = selectedFiles.slice(0, 3);
      var angles = shown.length === 1 ? [0] : (shown.length === 2 ? [-6, 4] : [-7, 0, 6]);
      var offsets = shown.length === 1 ? [0] : (shown.length === 2 ? [-6, 4] : [-8, 0, 8]);

      shown.forEach(function (f, i) {
        var card = document.createElement('div');
        card.className = 'drag-stack-item';
        card.innerHTML = makeMiniArt(f) + '<div class="desk-card-title" style="margin-top:0.25rem;">' + f.title + '</div>';
        card.style.transform = 'translate3d(' + offsets[i] + 'px, ' + (i * 2) + 'px, 0) rotate(' + angles[i] + 'deg)';
        stack.appendChild(card);
      });

      var badge = document.createElement('span');
      badge.className = 'drag-stack-badge';
      badge.textContent = String(selectedFiles.length);
      stack.appendChild(badge);

      stack.style.transform = 'translate3d(' + (startX - 44) + 'px, ' + (startY - 52) + 'px, 0)';
      document.body.appendChild(stack);
      return stack;
    }

    function dropIntoFolder(selectedFiles, folderEl, stack) {
      var folderKey = folderEl.getAttribute('data-folder');
      var r = folderEl.getBoundingClientRect();
      var destX = r.left + r.width / 2 - 44;
      var destY = r.top + r.height * 0.35 - 52;

      if (!isReduced()) {
        stack.style.transition = 'transform 260ms ' + EASE_OUT + ', opacity 220ms ' + EASE_OUT;
        stack.style.transform = 'translate3d(' + destX + 'px, ' + destY + 'px, 0) scale(0.45)';
        stack.style.opacity = '0';
      }

      setTimeout(function () {
        if (stack.parentNode) stack.parentNode.removeChild(stack);
        folderEl.classList.remove('is-over');
        selectedFiles.forEach(function (f) {
          f.moved = true;
          f.selected = false;
          if (f._card) {
            f._card.classList.remove('is-selected');
            f._card.classList.add('is-ghost');
          }
        });
        counts[folderKey] += selectedFiles.length;
        setRollerValue(document.getElementById('folder-count-' + folderKey), String(counts[folderKey]));
        demoBusy = false;
        updateDeskSub();
      }, isReduced() ? 10 : 230);
    }

    function startDrag(file, startEvent) {
      if (file.moved || demoBusy) return;
      var sx = startEvent.clientX;
      var sy = startEvent.clientY;
      var started = false;
      var stack = null;
      var hoveredFolder = null;
      var selectedFiles = [];
      var xSpring = null;
      var ySpring = null;
      var curX = sx;
      var curY = sy;

      function updateStackTransform() {
        if (!stack) return;
        stack.style.transform = 'translate3d(' + (curX - 44) + 'px, ' + (curY - 52) + 'px, 0)';
      }

      function hitFolder(cx, cy) {
        var found = null;
        folderEls.forEach(function (fel) {
          var r = fel.getBoundingClientRect();
          if (cx >= r.left - 12 && cx <= r.right + 12 && cy >= r.top - 12 && cy <= r.bottom + 12) {
            found = fel;
          }
        });
        if (hoveredFolder !== found) {
          if (hoveredFolder) hoveredFolder.classList.remove('is-over');
          hoveredFolder = found;
          if (hoveredFolder) hoveredFolder.classList.add('is-over');
        }
      }

      function onMove(e) {
        var dist = Math.hypot(e.clientX - sx, e.clientY - sy);
        if (!started && dist > 6) {
          started = true;
          if (!file.selected) {
            file.selected = true;
            file._card.classList.add('is-selected');
          }
          selectedFiles = files.filter(function (f) { return !f.moved && f.selected; });
          selectedFiles.forEach(function (f) { f._card.classList.add('is-ghost'); });
          stack = spawnDragStack(selectedFiles, e.clientX, e.clientY);
          xSpring = createSpring({ stiffness: 520, damping: 32, mass: 0.7, value: e.clientX, onUpdate: function (v) { curX = v; updateStackTransform(); } });
          ySpring = createSpring({ stiffness: 520, damping: 32, mass: 0.7, value: e.clientY, onUpdate: function (v) { curY = v; updateStackTransform(); } });
        }
        if (started) {
          xSpring.setTarget(e.clientX);
          ySpring.setTarget(e.clientY);
          hitFolder(e.clientX, e.clientY);
        }
      }

      function onUp() {
        window.removeEventListener('pointermove', onMove);
        window.removeEventListener('pointerup', onUp);
        window.removeEventListener('pointercancel', onUp);

        if (!started) {
          file.selected = !file.selected;
          file._card.classList.toggle('is-selected', file.selected);
          updateDeskSub();
          return;
        }

        if (hoveredFolder) {
          dropIntoFolder(selectedFiles, hoveredFolder, stack);
        } else {
          selectedFiles.forEach(function (f) { f._card.classList.remove('is-ghost'); });
          var firstRect = selectedFiles[0]._card.getBoundingClientRect();
          if (!isReduced()) {
            stack.style.transition = 'transform 260ms ' + EASE_OUT + ', opacity 200ms ' + EASE_OUT;
            stack.style.transform = 'translate3d(' + firstRect.left + 'px, ' + firstRect.top + 'px, 0) scale(0.9)';
            stack.style.opacity = '0';
          }
          setTimeout(function () {
            if (stack.parentNode) stack.parentNode.removeChild(stack);
          }, isReduced() ? 10 : 250);
        }
      }

      window.addEventListener('pointermove', onMove);
      window.addEventListener('pointerup', onUp);
      window.addEventListener('pointercancel', onUp);
    }

    demoBtn.addEventListener('click', function () {
      if (demoBusy) return;
      var selectedFiles = files.filter(function (f) { return !f.moved && f.selected; });
      if (!selectedFiles.length) return;
      demoBusy = true;
      updateDeskSub();

      var clientsFolder = document.querySelector('.desk-folder[data-folder="clients"]');
      var firstRect = selectedFiles[0]._card.getBoundingClientRect();
      var destRect = clientsFolder.getBoundingClientRect();
      var sx = firstRect.left + firstRect.width / 2;
      var sy = firstRect.top + firstRect.height / 2;
      var ex = destRect.left + destRect.width / 2;
      var ey = destRect.top + destRect.height * 0.25;

      selectedFiles.forEach(function (f) { f._card.classList.add('is-ghost'); });
      var stack = spawnDragStack(selectedFiles, sx, sy);

      if (isReduced()) {
        clientsFolder.classList.add('is-over');
        dropIntoFolder(selectedFiles, clientsFolder, stack);
        return;
      }

      var start = 0;
      var dur = 540;
      function anim(now) {
        if (!start) start = now;
        var p = Math.min(1, (now - start) / dur);
        var ease = 1 - Math.pow(1 - p, 3);
        var cx = sx + (ex - sx) * ease;
        var cy = sy + (ey - sy) * ease - Math.sin(p * Math.PI) * 28;
        stack.style.transform = 'translate3d(' + (cx - 44) + 'px, ' + (cy - 52) + 'px, 0)';
        if (p > 0.55) clientsFolder.classList.add('is-over');
        if (p < 1) {
          requestAnimationFrame(anim);
        } else {
          dropIntoFolder(selectedFiles, clientsFolder, stack);
        }
      }
      requestAnimationFrame(anim);
    });

    function resetDesk() {
      demoBusy = false;
      counts = { brand: BASE_COUNTS.brand, clients: BASE_COUNTS.clients, archive: BASE_COUNTS.archive };
      Object.keys(counts).forEach(function (k) {
        setRollerValue(document.getElementById('folder-count-' + k), String(counts[k]));
      });
      folderEls.forEach(function (fel) { fel.classList.remove('is-over'); });
      files = BASE_FILES.map(function (f) {
        return { id: f.id, title: f.title, sub: f.sub, color: f.color, accent: f.accent, selected: f.selected, moved: false };
      });
      filesEl.innerHTML = '';
      files.forEach(function (f) {
        var slot = document.createElement('div');
        slot.className = 'desk-slot';
        var card = document.createElement('div');
        card.className = 'desk-card' + (f.selected ? ' is-selected' : '');
        card.setAttribute('tabindex', '0');
        card.setAttribute('role', 'button');
        card.setAttribute('aria-pressed', f.selected ? 'true' : 'false');
        card.setAttribute('aria-label', f.title + ', ' + f.sub);
        card.innerHTML = makeMiniArt(f)
          + '<div class="desk-card-title">' + f.title + '</div>'
          + '<div class="desk-card-sub">' + f.sub + '</div>';

        card.addEventListener('pointerdown', function (e) {
          if (e.button !== 0 && e.pointerType === 'mouse') return;
          startDrag(f, e);
        });
        card.addEventListener('keydown', function (e) {
          if (e.key === ' ' || e.key === 'Enter') {
            e.preventDefault();
            if (f.moved) return;
            f.selected = !f.selected;
            card.classList.toggle('is-selected', f.selected);
            card.setAttribute('aria-pressed', f.selected ? 'true' : 'false');
            updateDeskSub();
          }
        });

        f._card = card;
        slot.appendChild(card);
        filesEl.appendChild(slot);
      });
      updateDeskSub();
    }

    resetBtn.addEventListener('click', resetDesk);
    resetDesk();
  })();

  /* =========================================================
     16 · Word-level AI rewrite
     ========================================================= */
  (function initWordRewrite() {
    var proseEl = document.getElementById('rw-prose');
    var deltaEl = document.getElementById('rw-word-delta');
    var discardBtn = document.getElementById('rw-discard-btn');
    var acceptBtn = document.getElementById('rw-accept-btn');
    var factsTitle = document.getElementById('rw-facts-title');
    var chips = [
      document.getElementById('rw-chip-0'),
      document.getElementById('rw-chip-1'),
      document.getElementById('rw-chip-2')
    ];

    // 56 words original -> 30 words suggested (every kept word exists in original)
    var TOKENS = [
      { k: 'w0', orig: 'We', keep: false },
      { k: 'w1', orig: 'launched', keep: false },
      { k: 'w2', orig: 'in', keep: false },
      { k: 'w3', orig: 'early', keep: false },
      { k: 'w4', orig: 'September,', keep: false },
      { k: 'w5', orig: 'and', keep: false },
      { k: 'w6', orig: 'our', keep: true, next: 'Our' },
      { k: 'w7', orig: 'redesigned', keep: true, next: 'redesigned' },
      { k: 'w8', orig: 'self-serve', keep: false },
      { k: 'w9', orig: 'onboarding', keep: true, next: 'onboarding' },
      { k: 'w10', orig: 'flow', keep: true, next: 'flow' },
      { k: 'w11', orig: 'lifted', keep: true, next: 'lifted' },
      { k: 'w12', orig: 'team', keep: true, next: 'team' },
      { k: 'w13', orig: 'activation', keep: true, next: 'activation' },
      { k: 'w14', orig: 'by', keep: false },
      { k: 'w15', orig: '24%', keep: true, next: '24%' },
      { k: 'w16', orig: 'across', keep: true, next: 'across' },
      { k: 'w17', orig: 'all', keep: false },
      { k: 'w18', orig: 'new', keep: true, next: 'new' },
      { k: 'w19', orig: 'workspaces.', keep: true, next: 'workspaces.' },
      { k: 'w20', orig: 'Churn', keep: false },
      { k: 'w21', orig: 'stayed', keep: false },
      { k: 'w22', orig: 'under', keep: false },
      { k: 'w23', orig: '1%', keep: false },
      { k: 'w24', orig: 'for', keep: false },
      { k: 'w25', orig: 'a', keep: false },
      { k: 'w26', orig: 'third', keep: false },
      { k: 'w27', orig: 'month', keep: false },
      { k: 'w28', orig: 'in', keep: false },
      { k: 'w29', orig: 'a', keep: false },
      { k: 'w30', orig: 'row.', keep: false },
      { k: 'w31', orig: 'Meanwhile,', keep: false },
      { k: 'w32', orig: 'our', keep: false },
      { k: 'w33', orig: 'enterprise', keep: true, next: 'Enterprise' },
      { k: 'w34', orig: 'pipeline', keep: true, next: 'pipeline' },
      { k: 'w35', orig: 'doubled', keep: true, next: 'doubled' },
      { k: 'w36', orig: 'after', keep: true, next: 'after' },
      { k: 'w37', orig: 'we', keep: true, next: 'we' },
      { k: 'w38', orig: 'closed', keep: true, next: 'closed' },
      { k: 'w39', orig: 'a', keep: true, next: 'a' },
      { k: 'w40', orig: 'multi-year', keep: true, next: 'multi-year' },
      { k: 'w41', orig: 'logistics', keep: false },
      { k: 'w42', orig: 'rollout', keep: true, next: 'rollout,' },
      { k: 'w43', orig: 'with', keep: false },
      { k: 'w44', orig: 'Kobe', keep: false },
      { k: 'w45', orig: 'Freight,', keep: false },
      { k: 'w46', orig: 'bringing', keep: true, next: 'bringing' },
      { k: 'w47', orig: 'total', keep: true, next: 'total' },
      { k: 'w48', orig: 'Q3', keep: true, next: 'Q3' },
      { k: 'w49', orig: 'net', keep: true, next: 'net' },
      { k: 'w50', orig: 'dollar', keep: true, next: 'dollar' },
      { k: 'w51', orig: 'retention', keep: true, next: 'retention' },
      { k: 'w52', orig: 'to', keep: true, next: 'to' },
      { k: 'w53', orig: '118%', keep: true, next: '118%' },
      { k: 'w54', orig: 'this', keep: true, next: 'this' },
      { k: 'w55', orig: 'week.', keep: true, next: 'week.' }
    ];

    var wordNodes = {};
    var isShort = false;

    TOKENS.forEach(function (t) {
      var sp = document.createElement('span');
      sp.className = 'rw-word';
      sp.textContent = t.orig;
      wordNodes[t.k] = sp;
      proseEl.appendChild(sp);
    });

    function setShortMode(nextShort) {
      if (isShort === nextShort) return;
      isShort = nextShort;

      var keptEls = TOKENS.filter(function (t) { return t.keep; }).map(function (t) { return wordNodes[t.k]; });

      // Spawn lightweight fading ghosts for cut words during apply
      if (nextShort && !isReduced()) {
        var proseRect = proseEl.getBoundingClientRect();
        proseEl.style.position = 'relative';
        TOKENS.forEach(function (t, idx) {
          if (t.keep) return;
          var origEl = wordNodes[t.k];
          if (!origEl.isConnected) return;
          var r = origEl.getBoundingClientRect();
          var ghost = document.createElement('span');
          ghost.className = 'rw-word is-cut';
          ghost.textContent = t.orig;
          ghost.style.position = 'absolute';
          ghost.style.left = (r.left - proseRect.left) + 'px';
          ghost.style.top = (r.top - proseRect.top) + 'px';
          ghost.style.pointerEvents = 'none';
          proseEl.appendChild(ghost);
          setTimeout(function () {
            ghost.classList.add('is-vanishing');
            setTimeout(function () {
              if (ghost.parentNode) ghost.parentNode.removeChild(ghost);
            }, 240);
          }, (idx % 6) * 20);
        });
      }

      flipElements(keptEls, function () {
        TOKENS.forEach(function (t) {
          var el = wordNodes[t.k];
          if (nextShort) {
            if (!t.keep) {
              if (el.parentNode) el.parentNode.removeChild(el);
            } else {
              el.textContent = t.next;
              proseEl.appendChild(el);
            }
          } else {
            el.textContent = t.orig;
            proseEl.appendChild(el);
          }
        });
      }, { duration: 360, stagger: 4 });

      deltaEl.textContent = nextShort ? '30 words · −46%' : '56 → 30 words';
      factsTitle.textContent = nextShort ? 'Facts removed · 3' : 'Facts removed · 0';
      chips.forEach(function (chip, idx) {
        chip.style.transitionDelay = (nextShort && !isReduced()) ? (idx * 65) + 'ms' : '0ms';
        chip.classList.toggle('is-visible', nextShort);
      });
      acceptBtn.textContent = nextShort ? '✓ Suggestion applied' : 'Apply suggestion';
    }

    acceptBtn.addEventListener('click', function () { setShortMode(true); });
    discardBtn.addEventListener('click', function () { setShortMode(false); });
  })();
})();
