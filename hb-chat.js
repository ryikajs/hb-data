document.addEventListener('DOMContentLoaded', function() {
  var user = '.nick a[href*="act=Profile"][href*="MID="]';
  
  function isUser(gen) {
    var el = gen.parentElement;
    while (el) {
      if (el === document.body) break;
      var hasUser = null;
      el.querySelectorAll(user).forEach(function(a) {
        if (hasUser !== null) return;
        if (gen.contains(a)) return;
        var m = a.getAttribute('href').match(/MID=(\d+)/);
        if (m) hasUser = m[1];
      });
      if (hasUser !== null) return hasUser;
      el = el.parentElement;
    }
    return null;
  }

  document.querySelectorAll('.hlinkgen').forEach(function(gen) {
    var user = idUser(gen);
    if (user === null) return; 

    gen.querySelectorAll('.hbchat .hbmsg').forEach(function(hbmsg) {
      var status = 'hbreceiver';
      if (hbmsg.getAttribute('data-id') === user) status = 'hbsender';
      hbmsg.classList.add(status);

      var emIn = hbmsg.querySelector('em');
      if (emIn) emIn.classList.add(status);

      var prev = hbmsg.previousElementSibling;
      if (prev) {
        if (prev.tagName === 'EM') prev.classList.add(status);
      }
    });

    gen.querySelectorAll('.hbchatinfos .hbusers').forEach(function(u) {
      if (u.getAttribute('data-id') === user) u.style.display = 'none';
    });
  });
});
