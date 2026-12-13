/* Phizixness article interactives — pure client-side, GitHub Pages friendly. */
(function () {
  function out(root, name) { return root.querySelector('[data-out="' + name + '"]'); }

  /* --- Photon wavelength slider --- */
  document.querySelectorAll('[data-widget="photon"]').forEach(function (root) {
    var slider = root.querySelector('[data-slider]'), swatch = root.querySelector('[data-swatch]');
    function colour(nm) {
      var stops = [[380,[139,0,255]],[440,[75,0,200]],[490,[0,140,255]],[510,[0,200,120]],[550,[80,220,0]],[580,[255,220,0]],[610,[255,140,0]],[650,[255,40,0]],[750,[160,0,0]]];
      for (var i = 1; i < stops.length; i++) if (nm <= stops[i][0]) {
        var a = stops[i-1], b = stops[i], t = (nm - a[0]) / (b[0] - a[0]);
        return 'rgb(' + a[1].map(function (v, j) { return Math.round(v + (b[1][j] - v) * t); }).join(',') + ')';
      }
      return 'rgb(160,0,0)';
    }
    function name(nm) {
      return nm < 450 ? 'Violet' : nm < 495 ? 'Blue' : nm < 570 ? 'Green' : nm < 590 ? 'Yellow' : nm < 620 ? 'Orange' : 'Red';
    }
    function update() {
      var nm = +slider.value, c = 299792458, h = 6.62607015e-34, eV = 1.602176634e-19;
      var freq = c / (nm * 1e-9), energy = h * freq / eV;
      swatch.style.background = 'radial-gradient(circle at 35% 35%, #fff8, transparent 45%), ' + colour(nm);
      swatch.style.boxShadow = '0 0 60px ' + colour(nm);
      out(root, 'nm').textContent = nm + ' nm';
      out(root, 'freq').textContent = (freq / 1e14).toFixed(2) + ' × 10¹⁴ Hz';
      out(root, 'ev').textContent = energy.toFixed(2) + ' eV';
      out(root, 'name').textContent = name(nm);
    }
    slider.addEventListener('input', update); update();
  });

  /* --- Bernoulli airspeed slider --- */
  document.querySelectorAll('[data-widget="bernoulli"]').forEach(function (root) {
    var slider = root.querySelector('[data-slider]'), bar = root.querySelector('[data-bar]');
    function update() {
      var v = +slider.value, rho = 1.225, vTop = v * 1.2;
      var dp = 0.5 * rho * (vTop * vTop - v * v); /* Pa */
      var liftN = dp * 100; /* 100 m^2 wing */
      out(root, 'speed').textContent = v + ' m/s (' + Math.round(v * 3.6) + ' km/h)';
      out(root, 'dp').textContent = Math.round(dp).toLocaleString() + ' Pa';
      out(root, 'lift').textContent = liftN >= 1000
        ? (liftN / 1000).toFixed(1) + ' kN ≈ ' + (liftN / 9806.65).toFixed(1) + ' tonnes'
        : Math.round(liftN) + ' N';
      bar.style.height = Math.min(100, dp / 22) + '%';
    }
    slider.addEventListener('input', update); update();
  });

  /* --- Higgs coupling slider --- */
  document.querySelectorAll('[data-widget="higgs"]').forEach(function (root) {
    var slider = root.querySelector('[data-slider]'), orb = root.querySelector('[data-orb]');
    var particles = [[0,'photon / gluon (massless)'],[0.000003,'electron neutrino-ish'],[0.0003,'electron (0.511 MeV)'],[0.06,'muon (106 MeV)'],[0.7,'proton-scale (938 MeV)'],[1.3,'tau (1.78 GeV)'],[4.2,'bottom quark (4.2 GeV)'],[80,'W boson (80 GeV)'],[125,'Higgs boson itself (125 GeV)'],[173,'top quark (173 GeV)']];
    function update() {
      var t = +slider.value / 100;
      var massGeV = t === 0 ? 0 : 173 * Math.pow(t, 3); /* illustrative scaling to top quark */
      out(root, 'coupling').textContent = t.toFixed(2) + ' (relative)';
      out(root, 'mass').textContent = massGeV === 0 ? '0 — massless, light-speed'
        : massGeV < 0.001 ? (massGeV * 1e6).toFixed(0) + ' keV/c²'
        : massGeV < 1 ? (massGeV * 1000).toFixed(0) + ' MeV/c²'
        : massGeV.toFixed(1) + ' GeV/c²';
      var near = particles[0];
      particles.forEach(function (p) { if (Math.abs(Math.log10(p[0] + 1e-9) - Math.log10(massGeV + 1e-9)) < Math.abs(Math.log10(near[0] + 1e-9) - Math.log10(massGeV + 1e-9))) near = p; });
      out(root, 'near').textContent = massGeV === 0 ? particles[0][1] : near[1];
      var size = 34 + t * 96;
      orb.style.width = orb.style.height = size + 'px';
    }
    slider.addEventListener('input', update); update();
  });

  /* --- Cosmology time slider (log-ish feel via piecewise eras) --- */
  document.querySelectorAll('[data-widget="cosmos"]').forEach(function (root) {
    var slider = root.querySelector('[data-slider]'), sky = root.querySelector('[data-sky]');
    var eras = [
      [0.001,'The Big Bang','Hot, dense, opaque — no atoms yet'],
      [0.01,'First light','Universe turns transparent; cosmic microwave background is released'],
      [0.05,'Dark ages','No stars yet — just cooling gas and dark matter scaffolding'],
      [0.15,'First stars','Gravity lights the first suns, a few hundred million years in'],
      [0.45,'Galaxies grow','Stars forge carbon, oxygen and iron; galaxies assemble'],
      [0.667,'Sun & Earth form','4.6 billion years ago, from recycled star-stuff'],
      [0.72,'Life on Earth','First simple life appears in Earth’s oceans'],
      [0.995,'Humans','Our species arrives in the last blink of cosmic time'],
      [1.01,'Today','13.8 billion years in — you, reading this']
    ];
    function update() {
      var t = +slider.value / 1000, age = 13.8 * t;
      out(root, 'age').textContent = age < 0.001 ? 'the first moments'
        : age < 1 ? Math.round(age * 1000) + ' million years'
        : age.toFixed(2) + ' billion years';
      var era = eras[eras.length - 1];
      for (var i = 0; i < eras.length; i++) if (t <= eras[i][0]) { era = eras[i]; break; }
      out(root, 'era').textContent = era[1];
      out(root, 'what').textContent = era[2];
      var stars = Math.round(t * 60), dots = [];
      for (var j = 0; j < stars; j++) {
        var x = (j * 37.7) % 100, y = (j * 53.3) % 100;
        dots.push('radial-gradient(circle at ' + x + '% ' + y + '%, #fff 0 1.5px, transparent 2.5px)');
      }
      sky.style.background = (dots.length ? dots.join(',') + ',' : '') +
        'radial-gradient(300px 160px at 80% 0%, rgba(255,46,136,' + (0.35 - t * 0.2) + '), transparent 60%), #0b0710';
    }
    slider.addEventListener('input', update); update();
  });

  /* --- Quizzes --- */
  document.querySelectorAll('[data-quiz]').forEach(function (quiz) {
    var questions = quiz.querySelectorAll('[data-q]'), answered = 0, score = 0;
    questions.forEach(function (q) {
      q.querySelectorAll('.quiz-opt').forEach(function (btn) {
        btn.addEventListener('click', function () {
          if (q.classList.contains('done')) return;
          q.classList.add('done'); answered++;
          var right = btn.getAttribute('data-correct') === '1';
          if (right) score++;
          q.querySelectorAll('.quiz-opt').forEach(function (b) {
            b.disabled = true;
            if (b.getAttribute('data-correct') === '1') b.classList.add('correct');
            else if (b === btn) b.classList.add('wrong');
          });
          q.querySelector('.quiz-why').hidden = false;
          if (answered === questions.length) {
            var el = quiz.querySelector('[data-score]');
            el.hidden = false;
            el.textContent = 'You scored ' + score + ' / ' + questions.length +
              (score === questions.length ? ' — full marks, no exam needed. 🎀'
               : score >= 2 ? ' — nearly there. The explanations above are the real prize.'
               : ' — good, now you know exactly what to re-read. That is learning.');
          }
        });
      });
    });
  });
})();
