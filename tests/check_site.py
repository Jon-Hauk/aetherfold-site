"""File checks for the Aetherfold site. No browser and no network."""

from pathlib import Path
import re
import sys

ROOT = Path(__file__).resolve().parents[1]
EMAIL = "jonhauk@aetherfold.ca"
BANNED = (
    "<script", "<form", "<iframe", "noindex", "todo", "placeholder",
    "cybersecurity", "vetted", "certified", "in-home", "drop-off", "your home",
)


def main() -> int:
    failures = []
    pages = {p.name: p.read_text(encoding="utf-8") for p in ROOT.glob("*.html")}

    for name, html in pages.items():
        loader = '<script defer src="pixel.js"></script>'
        if html.split("</head>")[0].count(loader) != 1 or html.count('id="ads-measurement"') != 1:
            failures.append(f"{name}: expected a pixel loader and a measurement choice")
        low = html.replace(loader, "", 1).lower()
        failures += [f"{name}: found {word!r}" for word in BANNED if word in low]
        for found in re.findall(r"[\w.+-]+@[\w-]+\.[a-z]{2,}", low):
            if found != EMAIL:
                failures.append(f"{name}: unexpected email {found}")
        if re.search(r"\b\d{3}[-. )]+\d{3}[-. ]+\d{4}\b", html):
            failures.append(f"{name}: found a phone number")
        if re.search(r"\d+\s+(street|st|ave|avenue)\b", low):
            failures.append(f"{name}: found a street address")
        # Everything the browser loads must come from this repo.
        for src in re.findall(r'(?:src=|<link[^>]*href=)"([^"]+)"', html):
            if "//" in src or not (ROOT / src).is_file():
                failures.append(f"{name}: bad asset {src}")
        for href in re.findall(r'<a[^>]*href="([^"]+)"', html):
            if href.startswith(("mailto:", "https:")):
                continue
            target, _, anchor = href.partition("#")
            page = pages.get(target or name)
            if page is None or (anchor and f'id="{anchor}"' not in page):
                failures.append(f"{name}: broken link {href}")

    pixel = (ROOT / "pixel.js").read_text(encoding="utf-8")
    if pixel.count('oaiq("init"') != 1 or pixel.count("https://bzrcdn.openai.com/sdk/oaiq.min.js") != 1:
        failures.append("expected one OpenAI pixel setup")
    if "appointment_scheduled" in pixel or 'oaiq("measure"' in pixel:
        failures.append("conversion events must remain disabled")
    home, policy = pages["index.html"], pages["privacy.html"]
    if home.count('href="https://bookings.cloud.microsoft/book/Aetherfold%40aetherfold.ca/s/') != 1 or 'id="bookings"' not in policy:
        failures.append("expected a Microsoft Bookings link and privacy disclosure")
    if any("appointment_scheduled" in html or "onclick=" in html.lower() for html in pages.values()):
        failures.append("booking links must not trigger conversion events")
    if "SHA-256" not in policy or "Microsoft Power Automate" not in policy:
        failures.append("missing booking measurement disclosure")
    if home.count("$295") < 2 or re.search(r"\$(?!295\b)\d", home):
        failures.append("index.html: price is not $295 throughout")
    if "AI assistants" not in home.split("</section>")[0]:
        failures.append("index.html: AI notice is missing beside the email button")
    for company in ("OpenAI", "xAI", "Anthropic", "Google", "Microsoft", "GitHub"):
        if company not in policy:
            failures.append(f"privacy.html: {company} is not disclosed")

    print("\n".join(failures) or "site checks passed")
    return 1 if failures else 0


if __name__ == "__main__":
    sys.exit(main())
