# Aetherfold site

Static site for Aetherfold Ltd. Two pages, one stylesheet, one optional ad measurement script and no build step. The footer preference defaults to off. Only after opt-in does pixel.js load the OpenAI SDK. Check initialization in Ads Manager with Show Pixel initialization enabled. The site must never emit appointment_scheduled. Only the private Bookings creation workflow may report an appointment after separate affirmative consent. Never count email clicks as bookings. Open `index.html` in a browser.

- The call link opens the free Aetherfold 15-minute phone service in Microsoft Bookings. Manage availability in Bookings (weekdays 10 am to 4 pm, Mountain Time Alberta, 24 hours of notice). The booking consent question is independent of the site checkbox. The site cannot confirm a booking from the outbound click.
- The offer on the home page follows the Remote Office Checkup agreement. If scope or price changes there, change it here.
- `privacy.html` must describe what actually happens. If an AI provider, email host or web host changes, update it first.
- Show "Edmonton, AB" only. No street address, client list, results or certifications.

Run `python tests/check_site.py` before merging. Launch steps are in `LAUNCH.md`.
