/* observatoire[s]·ia · inscription Mailchimp depuis les formulaires du site.
   Les identifiants ci-dessous sont publics (ceux du formulaire intégré Mailchimp).
   Ne jamais mettre de clé d'API ici : le site est statique et lisible par tous. */
(function () {
  "use strict";
  var ENDPOINT = "https://naullynicolas.us14.list-manage.com/subscribe/post-json";
  var U = "c3e32a9ca0f5310dbe2df64a5";
  var LIST = "1d1d9b7597";
  var FORM = "006188e0f0";
  var GDPR_EMAIL = "gdpr[30320]"; // autorisation « E-mail » de l'audience
  var TIMEOUT = 12000;
  var n = 0;

  /* N'appeler qu'après un accord explicite de la personne.
     fields : EMAIL obligatoire ; FNAME, SOURCE, METIER, PAYS facultatifs
     (Mailchimp ignore les champs qui n'existent pas dans l'audience).
     done("ok" | "deja" | "email" | "erreur") */
  function subscribe(fields, done) {
    var cb = "__obsMailchimp" + (++n);
    var script = document.createElement("script");
    var timer, finished = false;
    var q = new URLSearchParams({ u: U, id: LIST, f_id: FORM });
    Object.keys(fields).forEach(function (k) { if (fields[k]) q.set(k, fields[k]); });
    q.set(GDPR_EMAIL, "Y");
    q.set("b_" + U + "_" + LIST, ""); // champ piège anti-robots, toujours vide
    q.set("c", cb);

    function finish(status) {
      if (finished) return;
      finished = true;
      clearTimeout(timer);
      script.remove();
      window[cb] = function () {}; // une réponse tardive reste sans effet
      done(status);
    }
    window[cb] = function (r) {
      var msg = String((r && r.msg) || "");
      if (r && r.result === "success") finish("ok");
      else if (/already subscribed|déjà (inscrit|abonné)/i.test(msg)) finish("deja");
      else if (/^0 - /.test(msg)) finish("email");
      else finish("erreur");
    };
    script.onerror = function () { finish("erreur"); };
    timer = setTimeout(function () { finish("erreur"); }, TIMEOUT);
    script.src = ENDPOINT + "?" + q.toString();
    document.head.appendChild(script);
  }
  window.obsMailchimp = { subscribe: subscribe };
})();
