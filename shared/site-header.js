/**
 * Shared site header for ui-kit pages.
 * Page links live ONLY here — register new pages in PAGE_LINKS.
 *
 * Each entry is a page { id, label, href } or a category
 * { id, label, children }. A child is { id, label, href, group? }.
 * A page is listed once. A category with more than 8 children that
 * set group opens a two-column flyout, labeled by those groups.
 */
(function () {
  'use strict';

  var PAGE_LINKS = [
    {
      id: 'gallery',
      label: 'Gallery',
      children: [
        { id: 'gallery', label: 'All studies', href: 'index.html' },
        { id: 'material-you-slider', label: 'Material You', href: 'material-you-slider.html' },
        { id: 'floating-input', label: 'Floating input', href: 'floating-input.html' },
        { id: 'eight-words', label: 'Eight words', href: 'eight-words.html' },
        { id: 'ux-words-16', label: '16 words', href: 'ux-words-16.html' },
        { id: 'continuous-transition', label: 'Continuous transition', href: 'continuous-transition.html' },
        { id: 'kid-learning', label: 'Kid learning', href: 'kid-learning.html' },
        { id: 'kid-learning-libs', label: 'Kid learning (libraries)', href: 'kid-learning-libs.html' },
        { id: 'liquid-glass', label: 'Liquid glass', href: 'liquid-glass.html' },
        { id: 'design-md', label: 'DESIGN.md', href: 'design-md.html' },
        { id: 'soft-delete', label: 'Soft delete', href: 'soft-delete.html' },
        { id: 'morph-pill-cta', label: 'Morph pill', href: 'morph-pill-cta.html' },
        { id: 'orbital-elements', label: 'Orbitals', href: 'orbital-elements.html' },
        { id: 'corner-check', label: 'Corner check', href: 'corner-check.html' },
        { id: 'lunahibi', label: 'Lunahibi', href: 'lunahibi.html' },
        { id: 'parallax-25d', label: '2.5D parallax', href: 'parallax-25d.html' },
        { id: 'never-lose-the-question', label: 'Never lose the question', href: 'never-lose-the-question.html' },
        { id: 'apple-scroll-highlight', label: 'Scroll highlight', href: 'apple-scroll-highlight.html' },
        { id: 'dark-horizon', label: 'Dark horizon', href: 'dark-horizon.html' },
        { id: '3-layer-shadow', label: '3-layer shadow', href: '3-layer-shadow.html' },
        { id: 'tender-silk', label: 'Tender silk', href: 'tender-silk.html' },
        { id: 'air-bloom', label: 'Air Bloom', href: 'air-bloom.html' }
      ]
    },
    { id: 'taste', label: 'Taste', href: 'taste.html' },
    { id: 'digest', label: 'Digest', href: 'digest.html' },
    {
      id: 'guides',
      label: 'Guides',
      children: [
        { id: 'refactor-ui', label: 'Refactor UI', href: 'refactor-ui.html', group: 'Handbooks' },
        { id: 'frontend', label: 'Frontend', href: 'frontend.html', group: 'Handbooks' },
        { id: 'prompt-spec', label: 'Prompt Spec', href: 'prompt-spec.html', group: 'Handbooks' },
        { id: 'design-with-ai', label: 'Design with AI', href: 'design-with-ai.html', group: 'Handbooks' },
        { id: 'ui-aesthetic', label: 'UI aesthetic', href: 'ui-aesthetic.html', group: 'Handbooks' },
        { id: 'agent-design-system', label: 'Agent system', href: 'agent-design-system.html', group: 'Handbooks' },
        { id: 'underlay-design-system', label: 'Underlay DS', href: 'underlay-design-system.html', group: 'Handbooks' },
        { id: 'premium-feel', label: 'Premium feel', href: 'premium-feel.html', group: 'Handbooks' },
        { id: 'motion-vocab', label: 'Motion vocab', href: 'motion-vocab.html', group: 'Handbooks' },
        { id: 'transition-styles', label: 'Transition styles', href: 'transition-styles.html', group: 'Handbooks' },
        { id: 'four-rules', label: 'Four rules', href: 'four-rules.html', group: 'Handbooks' },
        { id: 'pill-padding', label: 'Pill padding', href: 'pill-padding.html', group: 'Handbooks' },
        { id: 'typography-readability', label: 'Readability', href: 'typography-readability.html', group: 'Handbooks' },
        { id: 'f-pattern-ux-audit', label: 'F-pattern', href: 'f-pattern-ux-audit.html', group: 'Handbooks' },
        { id: 'product-fonts', label: 'Product fonts', href: 'product-fonts.html', group: 'Handbooks' },
        { id: 'color-60-30-10', label: '60-30-10', href: 'color-60-30-10.html', group: 'Handbooks' },
        { id: 'color-by-impression', label: 'Color by impression', href: 'color-by-impression.html', group: 'Handbooks' },
        { id: 'continuity-ui', label: 'Continuity', href: 'continuity-ui.html', group: 'Handbooks' },
        { id: 'launch-checklist', label: 'Launch checklist', href: 'launch-checklist.html', group: 'Handbooks' },
        { id: 'performance-checklist', label: 'Performance checklist', href: 'performance-checklist.html', group: 'Handbooks' },
        { id: 'google-design-skills', label: 'Google design skills', href: 'google-design-skills.html', group: 'Handbooks' },
        { id: 'design-rules', label: 'Design rules', href: 'design-rules.html', group: 'Handbooks' },
        { id: 'plain-prompts', label: 'Plain prompts', href: 'plain-prompts.html', group: 'Handbooks' },
        { id: 'search-bar-design', label: 'Search bar', href: 'search-bar-design.html', group: 'Handbooks' },
        { id: 'one-prompt', label: 'One prompt', href: 'one-prompt.html', group: 'Notes' },
        { id: 'motion-studio', label: 'Motion studio', href: 'motion-studio.html', group: 'Notes' },
        { id: 'fix-life', label: 'Fix your life', href: 'fix-life.html', group: 'Notes' },
        { id: 'introvert-brand', label: 'Introvert brand', href: 'introvert-brand.html', group: 'Notes' },
        { id: 'mebius-free-charts', label: 'Mebius charts', href: 'mebius-free-charts.html', group: 'Notes' },
        { id: 'design-sites', label: 'Design sites', href: 'design-sites.html', group: 'Notes' },
        { id: 'dashboards', label: 'Dashboards', href: 'dashboards.html', group: 'Notes' },
        { id: 'chart-cards', label: 'Chart cards', href: 'chart-cards.html', group: 'Notes' },
        { id: 'addictive-story', label: 'Addictive story', href: 'addictive-story.html', group: 'Notes' },
        { id: 'asymmetry', label: 'Asymmetry', href: 'asymmetry.html', group: 'Notes' }
      ]
    },
    {
      id: 'motion',
      label: 'Motion',
      children: [
        { id: 'kinetic-typography', label: 'Motion prompt', href: 'kinetic-typography.html', group: 'Playgrounds' },
        { id: 'wave-card-grid', label: 'Wave grid', href: 'wave-card-grid.html', group: 'Playgrounds' },
        { id: 'transition', label: 'Transition', href: 'transition.html', group: 'Playgrounds' },
        { id: 'view-transitions', label: 'View Transitions', href: 'view-transitions.html', group: 'Playgrounds' },
        { id: 'feels-right', label: 'Feels right', href: 'feels-right.html', group: 'Playgrounds' },
        { id: 'motion-hierarchy', label: 'Motion hierarchy', href: 'motion-hierarchy.html', group: 'Playgrounds' },
        { id: 'atelier', label: 'Atelier', href: 'atelier.html', group: 'Playgrounds' },
        { id: 'atelier-orb', label: 'Atelier Orb', href: 'atelier-orb.html', group: 'Playgrounds' },
        { id: 'gemini-sparkles', label: 'Sparkles', href: 'gemini-sparkles.html', group: 'Playgrounds' },
        { id: 'loading-icons', label: 'Loading', href: 'loading-icons.html', group: 'Playgrounds' },
        { id: 'collapsing-header', label: 'Collapsing header', href: 'collapsing-header.html', group: 'Playgrounds' },
        { id: 'microinteractions', label: 'Microinteractions', href: 'microinteractions.html', group: 'Playgrounds' },
        { id: 'microinteractions-13', label: '13 microinteractions', href: 'microinteractions-13.html', group: 'Playgrounds' },
        { id: 'moving-ui', label: 'Moving UI', href: 'moving-ui.html', group: 'Playgrounds' },
        { id: 'mesh-gradients', label: 'Mesh gradients', href: 'mesh-gradients.html', group: 'Playgrounds' },
        { id: 'motion-craft', label: 'Motion craft', href: 'motion-craft.html', group: 'Playgrounds' },
        { id: 'dolomites-flora', label: 'Dolomites Flora', href: 'dolomites-flora.html', group: 'Playgrounds' },
        { id: 'magazine-layout', label: 'Magazine layout', href: 'magazine-layout.html', group: 'Playgrounds' },
        { id: 'style-rules', label: 'Style rules', href: 'style-rules.html', group: 'Playgrounds' },
        { id: 'linear-vs-spring', label: 'Linear vs spring', href: 'linear-vs-spring.html', group: 'Playgrounds' },
        { id: 'smooth-interactions', label: 'Smooth interactions', href: 'smooth-interactions.html', group: 'Playgrounds' },
        { id: 'smooth-interactions-v2', label: 'Smooth interactions v2', href: 'smooth-interactions-v2.html', group: 'Playgrounds' },
        { id: 'thinking-loop', label: 'Thinking loop', href: 'thinking-loop.html', group: 'Playgrounds' },
        { id: 'onboarding', label: 'Onboarding', href: 'onboarding.html', group: 'Films' },
        { id: 'grok-bot-showreel', label: 'Grok Bot reel', href: 'grok-bot-showreel.html', group: 'Films' },
        { id: 'dub-promo-showreel', label: 'Dub promo', href: 'dub-promo-showreel.html', group: 'Films' },
        { id: 'learn-piano-101', label: 'Piano', href: 'learn-piano-101.html', group: 'Films' },
        { id: 'hk-middle-household-income-spend', label: 'HK middle spend', href: 'hk-middle-household-income-spend.html', group: 'Films' }
      ]
    },
    {
      id: 'stages',
      label: 'Stages',
      children: [
        { id: 'ascii-sharks', label: 'ASCII', href: 'ascii-sharks.html' },
        { id: 'ferry', label: 'Ferry', href: 'ferry.html' },
        { id: 'mtr', label: 'MTR', href: 'mtr.html' }
      ]
    }
  ];

  function eachPage(fn) {
    PAGE_LINKS.forEach(function (item) {
      if (item.children) item.children.forEach(fn);
      else fn(item);
    });
  }

  function activePageId() {
    var fromBody = document.body && document.body.getAttribute('data-page');
    if (fromBody) return fromBody;
    var path = (location.pathname || '').replace(/\\/g, '/');
    var file = path.split('/').pop() || 'index.html';
    if (!file || file === '') file = 'index.html';
    if (file === 'ui-combo.html' || file === 'index.html' || file === '/') return 'gallery';
    var found = '';
    eachPage(function (item) {
      if (item.href === file) found = item.id;
    });
    return found;
  }

  function categoryHas(item, active) {
    if (!item.children) return false;
    for (var i = 0; i < item.children.length; i++) {
      if (item.children[i].id === active) return true;
    }
    return false;
  }

  /* Preserve first-seen group order. Ungrouped children share an empty label. */
  function childGroups(item) {
    var order = [];
    var map = {};
    item.children.forEach(function (child) {
      var name = child.group || '';
      if (!map[name]) {
        map[name] = [];
        order.push(name);
      }
      map[name].push(child);
    });
    return order.map(function (name) {
      return { label: name, children: map[name] };
    });
  }

  /* More than 8 links with real group labels becomes a two-column flyout. */
  function flyoutColumns(item) {
    if (!item.children || item.children.length <= 8) return false;
    var named = 0;
    childGroups(item).forEach(function (group) {
      if (group.label) named += 1;
    });
    return named > 1;
  }

  function makeLink(item, active) {
    var a = document.createElement('a');
    var on = item.id === active;
    a.className = 'site-header__link' + (on ? ' is-active' : '');
    a.href = item.href;
    a.textContent = item.label;
    if (on) a.setAttribute('aria-current', 'page');
    return a;
  }

  function finePointer() {
    return window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  }

  function buildHeader() {
    var active = activePageId();
    var header = document.createElement('header');
    header.className = 'site-header';
    header.setAttribute('role', 'banner');

    var brand = document.createElement('a');
    brand.className = 'site-header__brand';
    brand.href = 'index.html';
    brand.textContent = 'ui-kit';
    header.appendChild(brand);

    var nav = document.createElement('nav');
    nav.className = 'site-header__nav';
    nav.setAttribute('aria-label', 'Site pages');

    var panel = document.createElement('div');
    panel.className = 'site-header__panel';
    panel.id = 'site-header-panel';
    panel.hidden = true;

    var panelNav = document.createElement('nav');
    panelNav.className = 'site-header__panel-nav';
    panelNav.setAttribute('aria-label', 'Site pages');

    var menus = [];

    function closeMenus(except) {
      menus.forEach(function (menu) {
        if (menu !== except) menu.forceClose(false);
      });
    }

    PAGE_LINKS.forEach(function (item) {
      if (item.children) {
        menus.push(buildMenu(item, active, closeMenus));
        nav.appendChild(menus[menus.length - 1].root);
        panelNav.appendChild(buildGroup(item, active));
      } else {
        nav.appendChild(makeLink(item, active));
        panelNav.appendChild(makeLink(item, active));
      }
    });

    panel.appendChild(panelNav);

    var toggle = document.createElement('button');
    toggle.type = 'button';
    toggle.className = 'site-header__toggle';
    toggle.setAttribute('aria-label', 'Open site menu');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-controls', 'site-header-panel');
    toggle.innerHTML = '<span class="site-header__burger" aria-hidden="true"></span>';

    header.appendChild(nav);
    header.appendChild(toggle);
    header.appendChild(panel);

    var open = false;
    var lastFocus = null;

    function setOpen(next) {
      open = !!next;
      header.classList.toggle('is-open', open);
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      toggle.setAttribute('aria-label', open ? 'Close site menu' : 'Open site menu');
      panel.hidden = !open;
      if (open) {
        lastFocus = document.activeElement;
        var first = panel.querySelector('a, button');
        if (first) first.focus();
      } else if (lastFocus && typeof lastFocus.focus === 'function') {
        lastFocus.focus();
      }
    }

    toggle.addEventListener('click', function () {
      setOpen(!open);
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        var closedOne = false;
        menus.forEach(function (menu) {
          if (!menu.isOpen()) return;
          var visible = menu.root.offsetParent !== null;
          if (!visible) {
            menu.forceClose(false);
            return;
          }
          var back = menu.root.contains(document.activeElement);
          menu.forceClose(back);
          closedOne = true;
        });
        if (closedOne) {
          e.preventDefault();
          return;
        }
        if (!open) return;
        e.preventDefault();
        setOpen(false);
        return;
      }
      if (!open || e.key !== 'Tab') return;
      var focusables = panel.querySelectorAll('a, button');
      if (!focusables.length) return;
      var first = focusables[0];
      var last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    });

    document.addEventListener('click', function (e) {
      menus.forEach(function (menu) {
        if (!menu.root.contains(e.target)) menu.forceClose(false);
      });
      if (!open) return;
      if (!header.contains(e.target)) setOpen(false);
    });

    return header;
  }

  function buildGroup(item, active) {
    var on = categoryHas(item, active);
    var group = document.createElement('div');
    group.className = 'site-header__group' + (on ? ' is-active' : '');
    if (on) group.setAttribute('aria-current', 'true');

    var label = document.createElement('p');
    label.className = 'site-header__group-label' + (on ? ' is-active' : '');
    label.id = 'site-header-group-' + item.id;
    label.textContent = item.label;

    var links = document.createElement('div');
    links.className = 'site-header__group-links';
    links.setAttribute('role', 'group');
    links.setAttribute('aria-labelledby', label.id);

    var columns = flyoutColumns(item);
    childGroups(item).forEach(function (bucket, index) {
      if (columns && bucket.label) {
        var sub = document.createElement('p');
        sub.className = 'site-header__subgroup-label';
        sub.id = 'site-header-sub-' + item.id + '-' + index;
        sub.textContent = bucket.label;
        if (bucket.children.some(function (child) { return child.id === active; })) {
          sub.classList.add('is-active');
        }
        var block = document.createElement('div');
        block.setAttribute('role', 'group');
        block.setAttribute('aria-labelledby', sub.id);
        bucket.children.forEach(function (child) {
          block.appendChild(makeLink(child, active));
        });
        links.appendChild(sub);
        links.appendChild(block);
        return;
      }
      bucket.children.forEach(function (child) {
        links.appendChild(makeLink(child, active));
      });
    });

    group.appendChild(label);
    group.appendChild(links);
    return group;
  }

  function buildMenu(item, active, closeMenus) {
    var on = categoryHas(item, active);
    var root = document.createElement('div');
    root.className = 'site-header__menu';

    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'site-header__link site-header__menu-btn' + (on ? ' is-active' : '');
    btn.setAttribute('aria-expanded', 'false');
    btn.setAttribute('aria-controls', 'site-header-menu-' + item.id);
    if (on) btn.setAttribute('aria-current', 'true');

    var label = document.createElement('span');
    label.textContent = item.label;
    var caret = document.createElement('span');
    caret.className = 'site-header__caret';
    caret.setAttribute('aria-hidden', 'true');
    btn.appendChild(label);
    btn.appendChild(caret);

    var fly = document.createElement('div');
    fly.className = 'site-header__flyout';
    fly.id = 'site-header-menu-' + item.id;
    fly.hidden = true;

    var card = document.createElement('div');
    card.className = 'site-header__flyout-card';
    card.setAttribute('role', 'group');
    card.setAttribute('aria-label', item.label);
    if (flyoutColumns(item)) {
      card.classList.add('site-header__flyout-card--cols');
      childGroups(item).forEach(function (bucket, index) {
        var col = document.createElement('div');
        col.className = 'site-header__fly-col';
        if (bucket.label) {
          var sub = document.createElement('p');
          sub.className = 'site-header__fly-label';
          sub.id = 'site-header-fly-' + item.id + '-' + index;
          sub.textContent = bucket.label;
          var list = document.createElement('div');
          list.setAttribute('role', 'group');
          list.setAttribute('aria-labelledby', sub.id);
          bucket.children.forEach(function (child) {
            list.appendChild(makeLink(child, active));
          });
          col.appendChild(sub);
          col.appendChild(list);
        } else {
          bucket.children.forEach(function (child) {
            col.appendChild(makeLink(child, active));
          });
        }
        card.appendChild(col);
      });
    } else {
      item.children.forEach(function (child) {
        card.appendChild(makeLink(child, active));
      });
    }
    fly.appendChild(card);

    root.appendChild(btn);
    root.appendChild(fly);

    var api = {
      root: root,
      pinned: false,
      hovering: false,
      suppress: false,
      closeTimer: 0
    };

    function focusInFlyout() {
      return fly.contains(document.activeElement);
    }

    function revealLink(link) {
      if (!link || fly.hidden) return;
      var cardBox = card.getBoundingClientRect();
      var linkBox = link.getBoundingClientRect();
      if (linkBox.top < cardBox.top) card.scrollTop -= cardBox.top - linkBox.top + 4;
      else if (linkBox.bottom > cardBox.bottom) card.scrollTop += linkBox.bottom - cardBox.bottom + 4;
    }

    function setExpanded(next) {
      var open = !!next;
      root.classList.toggle('is-open', open);
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      fly.hidden = !open;
      if (!open) return;
      revealLink(card.querySelector('[aria-current="page"]'));
    }

    function sync() {
      setExpanded(api.pinned || (api.hovering && !api.suppress && finePointer()) || focusInFlyout());
    }

    api.isOpen = function () {
      return btn.getAttribute('aria-expanded') === 'true';
    };

    api.forceClose = function (focusBtn) {
      api.pinned = false;
      api.hovering = false;
      api.suppress = true;
      if (api.closeTimer) {
        clearTimeout(api.closeTimer);
        api.closeTimer = 0;
      }
      setExpanded(false);
      if (focusBtn) btn.focus();
    };

    btn.addEventListener('click', function () {
      closeMenus(api);
      if (api.pinned) {
        api.forceClose(false);
        return;
      }
      api.suppress = false;
      api.pinned = true;
      setExpanded(true);
    });

    root.addEventListener('pointerenter', function () {
      if (!finePointer()) return;
      api.hovering = true;
      api.suppress = false;
      if (api.closeTimer) {
        clearTimeout(api.closeTimer);
        api.closeTimer = 0;
      }
      closeMenus(api);
      sync();
    });

    root.addEventListener('pointerleave', function () {
      api.hovering = false;
      api.suppress = false;
      if (api.closeTimer) clearTimeout(api.closeTimer);
      api.closeTimer = setTimeout(function () {
        api.closeTimer = 0;
        if (!api.hovering) sync();
      }, 140);
    });

    btn.addEventListener('keydown', function (e) {
      var links = card.querySelectorAll('a');
      if (!links.length) return;
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        e.preventDefault();
        closeMenus(api);
        api.suppress = false;
        api.pinned = true;
        setExpanded(true);
        var edge = e.key === 'ArrowDown' ? links[0] : links[links.length - 1];
        edge.focus();
        revealLink(edge);
      } else if (e.key === 'Escape' && api.isOpen()) {
        e.preventDefault();
        e.stopPropagation();
        api.forceClose(false);
      }
    });

    card.addEventListener('keydown', function (e) {
      var links = Array.prototype.slice.call(card.querySelectorAll('a'));
      var i = links.indexOf(document.activeElement);
      var next = null;
      if (e.key === 'ArrowDown' && links.length) {
        e.preventDefault();
        next = links[(i + 1) % links.length];
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        if (i <= 0) {
          btn.focus();
          return;
        }
        next = links[i - 1];
      } else if (e.key === 'Home' && links.length) {
        e.preventDefault();
        next = links[0];
      } else if (e.key === 'End' && links.length) {
        e.preventDefault();
        next = links[links.length - 1];
      } else if (e.key === 'Escape') {
        e.preventDefault();
        e.stopPropagation();
        api.forceClose(true);
      }
      if (next) {
        next.focus();
        revealLink(next);
      }
    });

    root.addEventListener('focusout', function () {
      setTimeout(function () {
        if (!root.contains(document.activeElement)) {
          api.pinned = false;
          sync();
        }
      }, 0);
    });

    return api;
  }

  function mount() {
    var existing = document.querySelector('.site-header');
    if (existing) return;
    var header = buildHeader();
    var root = document.getElementById('site-header-root');
    if (root) {
      root.appendChild(header);
    } else if (document.body.firstChild) {
      document.body.insertBefore(header, document.body.firstChild);
    } else {
      document.body.appendChild(header);
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', mount);
  } else {
    mount();
  }

  var headerSrc = document.currentScript && document.currentScript.src;
  if (!document.querySelector('script[data-copy-ai-prompt]')) {
    var promptSrc = 'shared/copy-ai-prompt.js?v=54';
    if (headerSrc) {
      promptSrc = headerSrc.replace(/site-header\.js(?:\?[^#]*)?/, 'copy-ai-prompt.js?v=54');
    }
    var promptScript = document.createElement('script');
    promptScript.src = promptSrc;
    promptScript.setAttribute('data-copy-ai-prompt', '');
    document.head.appendChild(promptScript);
  }
})();
