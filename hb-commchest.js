(function () {
  var cards = window.hb_commchest_cards;
  if (!cards || !cards.length) return;

  function getElementTag(tag, text) {
    var el = document.createElement(tag);
    if (text !== undefined) el.textContent = text;
    return el;
  }

  function createCard(c) {
    var card = getElementTag("div");
    card.className = "hbcommchest";
    var h3 = getElementTag("h3", c.title);
    var p = getElementTag("p", c.text + " ");
    p.appendChild(getElementTag("small", c.info));
    card.appendChild(h3);
    card.appendChild(document.createTextNode(" "));
    card.appendChild(p);
    return card.outerHTML;
  }

  function submitCard(form) {
    var els = form.querySelectorAll("input, button");
    var isSubmit = null;
    for (var i = 0; i < els.length; i++) {
      var b = els[i];
      if (b.type !== "submit") continue;
      var etichetta = (b.value || b.textContent || "") + " " + (b.name || "");
      if (/anteprima|preview/i.test(etichetta)) continue;
      if (b.name === "submit" || /invia|rispondi|send|post/i.test(etichetta)) return b;
      if (!isSubmit) isSubmit = b;
    }
    return isSubmit;
  }

  var postingResult = false;

  document.addEventListener("click", function (e) {
    var el = e.target.closest ? e.target.closest(".hb-commchest") : null;
    if (!el) return;
    e.preventDefault();
    if (postingResult) return;

    var textarea = document.querySelector('textarea[name="Post"]') || document.getElementById("Post");
    if (!textarea || !textarea.form) {
      alert("Impossibile pescare la carta.");
      return;
    }
    var form = textarea.form;

    postingResult = true;
    if (el.disabled !== undefined) el.disabled = true;

    var card = cards[Math.floor(Math.random() * cards.length)];
    textarea.value = createCard(card);

    var btnInvio = submitCard(form);
    if (btnInvio) {
      btnInvio.click();
    } else {
      document.createElement("form").submit.call(form);
    }
  });
})();
