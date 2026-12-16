/* Elementor Forms listener by MD Niamul - mdniamul.com
   Fires elementor_form_submit once per Elementor Pro form entry that
   Elementor accepts. Listens to Elementor's own jQuery event
   'submit_success', which runs only on a successful answer and before
   any Redirect action. Never touches XMLHttpRequest, waits for jQuery
   if GTM loads first, works for popup forms, and never sends what
   people typed. */
(function () {
  if (window.__mdnElementorFormBasic) return; // tag fired twice: keep one copy
  window.__mdnElementorFormBasic = true;
  window.dataLayer = window.dataLayer || [];
  var last = {};

  (function bind(tries) {
    var $ = window.jQuery;
    if (!$ || !$.fn || !$.fn.on) { if (tries < 300) setTimeout(function () { bind(tries + 1); }, 100); return; }
    $(document).on('submit_success', function (e, data) {
      try {
        var form = e.target;
        if (!form || !form.matches || !form.matches('form.elementor-form')) return;
        var id = (form.querySelector('input[name="form_id"]') || {}).value || '';
        var now = new Date().getTime();
        if (last[id] && now - last[id] < 1500) return; // one push per submit
        last[id] = now;
        var d = (data && data.data) || {};
        window.dataLayer.push({
          event: 'elementor_form_submit',
          form_id: id,
          form_name: form.getAttribute('name') || '',
          confirmation_type: d.redirect_url ? 'redirect' : 'message',
          page_path: window.location.pathname
        });
      } catch (err) {}
    });
  })(0);
})();
