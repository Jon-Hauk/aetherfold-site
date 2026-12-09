# Aetherfold site

Static one-page skeleton for Aetherfold Ltd. It is not hosted, not deployed, and not on a domain. Open `index.html` in a browser.

Jon has not picked the domain, logo, colours, or prices. Those values live in `brand.js`. Change that file and reload. There is no build step.

The colours and fonts in `styles.css` match the starting values in `brand.js`, so the page still has contrast if the script does not run. Text in the HTML is the same starting copy. After load, `brand.js` is what the page shows for the name, location, prices, logo, domain, and contact lines.

## Brand file

| Key | What to put there |
| --- | --- |
| `name` | Public name. Starting value: Aetherfold. |
| `legalName` | Legal name in the footer. Starting value: Aetherfold Ltd. |
| `location` | Public place. Keep this as Edmonton, AB. No street address. |
| `domain` | Domain name, with no scheme. Empty until one is chosen. It is shown as text, not bought or pointed at a host. |
| `colors` | Background, surface, ink, muted, accent, accent text, line, focus, and link. Use hex colours that stay easy to read. |
| `fonts` | Font stacks. Use fonts already on the computer. Do not add a font service. |
| `logoFile` | Path inside this site, such as `assets/logo.svg`. Empty until a logo exists. Do not use a web address. |
| `logoAlt` | Alt text. Used when `logoReplacesWordmark` is true. |
| `logoReplacesWordmark` | When false, the image sits beside the name and its alt text is empty. When true, the image replaces the name, so `logoAlt` must say the name. |
| `prices` | One entry per priced service. Leave `price` as an empty string until Jon sets it. The table shows `pricePlaceholder` (`Not set`) for an empty price. |
| `pricingNote` | The sentence above the table while any price is empty. Hidden once every price is set. The same sentence in the HTML is the no-script fallback. |
| `pricingCaption` | The table caption while any price is empty. Hidden once every price is set. The same caption in the HTML is the no-script fallback. |
| `contact.email` | Empty until an address is chosen. The page does not show one yet. |
| `contact.phone` | Empty until a number is chosen. The page does not show one yet. |
| `contact.note` | The line shown while email and phone are unpublished. |
| `recordingPolicyUrl` | Empty until the Recording Policy has a URL. The privacy page then links the words "Recording Policy". A relative path or an `http`/`https` URL is accepted. |

Put a logo file in `assets/` and set `logoFile`. Do not commit a file you do not have the rights to use.

## Pages

`index.html` has the hero, services, how it works, a placeholder price table, the contact form, and the footer.

Service location wording is fixed: remote, drop-off, or on-site at your business. Do not add in-home service. That is waiting on a legal ruling about Alberta direct-sales rules.

The contact form is a UI only. The TODO above the form says it does not send. There is no endpoint. Wiring a handler is a later change in `brand.js` is not enough: the form's submit handler stops the send on purpose.

`privacy.html` is marked "Draft pending review". It does not contain a privacy policy. The Recording Policy link is the slot filled from `recordingPolicyUrl`. The Oracle drafts the policy text.

## What this site does not do

No analytics, cookies, trackers, third-party scripts, or third-party fonts. The only script is `brand.js`. Pages send `noindex` so a stray copy is not offered to search engines. Nothing here buys a domain or turns on hosting.

Do not add a street address, a client list, results, years in business, or certifications. Do not lead with cybersecurity. Referrals may name another IT or security provider, which is a service in the client agreement, not the lead offer.

## Check

```powershell
python tests\check_site.py
```

The check looks at the files. It does not open a browser.
