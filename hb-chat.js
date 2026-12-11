document.addEventListener('DOMContentLoaded', function () { 
 var AUTORE = '.nick a[href*="act=Profile"][href*="MID="]'; 
 
 // risale dalla chat finché trova un antenato con il link dell'autore 
 function idAutore(gen) { 
 var el = gen.parentElement; 
 while (el) { 
 if (el === document.body) break; 
 var trovato = null; 
 el.querySelectorAll(AUTORE).forEach(function (a) { 
 if (trovato !== null) return; 
 if (gen.contains(a)) return; 
 var m = a.getAttribute('href').match(/MID=(\d+)/); 
 if (m) trovato = m[1]; 
 }); 
 if (trovato !== null) return trovato; 
 el = el.parentElement; 
 } 
 return null; 
 } 
 
 document.querySelectorAll('.hlinkgen').forEach(function (gen) { 
 var autore = idAutore(gen); 
 if (autore === null) return; // autore sconosciuto: stile neutro 
 
 gen.querySelectorAll('.hbchat .hbmsg').forEach(function (hbmsg) { 
 var classe = 'hbreceiver'; 
 if (hbmsg.getAttribute('data-id') === autore) classe = 'hbsender'; 
 hbmsg.classList.add(classe); 
 
 // em dentro il messaggio 
 var emIn = hbmsg.querySelector('em'); 
 if (emIn) emIn.classList.add(classe); 
 
 // em davanti al messaggio 
 var prev = hbmsg.previousElementSibling; 
 if (prev) { 
 if (prev.tagName === 'EM') prev.classList.add(classe); 
 } 
 }); 
 
 // header: nascondi l'autore del post 
 gen.querySelectorAll('.hbchatinfos .hbusers').forEach(function (u) { 
 if (u.getAttribute('data-id') === autore) u.style.display = 'none'; 
 }); 
 }); 
}); 
