# Changelog

## v1.0.0 (2026-11-22)

- First release of the free Elementor Forms GTM listener (checked against Elementor Pro 4.4.1).
- Fires `elementor_form_submit` on Elementor's own `submit_success` jQuery event, only when the entry is accepted, before the Redirect action.
- Does not replace `XMLHttpRequest`. Waits for jQuery, so it works when GTM loads first.
- Every Form widget on the page, also in Elementor popups. One push per submit, also when the tag fires twice.
- Sends form ID, Form Name and the action after submit, never the answers.
