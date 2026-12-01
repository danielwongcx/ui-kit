/**
 * Copy AI prompt — one header control on every page.
 * On click, assembles a paste-ready SKILL.md from this page:
 * front matter, the study's teaching, then the markup, styles,
 * behavior, and any per-effect recipes the page already exposes.
 * The site header, section index, and this script stay out of it.
 */
(function () {
  'use strict';

  var IDLE = 'Copy AI prompt';
  var SKIP = [
    '.phone', '.screen', '.stage', '.bezel', '.canvas', '.canvas-body',
    '.device', '.gal-stage', '.card__stage', '.dock', 'nav', '.lib-nav',
    '.site-header', '.sec-fab', '.sec-fab-wrap', 'footer', 'pre', 'svg',
    'canvas', '.sr', '.sr-only', '.copy-live'
  ].join(', ');

  function clean(value) {
    return String(value || '').replace(/\s+/g, ' ').trim();
  }

  function cleanCode(value) {
    var text = String(value || '').replace(/\r\n/g, '\n');
    if (text.indexOf('update_state') !== -1) {
      text = text.split('\n').filter(function (line) {
        return line.indexOf('update_state') === -1;
      }).join('\n');
    }
    return text.replace(/^\n+/, '').replace(/\s+$/, '');
  }

  function slug(value) {
    return String(value || '')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '')
      .slice(0, 64);
  }

  function skillName() {
    var file = (location.pathname.split('/').pop() || 'index.html').split('?')[0].split('#')[0].toLowerCase();
    if (!file || file === '/') file = 'index.html';
    var stem = file.replace(/\.html$/, '');
    if (!stem || stem === 'index' || stem === 'ui-combo') stem = 'gallery';
    var id = slug(stem);
    return /^[a-z0-9-]{1,64}$/.test(id) ? id : 'page';
  }

  function safeHeading(value) {
    var text = clean(value).replace(/^#+\s*/, '').replace(/[<>[\]]/g, '');
    if (text.length > 90) text = text.slice(0, 87).replace(/\s+\S*$/, '') + '…';
    return text;
  }

  function yamlQuote(value) {
    return '"' + String(value)
      .replace(/\\/g, '\\\\')
      .replace(/"/g, '\\"')
      .replace(/\r/g, '')
      .replace(/\n/g, ' ') + '"';
  }

  function clampText(value, max) {
    var text = clean(value);
    if (text.length <= max) return text;
    var cut = text.slice(0, max - 1);
    cut = cut.replace(/\s+\S*$/, '');
    return cut + '.';
  }

  function firstSentence(value) {
    var text = clean(value);
    var match = text.match(/^.{24,220}?[.!?](?:\s|$)/);
    if (match) return match[0].trim();
    if (text.length <= 220) return text;
    var cut = text.slice(0, 220);
    var sep = Math.max(cut.lastIndexOf(' · '), cut.lastIndexOf(', '), cut.lastIndexOf(' '));
    if (sep > 40) cut = cut.slice(0, sep);
    return cut.replace(/[·,;:\s]+$/, '') + '.';
  }

  function inSkip(el) {
    return !!(el && el.closest && el.closest(SKIP));
  }

  function contentRoot() {
    return document.querySelector('main')
      || document.querySelector('.lib')
      || document.querySelector('.gal-page')
      || document.body;
  }

  function skillTitle(root) {
    var nodes = root.querySelectorAll('h1');
    var i;
    for (i = 0; i < nodes.length; i++) {
      if (inSkip(nodes[i])) continue;
      var text = safeHeading(nodes[i].textContent);
      if (text) return text;
    }
    return safeHeading(document.title.replace(/\s*[·|—–-]\s*ui-kit\s*$/i, '')) || 'UI pattern';
  }

  function metaDescription() {
    var meta = document.querySelector('meta[name="description"]');
    return meta ? clean(meta.getAttribute('content')) : '';
  }

  function headNotes() {
    var notes = [];
    if (!document.head) return notes;
    var walker = document.createTreeWalker(document.head, NodeFilter.SHOW_COMMENT, null);
    var node = walker.nextNode();
    while (node) {
      var text = clean(node.textContent);
      if (text.length >= 40 && text.length <= 900) notes.push(text);
      node = walker.nextNode();
    }
    return notes.slice(0, 2);
  }

  function usefulParagraph(text) {
    if (!text || text.length < 3) return false;
    if (/^\d{1,3}$/.test(text)) return false;
    return true;
  }

  function listItems(list) {
    var items = [];
    var children = list.children;
    var i;
    for (i = 0; i < children.length; i++) {
      if (!children[i].matches || !children[i].matches('li')) continue;
      var text = clean(children[i].textContent);
      if (!usefulParagraph(text)) continue;
      if (text.length > 320) text = text.slice(0, 317).replace(/\s+\S*$/, '') + '…';
      items.push(text);
      if (items.length === 24) break;
    }
    return items;
  }

  function collectTeaching(root) {
    var leads = [];
    var blocks = [];
    var current = null;
    var seenH2 = false;

    function addLead(text) {
      if (!usefulParagraph(text) || leads.length >= 4) return;
      if (leads.indexOf(text) !== -1) return;
      leads.push(text);
    }

    var classed = root.querySelectorAll('.lede, .lead, .subtitle, .dek, .kicker, .lib-hero p, .gal-header p, .hero p');
    var c;
    for (c = 0; c < classed.length; c++) {
      if (!inSkip(classed[c])) addLead(clean(classed[c].textContent));
    }

    var walker = document.createTreeWalker(root, NodeFilter.SHOW_ELEMENT, null);
    var el = walker.nextNode();
    while (el) {
      if (el.matches('h2, h3')) {
        if (!inSkip(el)) {
          var title = safeHeading(el.textContent);
          if (title) {
            seenH2 = true;
            current = { level: el.tagName, title: title, paras: [], lists: [] };
            blocks.push(current);
          }
        }
        el = walker.nextNode();
        continue;
      }
      if (inSkip(el)) {
        el = walker.nextNode();
        continue;
      }
      if (el.matches('p')) {
        var text = clean(el.textContent);
        if (usefulParagraph(text)) {
          if (!seenH2) addLead(text);
          else if (current && leads.indexOf(text) === -1 && current.paras.length < 6 && current.paras.indexOf(text) === -1) current.paras.push(text);
        }
      } else if (el.matches('ul, ol') && !(el.parentElement && el.parentElement.closest('ul, ol'))) {
        var items = listItems(el);
        if (items.length && current) current.lists.push(items);
        else if (items.length && !seenH2) {
          current = { level: 'H2', title: 'Rules', paras: [], lists: [items] };
          blocks.push(current);
          seenH2 = true;
        }
      }
      el = walker.nextNode();
    }

    var meta = metaDescription();
    if (meta) {
      var already = leads.some(function (lead) { return lead.indexOf(meta.slice(0, 48)) !== -1; });
      if (!already) leads.unshift(meta);
    }
    if (!leads.length) {
      var loose = root.querySelectorAll('p');
      for (c = 0; c < loose.length && leads.length < 3; c++) {
        if (inSkip(loose[c])) continue;
        addLead(clean(loose[c].textContent));
      }
    }

    return { leads: leads.slice(0, 4), blocks: trimBlocks(blocks), notes: headNotes() };
  }

  function trimBlocks(blocks) {
    var filled = blocks.filter(function (block) {
      return block.paras.length || block.lists.length;
    });
    var use = filled;
    if (filled.length > 48) {
      var h2 = filled.filter(function (block) { return block.level === 'H2'; });
      if (h2.length && h2.length < filled.length && h2.length <= 48) use = h2;
    }
    if (use.length <= 48) return use;
    var kept = use.slice(0, 12);
    kept.push({
      level: 'H2',
      title: 'Other parts',
      paras: [
        'The page has ' + (use.length - 12) + ' further parts. Their markup and code are in the implementation below, each under its own heading. Open the one that matches the piece you are building.'
      ],
      lists: []
    });
    return kept;
  }

  function renderTeaching(block) {
    var lines = [];
    lines.push((block.level === 'H3' ? '### ' : '## ') + block.title);
    lines.push('');
    block.paras.forEach(function (para) {
      lines.push(para);
      lines.push('');
    });
    block.lists.forEach(function (items) {
      var shown = items.slice(0, 10);
      shown.forEach(function (item) {
        lines.push('- ' + item);
      });
      if (items.length > shown.length) {
        lines.push('- …and ' + (items.length - shown.length) + ' more in the page structure');
      }
      lines.push('');
    });
    return lines.join('\n');
  }

  function titleFromId(id) {
    var text = String(id || '').replace(/^snippet-/, '').replace(/[-_]+/g, ' ').trim();
    if (!text) return 'Snippet';
    return text.charAt(0).toUpperCase() + text.slice(1);
  }

  function recipeMap(text) {
    var data;
    try { data = JSON.parse(text); } catch (err) { return null; }
    if (!data || typeof data !== 'object' || Array.isArray(data)) return null;
    var keys = Object.keys(data);
    if (!keys.length) return null;
    var i;
    for (i = 0; i < keys.length; i++) {
      if (typeof data[keys[i]] !== 'string' || !cleanCode(data[keys[i]])) return null;
    }
    return data;
  }

  function sortKeys(keys) {
    return keys.slice().sort(function (a, b) {
      var na = /^[0-9]+$/.test(a) ? parseInt(a, 10) : NaN;
      var nb = /^[0-9]+$/.test(b) ? parseInt(b, 10) : NaN;
      if (!isNaN(na) && !isNaN(nb)) return na - nb;
      return a < b ? -1 : a > b ? 1 : 0;
    });
  }

  function pushRecipe(list, seen, title, code) {
    var body = cleanCode(code);
    if (!body || seen[body]) return;
    seen[body] = true;
    list.push({ title: safeHeading(title) || 'Recipe', code: body });
  }

  function plainRecipes(seen) {
    var list = [];
    var nodes = document.querySelectorAll('script[type="text/plain"]');
    var i;
    for (i = 0; i < nodes.length; i++) {
      pushRecipe(list, seen, titleFromId(nodes[i].id), nodes[i].textContent);
    }
    return list;
  }

  function jsonRecipes(seen) {
    var list = [];
    var extras = [];
    var nodes = document.querySelectorAll('script[type="application/json"]');
    var i;
    for (i = 0; i < nodes.length; i++) {
      var raw = nodes[i].textContent || '';
      var map = recipeMap(raw);
      if (!map) {
        var data = cleanCode(raw);
        if (data) extras.push({ title: titleFromId(nodes[i].id) || 'Data', lang: 'json', code: data });
        continue;
      }
      sortKeys(Object.keys(map)).forEach(function (key) {
        pushRecipe(list, seen, titleFromId(key), map[key]);
      });
    }
    return { recipes: list, extras: extras };
  }

  function dataCopyRecipes(seen) {
    var list = [];
    var nodes = document.querySelectorAll('[data-copy]');
    var i;
    for (i = 0; i < nodes.length; i++) {
      if (nodes[i].closest && nodes[i].closest('.site-header')) continue;
      var text = (nodes[i].getAttribute('data-copy') || '').replace(/^\s+|\s+$/g, '');
      if (text.length < 8) continue;
      /* Slugs such as card-resize point at a snippet map. The map is the recipe. */
      if (/^[a-z0-9-]{1,80}$/.test(text)) continue;
      var name = nodes[i].getAttribute('data-announce')
        || nodes[i].getAttribute('aria-label')
        || nodes[i].textContent;
      name = clean(name).replace(/^Copy(?: the)?\s+/i, '');
      pushRecipe(list, seen, name || 'Recipe', text);
    }
    return list;
  }

  function isClipboardHelper(code) {
    if (!code || !/navigator\.clipboard|execCommand\(/.test(code)) return false;
    if (/requestAnimationFrame|\.getContext\(|\bgsap\b|localStorage|matchMedia|IntersectionObserver|pointerdown|AudioContext|WebGL|scrollTop|ResizeObserver|customElements/i.test(code)) {
      return false;
    }
    return code.length < 9000;
  }

  function isAnalytics(code) {
    return code.length < 2000 && /gtag\(|googletagmanager|plausible\(/.test(code);
  }

  function scriptTitle(code, index, total) {
    var block = code.match(/^\s*\/\*\*?([\s\S]*?)\*\//);
    var line = block ? clean(block[1]) : '';
    if (!line) {
      var slash = code.match(/^\s*\/\/\s*(.{8,90})/);
      line = slash ? clean(slash[1]) : '';
    }
    if (line.length > 80) line = line.slice(0, 77).replace(/\s+\S*$/, '') + '…';
    if (line) return line;
    return total > 1 ? 'Page script ' + (index + 1) : 'Page script';
  }

  function inlineStyles() {
    var blocks = [];
    var nodes = document.querySelectorAll('style');
    var i;
    for (i = 0; i < nodes.length; i++) {
      if (nodes[i].id === 'copy-ai-prompt-style') continue;
      var text = cleanCode(nodes[i].textContent);
      if (text) blocks.push(text);
    }
    return blocks.join('\n\n');
  }

  function inlineScripts() {
    var list = [];
    var nodes = document.querySelectorAll('script');
    var i;
    for (i = 0; i < nodes.length; i++) {
      var node = nodes[i];
      if (node.getAttribute('src')) continue;
      var type = (node.getAttribute('type') || '').toLowerCase();
      if (type && type !== 'text/javascript' && type !== 'application/javascript' && type !== 'module') continue;
      var code = cleanCode(node.textContent);
      if (!code || isClipboardHelper(code) || isAnalytics(code)) continue;
      list.push(code);
    }
    return list;
  }

  function absUrl(spec, base) {
    try { return new URL(spec, base || location.href).href; } catch (err) { return ''; }
  }

  function skipUrl(href) {
    var url;
    try { url = new URL(href, location.href); } catch (err) { return true; }
    if (url.protocol === 'data:' || url.protocol === 'blob:') return true;
    if (url.origin !== location.origin) return true;
    var path = url.pathname;
    if (/\/site-header\.(?:js|css)$/.test(path)) return true;
    if (/\/copy-ai-prompt\.js$/.test(path)) return true;
    if (/\/section-fab\.(?:js|css)$/.test(path)) return true;
    if (/\/gsap\.min\.js$/.test(path)) return true;
    if (/\.(?:png|jpe?g|gif|webp|svg|ico|woff2?|mp3|mp4|map)$/i.test(path)) return true;
    return false;
  }

  function pathLabel(href) {
    try {
      var url = new URL(href);
      var path = url.pathname;
      var root = location.pathname.replace(/[^/]*$/, '');
      if (root && path.indexOf(root) === 0) path = path.slice(root.length);
      path = path.replace(/^\//, '');
      return path + (url.search || '');
    } catch (err) {
      return href;
    }
  }

  function kindFrom(href) {
    var path = href.split('?')[0].toLowerCase();
    if (/\.css$/.test(path)) return 'css';
    if (/\.json$/.test(path)) return 'json';
    return 'js';
  }

  function listedAssets() {
    var list = [];
    var links = document.querySelectorAll('link[rel="stylesheet"][href]');
    var scripts = document.querySelectorAll('script[src]');
    var i;
    for (i = 0; i < links.length; i++) {
      var href = absUrl(links[i].getAttribute('href'));
      if (href && !skipUrl(href)) list.push({ url: href, kind: 'css' });
    }
    for (i = 0; i < scripts.length; i++) {
      var src = absUrl(scripts[i].getAttribute('src'));
      if (src && !skipUrl(src)) list.push({ url: src, kind: 'js' });
    }
    return list;
  }

  function importsIn(text) {
    var found = [];
    function add(spec) {
      if (spec && found.indexOf(spec) === -1) found.push(spec);
    }
    var re = /import\s*(?:[^'"()\n]+?\s+from\s*)?['"](\.[^'"]+)['"]|import\s*\(\s*['"](\.[^'"]+)['"]/g;
    var match;
    while ((match = re.exec(text))) add(match[1] || match[2]);
    var fromRe = /\bfrom\s+['"](\.[^'"]+)['"]/g;
    while ((match = fromRe.exec(text))) add(match[1]);
    return found;
  }

  function specialsIn(text) {
    var found = [];
    var re = /['"]([^'"]*(?:codes\.json|catalog-slim\.json)[^'"]*)['"]/g;
    var match;
    while ((match = re.exec(text))) found.push(match[1]);
    return found;
  }

  function fetchText(url) {
    return fetch(url, { credentials: 'same-origin' }).then(function (res) {
      if (!res.ok) throw new Error('missing');
      var type = (res.headers.get('content-type') || '').toLowerCase();
      if (/image|font|audio|video|octet-stream/.test(type)) throw new Error('binary');
      return res.text();
    });
  }

  function gatherFiles(seeds) {
    var seen = {};
    var result = [];
    var queue = seeds.slice();

    function step() {
      if (!queue.length || result.length >= 80) return Promise.resolve(result);
      var batch = queue.splice(0, queue.length);
      return Promise.all(batch.map(function (item) {
        if (!item || !item.url || seen[item.url] || skipUrl(item.url)) return null;
        seen[item.url] = true;
        return fetchText(item.url).then(function (text) {
          return { url: item.url, kind: item.kind || kindFrom(item.url), text: cleanCode(text), missing: false };
        }).catch(function () {
          return { url: item.url, kind: item.kind || kindFrom(item.url), text: '', missing: true };
        });
      })).then(function (files) {
        files.forEach(function (file) {
          if (!file) return;
          result.push(file);
          if (!file.text) return;
          if (file.kind === 'js' || /\.js(?:$|\?)/.test(file.url)) {
            importsIn(file.text).forEach(function (spec) {
              var url = absUrl(spec, file.url);
              if (url && !seen[url]) queue.push({ url: url, kind: 'js' });
            });
          }
          specialsIn(file.text).forEach(function (spec) {
            var url = absUrl(spec, file.url);
            if (url && !seen[url]) queue.push({ url: url, kind: kindFrom(url) });
          });
        });
        return step();
      });
    }

    return step();
  }

  function unwrapSections(root) {
    var inners = root.querySelectorAll('.sec-body__inner');
    var i;
    for (i = 0; i < inners.length; i++) {
      var inner = inners[i];
      var body = inner.parentElement;
      if (!body || !body.classList.contains('sec-body') || !body.parentElement) continue;
      var parent = body.parentElement;
      while (inner.firstChild) parent.insertBefore(inner.firstChild, body);
      parent.removeChild(body);
    }
  }

  function pageHtml() {
    var root = contentRoot();
    var clone = root.cloneNode(true);
    unwrapSections(clone);
    var drop = clone.querySelectorAll([
      'script', 'noscript', 'link',
      '.site-header', '.lib-nav', '.sec-fab', '.sec-fab-wrap', '.sec-toggle',
      '#copy-ai-prompt', '.site-header__prompt', '.site-header__prompt-status',
      '[data-copy-ai-prompt]'
    ].join(', '));
    var i;
    for (i = drop.length - 1; i >= 0; i--) drop[i].remove();
    var buttons = clone.querySelectorAll('button');
    for (i = 0; i < buttons.length; i++) {
      var cls = typeof buttons[i].className === 'string' ? buttons[i].className : '';
      if (/(^|\s)[\w-]*copy(?:\s|$)/i.test(cls)) buttons[i].remove();
    }
    return clone.outerHTML.replace(/\n{3,}/g, '\n\n').trim();
  }

  function langOf(code) {
    var hasJs = /\b(function|const|let|var|=>|document\.|window\.)\b/.test(code);
    var hasCss = /(^|\n)\s*[@.:#*a-zA-Z[][^{;\n]*\{/.test(code) || /(^|\n)\s*--[a-z]/.test(code);
    var hasHtml = /<\/?[a-z][^>]*>/i.test(code);
    var kinds = (hasJs ? 1 : 0) + (hasCss ? 1 : 0) + (hasHtml ? 1 : 0);
    if (kinds !== 1) return '';
    if (hasJs) return 'js';
    if (hasCss) return 'css';
    return 'html';
  }

  function fence(lang, code) {
    var ticks = '```';
    var runs = code.match(/`{3,}/g);
    if (runs) {
      var max = 3;
      runs.forEach(function (run) { if (run.length >= max) max = run.length + 1; });
      ticks = new Array(max + 1).join('`');
    }
    return ticks + (lang || '') + '\n' + code.replace(/\s+$/, '') + '\n' + ticks;
  }

  function uniqueTitle(title, used) {
    var base = title || 'Part';
    var next = base;
    var n = 2;
    while (used[next]) {
      next = base + ' ' + n;
      n += 1;
    }
    used[next] = true;
    return next;
  }

  function catalogIndex(files) {
    var index = { elements: {}, packs: {} };
    var i;
    for (i = 0; i < files.length; i++) {
      if (files[i].url.indexOf('catalog-slim.json') === -1 || !files[i].text) continue;
      try {
        var data = JSON.parse(files[i].text);
        (data.packs || []).forEach(function (pack) {
          index.packs[pack.pack] = pack.title || pack.pack;
        });
        (data.elements || []).forEach(function (el) {
          if (el && el.id) index.elements[el.id] = el;
        });
      } catch (err) { /* catalog is optional labeling */ }
    }
    return index;
  }

  function recipeTitle(key, code, catalog) {
    var item = catalog.elements[key];
    if (item && item.name) return (item.id || key) + ' ' + item.name;
    var comment = code.match(/\/\/[^\n]*?([A-Z][^/\n]{2,60})/);
    if (/^[0-9]+$/.test(key) && comment) return key + ' ' + clean(comment[1]);
    return titleFromId(key);
  }

  function pageUses(pattern) {
    var chunks = [];
    var nodes = document.querySelectorAll('style, script, link[href]');
    var i;
    for (i = 0; i < nodes.length; i++) {
      var node = nodes[i];
      if (node.getAttribute('data-copy-ai-prompt') !== null) continue;
      var src = node.getAttribute('src') || '';
      var href = node.getAttribute('href') || '';
      if (/copy-ai-prompt|site-header|section-fab/.test(src + href)) continue;
      if (node.textContent) chunks.push(node.textContent);
      if (src) chunks.push(src);
      if (href) chunks.push(href);
    }
    return pattern.test(chunks.join('\n'));
  }

  function describe(title, teaching) {
    var what = firstSentence((teaching.leads && teaching.leads[0]) || title);
    var triggers = [];
    teaching.blocks.forEach(function (block) {
      if (block.title && block.title !== 'Other parts' && block.title !== 'Rules' && triggers.length < 8) {
        triggers.push(block.title);
      }
    });
    var hook = triggers.length ? triggers.join(', ') : title;
    return clampText(
      'Use this to build or adapt the ' + title + ' pattern. ' + what +
      ' Reach for this skill whenever the user mentions ' + hook +
      ', asks for this kind of interface, or wants a screen that should behave like this study, even if they never name the page.',
      700
    );
  }

  function buildSkill() {
    var root = contentRoot();
    var title = skillTitle(root);
    var name = skillName();
    var teaching = collectTeaching(root);
    var seenRecipe = {};
    var recipes = plainRecipes(seenRecipe);
    var jsonPack = jsonRecipes(seenRecipe);
    recipes = recipes.concat(jsonPack.recipes).concat(dataCopyRecipes(seenRecipe));
    var scripts = inlineScripts();
    var html = pageHtml();
    var css = inlineStyles();
    var seeds = listedAssets();
    scripts.forEach(function (code) {
      importsIn(code).forEach(function (spec) {
        var url = absUrl(spec);
        if (url) seeds.push({ url: url, kind: 'js' });
      });
      specialsIn(code).forEach(function (spec) {
        var url = absUrl(spec);
        if (url) seeds.push({ url: url, kind: kindFrom(url) });
      });
    });

    return gatherFiles(seeds).then(function (files) {
      var catalog = catalogIndex(files);
      var parts = [];
      var missing = [];
      var used = {};

      if (html) parts.push({ title: uniqueTitle('Page structure', used), lang: 'html', code: html });
      if (css) parts.push({ title: uniqueTitle('Styles', used), lang: 'css', code: css });

      files.forEach(function (file) {
        if (file.missing) {
          missing.push(pathLabel(file.url));
          return;
        }
        if (!file.text) return;
        if (file.kind === 'json' || /\.json(?:$|\?)/.test(file.url)) {
          var map = recipeMap(file.text);
          if (map) {
            sortKeys(Object.keys(map)).forEach(function (key) {
              pushRecipe(recipes, seenRecipe, recipeTitle(key, map[key], catalog), map[key]);
            });
            return;
          }
        }
        var label = pathLabel(file.url);
        var lang = file.kind === 'css' ? 'css' : (file.kind === 'json' ? 'json' : 'js');
        parts.push({ title: uniqueTitle(label, used), lang: lang, code: file.text });
      });

      scripts.forEach(function (code, index) {
        parts.push({
          title: uniqueTitle(safeHeading(scriptTitle(code, index, scripts.length)), used),
          lang: 'js',
          code: code
        });
      });

      jsonPack.extras.forEach(function (extra) {
        parts.push({ title: uniqueTitle(extra.title, used), lang: 'json', code: extra.code });
      });

      recipes.forEach(function (recipe) {
        parts.push({
          title: uniqueTitle('Recipe: ' + recipe.title, used),
          lang: langOf(recipe.code),
          code: recipe.code,
          recipe: true
        });
      });

      var lines = [];
      var compat = [];
      if (pageUses(/gsap\.min\.js/)) compat.push('GSAP (`gsap`) for the timeline');
      if (pageUses(/fonts\.googleapis\.com|fonts\.gstatic\.com/)) compat.push('a web font, with a system face as a fallback');

      lines.push('---');
      lines.push('name: ' + name);
      lines.push('description: ' + yamlQuote(describe(title, teaching)));
      if (compat.length) lines.push('compatibility: ' + yamlQuote('Requires ' + compat.join('; ') + '.'));
      lines.push('---');
      lines.push('');
      lines.push('# ' + title);
      lines.push('');
      lines.push('Build this pattern into the interface you are working on. The page is one worked example. Keep the reasons in the notes, because the timing, the origin, and the hierarchy are what make the result feel deliberate. Change the names, the data, and the colors so they belong to the product in front of you.');
      lines.push('');
      lines.push('## What this study is for');
      lines.push('');
      if (teaching.leads.length) {
        teaching.leads.forEach(function (lead) {
          lines.push(lead);
          lines.push('');
        });
      } else {
        lines.push('Apply the ' + title + ' pattern wherever that job shows up. The sample is a carrier for the rules, not the only place they fit.');
        lines.push('');
      }
      if (teaching.notes.length) {
        lines.push('## Notes from the page');
        lines.push('');
        teaching.notes.forEach(function (note) {
          lines.push(note);
          lines.push('');
        });
      }
      teaching.blocks.forEach(function (block) {
        lines.push(renderTeaching(block).replace(/\s+$/, ''));
        lines.push('');
      });

      lines.push('## How to apply it');
      lines.push('');
      lines.push('Use the notes when you decide how the screen should behave. A duration, an origin, or a rank in those notes is there so the move feels intentional rather than decorative, so carry that reason into the new screen even when the layout changes.');
      lines.push('');
      lines.push('The sections below are the study\'s own markup, styles, and behavior. Open the one that matches the piece you are building. Leave out the site header, the in-page section index, and the clipboard control that sits around the study.');
      lines.push('');
      if (pageUses(/prefers-reduced-motion|data-motion|\breduce=1\b/)) {
        lines.push('Keep the reduced-motion path the study already has. It holds the same information without the travel, so the pattern stays usable when the motion should stay still.');
        lines.push('');
      }
      if (pageUses(/--primary\b/) && pageUses(/--brand\b/)) {
        lines.push('Where the study sets both a brand color and a product primary, keep them apart. The brand color is the mark. Controls, links, and focus use the product primary, because that is the color a person acts on.');
        lines.push('');
      }
      compat.forEach(function (item) {
        lines.push('This study expects ' + item + '.');
        lines.push('');
      });
      if (missing.length) {
        lines.push('These files belong to the study and could not be read while assembling this skill: ' + missing.join(', ') + '.');
        lines.push('');
      }

      var recipeCount = parts.filter(function (part) { return part.recipe; }).length;
      var large = parts.some(function (part) { return part.code.length > 40000; }) || recipeCount > 16;
      if (parts.length > 1) {
        lines.push('## Contents');
        lines.push('');
        if (large) {
          lines.push('The notes above are the method. The rest is reference. Open only the part you are building.');
          lines.push('');
        }
        parts.forEach(function (part) {
          if (part.recipe) return;
          lines.push('- ' + part.title);
        });
        if (recipeCount) {
          lines.push('- Recipes (' + recipeCount + '). Each effect has its own heading. Open the one you are building.');
        }
        lines.push('');
      }

      parts.forEach(function (part) {
        lines.push('## ' + part.title);
        lines.push('');
        lines.push(fence(part.lang, part.code));
        lines.push('');
      });

      return lines.join('\n').replace(/\n{3,}/g, '\n\n').replace(/\s+$/, '') + '\n';
    });
  }

  function parseColor(input) {
    var value = String(input || '').trim();
    var hex = value.match(/^#([0-9a-f]{3}|[0-9a-f]{6})$/i);
    if (hex) {
      var h = hex[1];
      if (h.length === 3) h = h.charAt(0) + h.charAt(0) + h.charAt(1) + h.charAt(1) + h.charAt(2) + h.charAt(2);
      return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)];
    }
    var rgb = value.match(/^rgba?\(\s*([\d.]+)[,\s]+([\d.]+)[,\s]+([\d.]+)/i);
    if (rgb) return [Number(rgb[1]), Number(rgb[2]), Number(rgb[3])];
    return null;
  }

  function contrastInk(color) {
    var rgb = parseColor(color);
    if (!rgb) return '#f7f5f2';
    function lin(channel) {
      var c = channel / 255;
      return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
    }
    var L = 0.2126 * lin(rgb[0]) + 0.7152 * lin(rgb[1]) + 0.0722 * lin(rgb[2]);
    return L > 0.45 ? '#1c1c22' : '#f7f5f2';
  }

  function usedColor(token, host) {
    var probe = document.createElement('span');
    probe.setAttribute('data-copy-ai-prompt', '');
    probe.style.cssText = 'position:absolute;left:-9999px;top:0;background-color:var(' + token + ');';
    (host || document.body).appendChild(probe);
    var color = getComputedStyle(probe).backgroundColor;
    probe.remove();
    if (!color || color === 'transparent' || color === 'rgba(0, 0, 0, 0)') return '';
    return color;
  }

  function tokenHost(name) {
    var nodes = [document.documentElement, document.body];
    var extra = document.querySelectorAll('main, .shell, .page, .lib');
    var i;
    for (i = 0; i < extra.length && i < 4; i++) nodes.push(extra[i]);
    for (i = 0; i < nodes.length; i++) {
      if (getComputedStyle(nodes[i]).getPropertyValue(name).trim()) return nodes[i];
    }
    return null;
  }

  function paintDone(button) {
    var host = tokenHost('--primary');
    var bg = host ? usedColor('--primary', host) : '';
    var fg = '';
    if (bg) {
      var inkHost = tokenHost('--primary-ink') || host;
      fg = inkHost ? usedColor('--primary-ink', inkHost) : '';
      if (!fg) fg = contrastInk(bg);
    } else {
      bg = getComputedStyle(button).color;
      fg = contrastInk(bg);
    }
    if (bg) button.style.setProperty('--prompt-done', bg);
    if (fg) button.style.setProperty('--prompt-done-ink', fg);
  }

  function copyText(text) {
    function legacy() {
      return new Promise(function (resolve, reject) {
        var area = document.createElement('textarea');
        area.value = text;
        area.setAttribute('readonly', '');
        area.setAttribute('aria-hidden', 'true');
        area.style.cssText = 'position:fixed;top:0;left:0;width:1px;height:1px;padding:0;border:0;outline:none;box-shadow:none;background:transparent;opacity:0;';
        document.body.appendChild(area);
        area.focus();
        area.select();
        try { area.setSelectionRange(0, area.value.length); } catch (err) {}
        var ok = false;
        try { ok = document.execCommand('copy'); } catch (err2) { ok = false; }
        document.body.removeChild(area);
        if (ok) resolve();
        else reject(new Error('copy failed'));
      });
    }
    if (navigator.clipboard && window.isSecureContext && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(text).catch(legacy);
    }
    return legacy();
  }

  function mount() {
    if (document.getElementById('copy-ai-prompt')) return;
    var header = document.querySelector('.site-header');
    var button = document.createElement('button');
    button.type = 'button';
    button.id = 'copy-ai-prompt';
    button.className = 'site-header__prompt';
    button.textContent = IDLE;
    button.setAttribute('aria-label', IDLE);

    var status = document.createElement('span');
    status.id = 'copy-ai-prompt-status';
    status.className = 'site-header__prompt-status';
    status.setAttribute('aria-live', 'polite');
    status.setAttribute('aria-atomic', 'true');
    button.setAttribute('aria-describedby', status.id);

    if (header) {
      var toggle = header.querySelector('.site-header__toggle');
      if (toggle) header.insertBefore(button, toggle);
      else header.appendChild(button);
      header.appendChild(status);
    } else {
      button.classList.add('copy-ai-prompt--fallback');
      document.body.appendChild(button);
      document.body.appendChild(status);
    }

    var busy = false;
    var timer = 0;

    function say(text) {
      status.textContent = '';
      status.textContent = text;
    }

    function reset() {
      button.textContent = IDLE;
      button.classList.remove('is-done', 'is-fail');
      button.setAttribute('aria-label', IDLE);
    }

    function finish(label, message, ok) {
      busy = false;
      button.removeAttribute('aria-disabled');
      button.textContent = label;
      button.classList.toggle('is-done', ok);
      button.classList.toggle('is-fail', !ok);
      button.setAttribute('aria-label', message);
      say(message);
      window.clearTimeout(timer);
      timer = window.setTimeout(reset, 1600);
    }

    button.addEventListener('click', function () {
      if (busy) return;
      busy = true;
      window.clearTimeout(timer);
      button.setAttribute('aria-disabled', 'true');
      button.classList.remove('is-done', 'is-fail');
      button.textContent = 'Copying…';
      button.setAttribute('aria-label', 'Copying the AI prompt');
      paintDone(button);
      var note = window.setTimeout(function () { say('Copying the AI prompt'); }, 400);
      buildSkill().then(function (text) {
        if (!text || text.indexOf('---\nname:') !== 0) throw new Error('empty');
        return copyText(text);
      }).then(function () {
        window.clearTimeout(note);
        finish('Copied', 'Copied the AI prompt', true);
      }).catch(function () {
        window.clearTimeout(note);
        finish('Failed', 'Could not copy the AI prompt', false);
      });
    });
  }

  function boot() {
    if (document.getElementById('copy-ai-prompt')) return;
    if (document.querySelector('.site-header')) {
      mount();
      return;
    }
    var obs = new MutationObserver(function () {
      if (!document.querySelector('.site-header')) return;
      obs.disconnect();
      mount();
    });
    obs.observe(document.documentElement, { childList: true, subtree: true });
    window.setTimeout(function () {
      obs.disconnect();
      if (!document.getElementById('copy-ai-prompt')) mount();
    }, 1200);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
