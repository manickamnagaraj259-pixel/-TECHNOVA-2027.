// Run after the page is ready
$(function () {
  // 1. Mobile menu
  $('#menuBtn').on('click', function () { $('#menu').toggleClass('open'); });

  // 2. Smooth scrolling for every link that starts with #
  $('a[href^="#"]').on('click', function (e) {
    e.preventDefault();
    const top = $($(this).attr('href')).offset().top - 55;
    $('html, body').animate({ scrollTop: top }, 700);
    $('#menu').removeClass('open');
  });

  // 3. Show or hide event descriptions
  $('.event').on('click', function () {
    $(this).next('.desc').stop(true, true).slideToggle(300);
  });

  // 4. Countdown to the symposium (15 January 2027, India time)
  const target = new Date('2027-01-15T00:00:00+05:30').getTime();
  function tick() {
    const left = Math.max(0, Math.floor((target - Date.now()) / 1000));
    $('#d').text(Math.floor(left / 86400));
    $('#h').text(Math.floor(left / 3600) % 24);
    $('#m').text(Math.floor(left / 60) % 60);
    $('#s').text(left % 60);
  }
  tick();
  setInterval(tick, 1000);

  // 5. Validation rules: each returns an error message, or '' if valid
  const rules = {
    name:  v => v ? '' : 'Enter the student name.',
    regno: v => v ? '' : 'Enter the register number.',
    email: v => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v) ? '' : 'Enter a valid email, such as name@example.com.',
    dept:  v => v ? '' : 'Select a department.',
    event: v => v ? '' : 'Select an event.'
  };

  function check(id) {
    const field = $('#' + id);
    const message = rules[id](field.val().trim());
    field.toggleClass('invalid', message !== '').next('small').text(message);
    return message === '';
  }

  // Hide the old success message and clear a field's error while editing
  $('#regForm').on('input change', 'input, select', function () {
    $('#success').fadeOut(300);
    $(this).removeClass('invalid').next('small').text('');
  });

  // 6. Submit without reloading the page
  $('#regForm').on('submit', function (e) {
    e.preventDefault();
    let valid = true;
    Object.keys(rules).forEach(id => { if (!check(id)) valid = false; });
    const box = $('#success').stop(true, true).hide();
    if (!valid) return;
    // .text() keeps typed input from being treated as HTML
    box.text('Registration successful! ' + $('#name').val().trim() +
             ', you are registered for ' + $('#event').val() + '.').fadeIn(600);
  });

  // 7. Reset: clear errors and hide the success message
  $('#regForm').on('reset', function () {
    $('small').text('');
    $('.invalid').removeClass('invalid');
    $('#success').stop(true, true).fadeOut(300);
  });
});

// 3D background: hexagon rings that fly towards the viewer
$(function () {
  const canvas = $('<canvas id="tunnel" aria-hidden="true"></canvas>').prependTo('body')[0];
  const ctx = canvas.getContext('2d');
  const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const colours = ['#a855f7', '#ffd23f', '#22d3ee'];

  function resize() { canvas.width = innerWidth; canvas.height = innerHeight; }
  $(window).on('resize', function () { resize(); if (still) draw(0); });
  resize();

  function draw(time) {
    const w = canvas.width, h = canvas.height;
    ctx.clearRect(0, 0, w, h);
    for (let i = 0; i < 18; i++) {
      // depth runs from 1 (far) to 0 (near)
      const depth = 1 - ((i / 18 + time / 9000) % 1);
      const radius = Math.max(w, h) * 0.07 / (depth + 0.05);
      const turn = time / 4000 + depth * 2;
      ctx.beginPath();
      for (let k = 0; k < 6; k++) {
        const a = turn + k * Math.PI / 3;
        ctx.lineTo(w / 2 + radius * Math.cos(a), h / 2 + radius * Math.sin(a));
      }
      ctx.closePath();
      ctx.strokeStyle = colours[i % 3];
      ctx.globalAlpha = 0.55 * (1 - depth);
      ctx.lineWidth = 1 + 5 * (1 - depth);
      ctx.stroke();
    }
    if (!still) requestAnimationFrame(draw);
  }
  draw(0);
});
