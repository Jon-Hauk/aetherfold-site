# Pre-launch checklist

Do this before the site is hosted or offered to search engines. Leave the skeleton as it is until each item is done.

- [ ] Remove the `noindex` meta from `index.html` and `privacy.html`.
- [ ] Remove the TODO box above the contact form.
- [ ] Remove `novalidate` from the contact form, wire the form handler, and keep the consent box required so an unchecked box does not send.
- [ ] Fill `brand.js`: domain, logo, prices, and contact.
- [ ] Replace the privacy-page placeholder with policy text the Oracle has approved.
- [ ] Set `recordingPolicyUrl` so the Recording Policy link is filled in.
- [ ] Run `python tests\check_site.py`.

See the comment in How it works before restoring the vetted-provider wording. That waits until a provider is actually vetted.
