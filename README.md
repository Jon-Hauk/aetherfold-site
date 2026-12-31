# Aetherfold site

Static site for Aetherfold Ltd. Two pages, one stylesheet, one optional ad measurement script and no build step. The footer preference defaults to off. Only after opt-in does pixel.js load the OpenAI SDK. Check initialization in Ads Manager with Show Pixel initialization enabled. Keep appointment_scheduled disabled until a booking system can confirm each booking and supply a unique event ID. Never count email clicks as bookings. Open `index.html` in a browser.

- The offer on the home page follows the Remote Office Checkup agreement. If scope or price changes there, change it here.
- `privacy.html` must describe what actually happens. If an AI provider, email host or web host changes, update it first.
- Show "Edmonton, AB" only. No street address, client list, results or certifications.

Run `python tests/check_site.py` before merging. Launch steps are in `LAUNCH.md`.
