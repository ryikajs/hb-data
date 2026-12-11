var author = '.nick a[href*="act=Profile"][href*="MID="]'; 

 function getAuthorId(gen) { 
 var el = gen.parentElement; 
 while (el) { 
 if (el === document.body) break; 
 var hasAuthor = null; 
 el.querySelectorAll(author).forEach(function (a) { 
 if (hasAuthor !== null) return; 
 if (gen.contains(a)) return; 
 var m = a.getAttribute('href').match(/MID=(\d+)/); 
 if (m) hasAuthor = m[1]; 
 }); 
 if (hasAuthor !== null) return hasAuthor; 
 el = el.parentElement; 
 } 
 return null; 
 } 
 
 document.querySelectorAll('.hlinkgen').forEach(function (gen) { 
 var author = getAuthorId(gen); 
 if (author === null) return; // autore sconosciuto: stile neutro 
 
 gen.querySelectorAll('.hbchat .hbmsg').forEach(function (hbmsg) { 
 var msgClass = 'hbreceiver'; 
 if (hbmsg.getAttribute('data-id') === author) msgClass = 'hbsender'; 
 hbmsg.classList.add(msgClass); 
 
 var emIn = hbmsg.querySelector('em'); 
 if (emIn) emIn.classList.add(msgClass); 
 
 var prev = hbmsg.previousElementSibling; 
 if (prev) { 
 if (prev.tagName === 'EM') prev.classList.add(msgClass); 
 } 
 }); 
  
 gen.querySelectorAll('.hbchatinfos .hbusers').forEach(function (u) { 
 if (u.getAttribute('data-id') === author) u.style.display = 'none'; 
 }); 
 }); 
}); 
