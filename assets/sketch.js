/*
 * Hand-drawn visuals for the Java Microservices guide, rendered with rough.js.
 *  - <svg data-icon="intro">         -> card icon on the index page (100x100)
 *  - <svg data-diagram="resilience"> -> concept diagram on a section page (760x320)
 *  - <div class="card sketchy">      -> card gets a hand-drawn border
 *  - <svg data-scribble>             -> wavy underline in the hero
 */
(function () {
  'use strict';
  if (typeof rough === 'undefined') return;

  var NS = 'http://www.w3.org/2000/svg';
  var C = {
    blue: '#0d6efd', gray: '#6c757d', red: '#dc3545', green: '#198754',
    orange: '#fd7e14', purple: '#6f42c1', ink: '#212529'
  };
  var FONT = "'Caveat', 'Comic Sans MS', cursive";

  function clear(svg) { while (svg.firstChild) svg.removeChild(svg.firstChild); }

  // Small drawing kit bound to one <svg>.
  function kit(svg, seed) {
    var rc = rough.svg(svg, { options: { seed: seed, roughness: 1.3, bowing: 1.1 } });
    function add(n) { svg.appendChild(n); return n; }
    function style(o) {
      // rough.js merges options with Object.assign, so undefined values would
      // clobber its defaults (e.g. roughness -> NaN). Drop them.
      var s = {
        stroke: o.stroke || C.ink,
        strokeWidth: o.sw || 1.6,
        fill: o.fill,
        fillStyle: o.fillStyle || 'hachure',
        fillWeight: o.fillWeight || 1,
        hachureGap: o.gap || 7,
        strokeLineDash: o.dash ? [8, 6] : undefined,
        roughness: o.roughness
      };
      Object.keys(s).forEach(function (key) { if (s[key] === undefined) delete s[key]; });
      return s;
    }
    var k = {
      text: function (x, y, str, o) {
        o = o || {};
        var size = o.size || 22, lines = String(str).split('\n'), lh = size * 1.05;
        var t = document.createElementNS(NS, 'text');
        t.setAttribute('x', x);
        t.setAttribute('y', y - ((lines.length - 1) * lh) / 2);
        t.setAttribute('text-anchor', o.anchor || 'middle');
        t.setAttribute('dominant-baseline', 'central');
        t.setAttribute('font-family', FONT);
        t.setAttribute('font-size', size);
        t.setAttribute('font-weight', o.bold ? 700 : 400);
        t.setAttribute('fill', o.color || C.ink);
        // Paper-coloured halo keeps labels legible over hachure fills.
        t.setAttribute('stroke', '#fffdf7');
        t.setAttribute('stroke-width', 5);
        t.setAttribute('stroke-linejoin', 'round');
        t.setAttribute('paint-order', 'stroke');
        lines.forEach(function (line, i) {
          var s = document.createElementNS(NS, 'tspan');
          s.setAttribute('x', x);
          if (i) s.setAttribute('dy', lh);
          s.textContent = line;
          t.appendChild(s);
        });
        return add(t);
      },
      box: function (x, y, w, h, label, o) {
        o = o || {};
        add(rc.rectangle(x, y, w, h, style(o)));
        if (label) k.text(x + w / 2, y + h / 2, label, o);
      },
      ellipse: function (cx, cy, w, h, label, o) {
        o = o || {};
        add(rc.ellipse(cx, cy, w, h, style(o)));
        if (label) k.text(cx, cy, label, o);
      },
      circle: function (cx, cy, d, o) { add(rc.circle(cx, cy, d, style(o || {}))); },
      line: function (x1, y1, x2, y2, o) { add(rc.line(x1, y1, x2, y2, style(o || {}))); },
      path: function (d, o) { add(rc.path(d, style(o || {}))); },
      polygon: function (pts, o) { add(rc.polygon(pts, style(o || {}))); },
      arrow: function (x1, y1, x2, y2, o) {
        o = o || {};
        var s = style(o);
        add(rc.line(x1, y1, x2, y2, s));
        var a = Math.atan2(y2 - y1, x2 - x1), len = o.head || 13;
        [0.45, -0.45].forEach(function (d) {
          add(rc.line(x2, y2, x2 - len * Math.cos(a + d), y2 - len * Math.sin(a + d), s));
        });
        if (o.label) {
          k.text((x1 + x2) / 2 + (o.lx || 0), (y1 + y2) / 2 + (o.ly || -14), o.label,
            { size: o.size || 19, color: o.labelColor || C.gray });
        }
      }
    };
    return k;
  }

  /* ---------------- Index card icons (viewBox 0 0 100 100) ---------------- */
  var ICONS = {
    intro: function (k) {
      [[25, 25], [75, 25], [25, 75], [75, 75]].forEach(function (p) {
        k.line(50, 50, p[0], p[1], { stroke: C.gray });
        k.circle(p[0], p[1], 18, { stroke: C.gray, fill: C.gray, fillStyle: 'solid' });
      });
      k.circle(50, 50, 24, { stroke: C.blue, fill: C.blue, fillStyle: 'solid' });
    },
    'api-gateway': function (k) {
      k.box(12, 38, 22, 24, '', { stroke: C.gray, sw: 2.5 });
      k.arrow(34, 50, 52, 50, { stroke: C.blue, sw: 3, head: 8 });
      [20, 50, 80].forEach(function (y) { k.arrow(56, 50, 84, y, { stroke: C.blue, sw: 3, head: 8 }); });
    },
    'service-discovery': function (k) {
      k.circle(42, 42, 44, { stroke: C.blue, sw: 4 });
      k.line(58, 58, 82, 82, { stroke: C.blue, sw: 6 });
      k.circle(42, 42, 10, { stroke: C.orange, fill: C.orange, fillStyle: 'solid' });
    },
    'config-management': function (k) {
      for (var i = 0; i < 8; i++) {
        var a = (i * Math.PI) / 4;
        k.line(50 + 26 * Math.cos(a), 50 + 26 * Math.sin(a), 50 + 38 * Math.cos(a), 50 + 38 * Math.sin(a),
          { stroke: C.blue, sw: 6 });
      }
      k.circle(50, 50, 52, { stroke: C.blue, sw: 4, fill: '#cfe2ff', fillStyle: 'solid' });
      k.circle(50, 50, 18, { stroke: C.gray, sw: 3 });
    },
    resilience: function (k) {
      k.polygon([[50, 10], [88, 30], [88, 70], [50, 90], [12, 70], [12, 30]], { stroke: C.blue, sw: 4 });
      k.line(38, 38, 62, 62, { stroke: C.red, sw: 5 });
      k.line(62, 38, 38, 62, { stroke: C.red, sw: 5 });
    },
    communication: function (k) {
      k.box(8, 30, 28, 40, '', { stroke: C.blue, sw: 3, fill: C.blue, gap: 5 });
      k.box(64, 30, 28, 40, '', { stroke: C.blue, sw: 3, fill: C.blue, gap: 5 });
      k.arrow(38, 42, 62, 42, { stroke: C.gray, sw: 3, head: 7 });
      k.arrow(62, 58, 38, 58, { stroke: C.gray, sw: 3, head: 7 });
    },
    'distributed-tracing': function (k) {
      k.box(10, 16, 80, 12, '', { stroke: C.blue, fill: C.blue, gap: 4, sw: 2 });
      k.box(20, 36, 50, 12, '', { stroke: C.gray, fill: C.gray, gap: 4, sw: 2 });
      k.box(28, 56, 22, 12, '', { stroke: C.orange, fill: C.orange, gap: 4, sw: 2 });
      k.box(52, 76, 30, 12, '', { stroke: C.green, fill: C.green, gap: 4, sw: 2 });
    },
    security: function (k) {
      k.path('M 34 44 V 30 A 16 16 0 0 1 66 30 V 44', { stroke: C.gray, sw: 5 });
      k.box(24, 44, 52, 42, '', { stroke: C.blue, sw: 4, fill: C.blue, gap: 6 });
      k.circle(50, 62, 10, { stroke: C.ink, fill: '#fff', fillStyle: 'solid' });
    },
    containerization: function (k) {
      k.box(10, 10, 80, 80, '', { stroke: C.blue, sw: 4 });
      [[22, 22], [56, 22], [22, 56], [56, 56]].forEach(function (p) {
        k.box(p[0], p[1], 22, 22, '', { stroke: C.gray, fill: C.gray, fillStyle: 'cross-hatch', gap: 4 });
      });
    },
    testing: function (k) {
      k.path('M 18 52 L 40 74 L 84 26', { stroke: C.green, sw: 7 });
    }
  };

  /* ---------------- Section diagrams (viewBox 0 0 760 320) ---------------- */
  var DIAGRAMS = {
    intro: function (k) {
      k.box(40, 30, 250, 260, '', { sw: 2 });
      k.text(165, 52, 'Monolith', { bold: true, size: 26 });
      ['UI', 'Catalog', 'Cart', 'Orders', 'Payments'].forEach(function (s, i) {
        k.box(60, 78 + i * 40, 210, 32, s, { stroke: C.gray, fill: C.gray, gap: 9, size: 20 });
      });
      k.arrow(310, 160, 410, 160, { sw: 2.5, label: 'split by\nbusiness capability', ly: -32 });
      k.text(585, 30, 'Microservices', { bold: true, size: 26 });
      var svc = [['Catalog', 430, 60], ['Cart', 535, 60], ['Orders', 640, 60], ['Payments', 480, 200], ['Users', 600, 200]];
      svc.forEach(function (s) {
        k.box(s[1], s[2], 95, 55, s[0], { stroke: C.blue, fill: C.blue, gap: 10, size: 20 });
        k.ellipse(s[1] + 47, s[2] + 80, 44, 16, '', { stroke: C.gray });
      });
      k.line(525, 88, 535, 88, { stroke: C.gray, dash: true });
      k.line(527, 228, 600, 228, { stroke: C.gray, dash: true });
      k.text(585, 305, 'each owns its own data', { size: 18, color: C.gray });
    },
    'api-gateway': function (k) {
      var ys = [40, 135, 230];
      ['Web', 'Mobile', 'Partner'].forEach(function (s, i) {
        k.box(30, ys[i], 110, 50, s, { stroke: C.gray });
        k.arrow(140, ys[i] + 25, 290, 130 + i * 30, { stroke: C.gray });
      });
      k.box(290, 85, 170, 150, 'API Gateway\n\nauth · routing\nrate limiting', { stroke: C.blue, fill: C.blue, gap: 12, sw: 2.2 });
      ['Products', 'Orders', 'Users'].forEach(function (s, i) {
        k.box(600, ys[i], 130, 50, s, { stroke: C.green, fill: C.green, gap: 10 });
        k.arrow(460, 130 + i * 30, 600, ys[i] + 25, { stroke: C.blue });
      });
      k.text(215, 305, 'one public entry point', { size: 18, color: C.gray });
    },
    'service-discovery': function (k) {
      k.box(300, 25, 170, 75, 'Service Registry\n(Eureka)', { stroke: C.orange, fill: C.orange, gap: 9, sw: 2.2 });
      k.box(570, 170, 150, 48, 'orders #1', { stroke: C.green, fill: C.green, gap: 10 });
      k.box(570, 245, 150, 48, 'orders #2', { stroke: C.green, fill: C.green, gap: 10 });
      k.arrow(600, 170, 455, 100, { stroke: C.gray, dash: true, label: 'register +\nheartbeat', lx: 60, ly: -10 });
      k.arrow(590, 245, 470, 92, { stroke: C.gray, dash: true });
      k.box(50, 200, 160, 60, 'cart-service', { stroke: C.blue, fill: C.blue, gap: 10 });
      k.arrow(170, 200, 300, 85, { stroke: C.blue, label: '1. where is orders?', lx: -70, ly: -6 });
      k.arrow(210, 245, 570, 268, { stroke: C.blue, sw: 2, label: '2. call (client-side load balancing)', ly: 18 });
    },
    'config-management': function (k) {
      k.box(30, 115, 150, 85, 'Git repo\napplication.yml', { stroke: C.gray, fill: C.gray, gap: 9 });
      k.arrow(180, 157, 290, 157, { label: 'pull' });
      k.box(290, 105, 170, 105, 'Config\nServer', { stroke: C.green, fill: C.green, gap: 10, sw: 2.2, size: 24 });
      var ys = [40, 135, 230];
      ['orders', 'cart', 'payments'].forEach(function (s, i) {
        k.box(600, ys[i], 130, 50, s, { stroke: C.blue, fill: C.blue, gap: 10 });
        k.arrow(460, 135 + i * 22, 600, ys[i] + 25, { stroke: C.blue });
      });
      k.text(530, 305, 'fetched at startup · refreshed at runtime', { size: 18, color: C.gray });
    },
    resilience: function (k) {
      k.ellipse(130, 200, 180, 90, 'CLOSED\ncalls pass', { stroke: C.green, fill: C.green, gap: 9, sw: 2.2 });
      k.ellipse(380, 70, 180, 90, 'OPEN\nfail fast', { stroke: C.red, fill: C.red, gap: 9, sw: 2.2 });
      k.ellipse(630, 200, 190, 90, 'HALF-OPEN\ntrial calls', { stroke: C.orange, fill: C.orange, gap: 9, sw: 2.2 });
      k.arrow(175, 155, 300, 95, { label: 'failure rate > 50%', lx: -50, ly: -10 });
      k.arrow(460, 95, 590, 155, { label: 'after 10s', lx: 40, ly: -12 });
      k.arrow(565, 165, 455, 110, { stroke: C.red, label: 'still failing', lx: -5, ly: 22, labelColor: C.red });
      k.arrow(535, 225, 225, 225, { stroke: C.green, label: 'trial calls succeed', ly: 18, labelColor: C.green });
      k.text(380, 140, '→ return fallback', { size: 19, color: C.red });
    },
    communication: function (k) {
      k.text(195, 30, 'Synchronous (REST / gRPC)', { bold: true, size: 24 });
      k.box(30, 100, 120, 64, 'Order svc', { stroke: C.blue, fill: C.blue, gap: 10 });
      k.box(240, 100, 120, 64, 'Payment svc', { stroke: C.blue, fill: C.blue, gap: 10 });
      k.arrow(150, 118, 240, 118, { label: 'request' });
      k.arrow(240, 148, 150, 148, { label: 'response', ly: 18 });
      k.text(195, 225, 'caller blocks until\nthe callee answers', { size: 19, color: C.gray });
      k.line(390, 20, 390, 300, { stroke: C.gray, dash: true });
      k.text(580, 30, 'Asynchronous (events)', { bold: true, size: 24 });
      k.box(410, 125, 105, 64, 'Order svc', { stroke: C.blue, fill: C.blue, gap: 10 });
      k.box(555, 120, 90, 74, 'Kafka\ntopic', { stroke: C.orange, fill: C.orange, gap: 8, sw: 2.2 });
      k.arrow(515, 157, 555, 157, { label: 'OrderPlaced', lx: -30, ly: -52 });
      k.box(670, 60, 80, 50, 'Email', { stroke: C.green, fill: C.green, gap: 10 });
      k.box(670, 205, 80, 50, 'Stock', { stroke: C.green, fill: C.green, gap: 10 });
      k.arrow(645, 140, 670, 95, { stroke: C.gray });
      k.arrow(645, 175, 670, 220, { stroke: C.gray });
      k.text(580, 290, 'fire and forget · loose coupling', { size: 19, color: C.gray });
    },
    'distributed-tracing': function (k) {
      k.text(20, 22, 'trace-id 4bf92f35…', { anchor: 'start', size: 20, color: C.gray });
      var rows = [
        ['gateway', 160, 720, C.blue],
        ['order-svc', 190, 680, C.gray],
        ['inventory-svc', 220, 380, C.green],
        ['payment-svc', 400, 650, C.orange],
        ['postgres', 430, 620, C.red]
      ];
      rows.forEach(function (r, i) {
        var y = 45 + i * 48;
        k.text(20, y + 16, r[0], { anchor: 'start', size: 21 });
        k.box(r[1], y, r[2] - r[1], 32, '', { stroke: r[3], fill: r[3], gap: 6 });
      });
      k.text(525, 238, 'slow query!', { size: 19, color: C.red, bold: true });
      k.arrow(160, 300, 740, 300, { stroke: C.gray, label: 'time →', ly: -12, lx: 250 });
    },
    security: function (k) {
      k.box(30, 125, 120, 64, 'User / App', { stroke: C.gray });
      k.box(260, 20, 180, 72, 'Auth Server\n(Keycloak)', { stroke: C.purple, fill: C.purple, gap: 9, sw: 2.2 });
      k.box(260, 215, 170, 64, 'API Gateway', { stroke: C.blue, fill: C.blue, gap: 10 });
      k.box(570, 215, 160, 64, 'Orders svc\n(resource server)', { stroke: C.green, fill: C.green, gap: 10, size: 20 });
      k.arrow(130, 125, 260, 50, { label: '1. log in', lx: -30, ly: -6 });
      k.arrow(260, 75, 150, 140, { stroke: C.purple, label: '2. JWT', lx: 25, ly: 14, labelColor: C.purple });
      k.arrow(140, 189, 260, 240, { label: '3. Bearer token', lx: -40, ly: 16 });
      k.arrow(430, 247, 570, 247, { label: '4. forward' });
      k.arrow(640, 215, 440, 70, { stroke: C.gray, dash: true, label: 'verify signature\n(JWKS keys)', lx: 70, ly: -10 });
    },
    containerization: function (k) {
      k.box(15, 15, 730, 290, '', { stroke: C.blue, dash: true, sw: 2 });
      k.text(30, 36, 'Kubernetes cluster', { anchor: 'start', bold: true, size: 24, color: C.blue });
      [[40, 'Node 1'], [395, 'Node 2']].forEach(function (n) {
        k.box(n[0], 60, 325, 225, '', { stroke: C.gray, sw: 1.8 });
        k.text(n[0] + 15, 80, n[1], { anchor: 'start', size: 21, color: C.gray });
      });
      var pods = [
        [60, 100, 'orders'], [205, 100, 'cart'], [60, 190, 'orders'],
        [415, 100, 'payments'], [560, 100, 'orders'], [415, 190, 'kafka']
      ];
      pods.forEach(function (p) {
        k.box(p[0], p[1], 130, 75, '', { stroke: C.ink });
        k.text(p[0] + 65, p[1] + 18, p[2] + ' pod', { size: 19 });
        k.box(p[0] + 22, p[1] + 34, 86, 30, 'container', { stroke: C.orange, fill: C.orange, gap: 6, size: 17 });
      });
      k.text(625, 228, 'scheduled,\nscaled, healed', { size: 19, color: C.gray });
    },
    testing: function (k) {
      var top = 20, base = 300, cx = 330, half = 300;
      function hw(y) { return ((y - top) / (base - top)) * half; }
      var cuts = [top, 90, 160, 230, base];
      var bands = [['E2E', C.red], ['Contract', C.orange], ['Integration', C.blue], ['Unit', C.green]];
      bands.forEach(function (b, i) {
        var y1 = cuts[i], y2 = cuts[i + 1];
        k.polygon([[cx - hw(y1), y1], [cx + hw(y1), y1], [cx + hw(y2), y2], [cx - hw(y2), y2]],
          { stroke: b[1], fill: b[1], gap: 8 + i * 1.5, sw: 2 });
        k.text(cx, (y1 + y2) / 2 + (i === 0 ? 14 : 0), b[0], { bold: true, size: i === 0 ? 20 : 24 });
      });
      k.arrow(700, 280, 700, 40, { stroke: C.gray, sw: 2 });
      k.text(700, 22, 'slower · costlier', { size: 19, color: C.gray });
      k.text(700, 305, 'fast · many', { size: 19, color: C.gray });
    }
  };

  function draw(svg, fn, seed) {
    clear(svg);
    fn(kit(svg, seed));
  }

  // Hand-drawn border that tracks the card's size.
  function sketchBorder(card, seed) {
    var svg = document.createElementNS(NS, 'svg');
    svg.setAttribute('class', 'sketch-border');
    svg.setAttribute('aria-hidden', 'true');
    card.insertBefore(svg, card.firstChild);
    function render() {
      var w = card.clientWidth, h = card.clientHeight;
      svg.setAttribute('viewBox', '0 0 ' + w + ' ' + h);
      clear(svg);
      var rc = rough.svg(svg, { options: { seed: seed, roughness: 1.1, bowing: 0.6 } });
      svg.appendChild(rc.rectangle(4, 4, w - 8, h - 8, { stroke: '#495057', strokeWidth: 1.5 }));
    }
    render();
    if (window.ResizeObserver) new ResizeObserver(render).observe(card);
  }

  function init() {
    document.querySelectorAll('svg[data-icon]').forEach(function (svg, i) {
      var fn = ICONS[svg.getAttribute('data-icon')];
      if (!fn) return;
      draw(svg, fn, 11 + i);
      // Re-sketch on hover for a little life.
      var card = svg.closest('.card');
      if (card) card.addEventListener('mouseenter', function () {
        draw(svg, fn, Math.floor(Math.random() * 1e6) + 1);
      });
    });
    document.querySelectorAll('svg[data-diagram]').forEach(function (svg) {
      var fn = DIAGRAMS[svg.getAttribute('data-diagram')];
      if (fn) draw(svg, fn, 7);
    });
    document.querySelectorAll('.card.sketchy').forEach(function (card, i) { sketchBorder(card, 101 + i); });
    document.querySelectorAll('svg[data-scribble]').forEach(function (svg) {
      draw(svg, function (k) {
        k.path('M 5 12 C 80 2, 160 20, 240 9 S 360 4, 395 12', { stroke: '#ffc107', sw: 3.5 });
      }, 3);
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
