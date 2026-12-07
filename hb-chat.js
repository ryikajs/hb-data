document.addEventListener('DOMContentLoaded', function () {

  function idAutore(gen) {
    var post = gen.closest('li.post');
    if (!post) return null;

    // 1) dalla classe box_m1397194
    var m = post.className.match(/box_m(\d+)/);
    if (m) return m[1];

    // 2) ripiego: link nel .nick del post
    var a = post.querySelector('.nick a[href*="MID="]');
    if (a) {
      var m2 = a.getAttribute('href').match(/MID=(\d+)/);
      if (m2) return m2[1];
    }
    return null;
  }

  document.querySelectorAll('.hlinkgen').forEach(function (gen) {
    var autore = idAutore(gen);
    if (autore === null) return;

    gen.querySelectorAll('.hbchat .hbmsg').forEach(function (hbmsg) {
      var classe = (hbmsg.getAttribute('data-id') === autore) ? 'hbsender' : 'hbreceiver';
      hbmsg.classList.add(classe);

      var emIn = hbmsg.querySelector('em');
      if (emIn) emIn.classList.add(classe);

      var prev = hbmsg.previousElementSibling;
      if
