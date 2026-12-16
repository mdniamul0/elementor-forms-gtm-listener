# Elementor Forms GTM Event Listener

**Free Google Tag Manager listener for Elementor form tracking.** It fires one `elementor_form_submit` event every time an Elementor Pro form entry is accepted, with the Form Name, so you can track Elementor form submissions in GA4, Google Ads, Meta Pixel and any other tag.

![Elementor Forms GTM Event Listener](docs/banner.png)

**Full guide, install video and copy button:** https://mdniamul.com/gtm-event-listeners/elementor-forms-gtm-listener/

---

## What it does

When an Elementor Pro form entry is accepted, Elementor triggers its own jQuery event `submit_success` on the form, then runs the Redirect action. This listener uses that event, so you don't need a script that replaces the browser's `XMLHttpRequest` to read `admin-ajax.php`.

```js
{
  event: 'elementor_form_submit',
  form_id: '5c1a2b3',
  form_name: 'Free Strategy Call',
  confirmation_type: 'message', // or 'redirect'
  page_path: '/contact/'
}
```

Built-in safety:

- Fires only on accepted entries; errors and spam never count
- Never replaces `XMLHttpRequest`, so other plugins and tools keep working
- Waits for jQuery, so it works when GTM loads first
- Every form on the page, also in Elementor popups
- One push per submit, also when the tag fires twice
- Never sends what people typed

## Install in 6 steps

1. Give each Elementor form a clear **Form Name** in the widget.
2. **GTM → Tags → New → Custom HTML.** Paste [`elementor-forms-gtm-listener.html`](elementor-forms-gtm-listener.html). Trigger: **All Pages**.
3. **Triggers → New → Custom Event**, event name `elementor_form_submit`. Add `form_name equals Free Strategy Call` to track one form.
4. **Variables → New → Data Layer Variable**: `form_id`, `form_name`, `confirmation_type`.
5. Fire your **GA4 event** (for example `generate_lead`), **Google Ads conversion** or **Meta Pixel** `Lead` event on that trigger.
6. **Preview**, submit once with an error (no event), then a real test entry, check Tag Assistant, then **Publish**.

## Files

| File | What it is |
|---|---|
| `elementor-forms-gtm-listener.html` | Ready to paste into a GTM Custom HTML tag |
| `elementor-forms-gtm-listener.js` | Same code without the `<script>` tags |
| `examples/sample-datalayer-output.json` | What the push looks like |

## Videos

- Install the free code: https://mdniamul.com/gtm-event-listeners/elementor-forms-gtm-listener/#install-video
- What the advanced version collects: https://mdniamul.com/gtm-event-listeners/elementor-forms-gtm-listener/#advanced

## Step-by-step guide

- [How to set up WordPress form tracking in GA4 using GTM](https://mdniamul.com/blog/how-to-set-up-wp-form-tracking-in-ga4-using-gtm/)

## Need more data? Advanced version

The free code tells you an Elementor form entry was accepted. The **advanced version** also reads the form and sends the lead's SHA-256 hashed email, name, phone and address, company, page ID, the redirect page, field labels (never the answers), UTM values, 17 ad click IDs, first-party cookies (`_ga`, `_fbp`, `_fbc`, `_gcl_au` and more), visitor location and a unique `event_id`. Redirect forms finish the event on the next page if the page leaves first. Ready for Google Ads Enhanced Conversions, Meta CAPI, TikTok Events API and server-side GTM.

It comes with a setup video, a PDF guide and a GTM import file in your client portal. The code starts from $89, and setup packages are available:

- Prices: https://mdniamul.com/gtm-event-listeners/elementor-forms-gtm-listener/#pricing
- WhatsApp: https://api.whatsapp.com/send?phone=8801776485758
- Book a call: https://calendly.com/mdniamul
- All listeners: https://mdniamul.com/gtm-event-listeners/

Want it done for you? See my [Google Ads tracking specialist](https://mdniamul.com/google-ads-tracking-specialist/) and [server-side tracking service](https://mdniamul.com/server-side-tracking-service/) pages.

## Troubleshooting

- **No event:** GTM does not load on the page, a caching or optimization plugin delays GTM or jQuery, or the form is not an Elementor Pro Form widget (class `elementor-form`).
- **See what Elementor sends:** run `jQuery(document).on('submit_success',(e,d)=>console.log(e.target.getAttribute('name'),d))` in the console, then submit.
- **Two events:** an older XMLHttpRequest script or GTM's Form Submission trigger is still live. Keep one.

## About

Built by **[MD Niamul](https://mdniamul.com)**, GoHighLevel & AI Agent Automation, Marketing Attribution and Server-Side Tracking Specialist. Founder of Digital Soldier Agency and official Stape partner.

[Website](https://mdniamul.com) · [Free GTM listeners](https://mdniamul.com/gtm-event-listeners/) · [Book a call](https://calendly.com/mdniamul) · [LinkedIn](https://linkedin.com/in/mdniamul)

## License

MIT. Free to use on your own and your clients' sites. See [LICENSE](LICENSE).
