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
