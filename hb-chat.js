(function () { 
 
 function idAutore(el) { 
 var post = el.closest('li.post'); 
 if (!post) return null; 
 var m = post.className.match(/box_m(\d+)/); 
 if (m) return m[1]; 
 var a = post.querySelector('.nick a[href*="MID="]'); 
 if (a) { 
 var m2 = a.getAttribute('href').match(/MID=(\d+)/); 
 if (m2) return m2[1]; 
 } 
 return null; 
 } 
 
 function applica() { 
 // bolle e nomi 
 document.querySelectorAll('.hbchat .hbmsg').forEach(function (hbmsg) { 
 var autore = idAutore(hbmsg); 
 if (autore === null) return; 
 var classe = 'hbreceiver'; 
 if (String(hbmsg.getAttribute('data-id')).trim() === autore) classe = 'hbsender'; 
 hbmsg.classList.add(classe); 
 var emIn = hbmsg.querySelector('em'); 
 if (emIn) emIn.classList.add(classe); 
 var prev = hbmsg.previousElementSibling; 
 if (prev) { 
 if (prev.tagName === 'EM') prev.classList.add(classe); 
 } 
 }); 
 
 // header 
 document.querySelectorAll('.hbchatinfos').forEach(function (info) { 
 var utenti = info.querySelectorAll('.hbusers'); 
 if (utenti.length === 0) return; 
 var autore = idAutore(info); 
 console.log('header | autore:', autore, '| partecipanti:', utenti.length); 
 if (autore === null) return; 
 
 var daNascondere = []; 
 utenti.forEach(function (u) { 
 var id = String(u.getAttribute('data-id')).trim(); 
 console.log(' partecipante:', id, id === autore ? '(= autore)' : ''); 
 if (id === autore) daNascondere.push(u); 
 }); 
 if (daNascondere.length === utenti.length) return; 
 daNascondere.forEach(function (u) { u.classList.add('hbhidden'); }); 
 }); 
 } 
 
 document.addEventListener('DOMContentLoaded', applica); 
 window.addEventListener('load', function () { setTimeout(applica, 500); }); 
 
})(); 
