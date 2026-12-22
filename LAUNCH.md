# Launch

- [ ] Jon approves the home page and privacy policy.
- [ ] Send a test email to jonhauk@aetherfold.ca and reply to it.
- [ ] Replace "on publication" in `privacy.html` with the launch date.
- [ ] Merge, then turn on GitHub Pages (branch `main`, folder `/`). On a free plan the repo has to be public first.
- [ ] Set the custom domain to aetherfold.ca in Pages.
- [ ] In Porkbun, change only the web records. Leave MX, autodiscover, DKIM, DMARC and every TXT record alone, because they run the email.
  - Replace the root parking records with A records for 185.199.108.153, 185.199.109.153, 185.199.110.153 and 185.199.111.153.
  - Point the `www` CNAME at jon-hauk.github.io.
- [ ] Turn on Enforce HTTPS once the certificate is issued.
- [ ] Send another test email to confirm mail still works.

## Later

- Add the phone number when VoIP.ms assigns it.
- Bind insurance before the first paid session.
