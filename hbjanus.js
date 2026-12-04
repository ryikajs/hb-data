document.addEventListener('click', function (e) { 
 // script per schermate dinamiche con navbar 
 var icona = e.target.closest('#navbar [data-target]'); 
 if (icona) { 
 var app = icona.closest('#janusapp'); 
 if (!app) return; 
 
 app.querySelectorAll('.jaview').forEach(function (s) { s.classList.remove('jaactive'); }); 
 app.querySelectorAll('#navbar [data-target]').forEach(function (a) { a.classList.remove('jaactive'); }); 
 
 app.querySelector('#' + icona.getAttribute('data-target')).classList.add('jaactive'); 
 icona.classList.add('jaactive'); 
 
 // script per griglia / dettaglio nel feed 
 var f = app.querySelector('.jafeed'); 
 if (f) { 
 f.classList.remove('japicdetail'); 
 f.querySelectorAll('.japicopen').forEach(function (p) { p.classList.remove('japicopen'); }); 
 } 
 return; 
 } 
 
 var jafeed = e.target.closest('.jafeed'); 
 if (!jafeed) return; 
 
 if (e.target.closest('.jaback')) { 
 jafeed.classList.remove('japicdetail'); 
 var aperta = jafeed.querySelector('.japic.japicopen'); 
 if (aperta) aperta.classList.remove('japicopen'); 
 return; 
 } 
 
 var japic = e.target.closest('.japic'); 
 if (japic && !jafeed.classList.contains('japicdetail')) { 
 japic.classList.add('japicopen'); 
 jafeed.classList.add('japicdetail'); 
 jafeed.scrollTop = 0; 
 } 
}); 
