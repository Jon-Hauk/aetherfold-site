"""File checks for the Aetherfold site skeleton. No browser and no network."""

from pathlib import Path
import re
import sys

ROOT = Path(__file__).resolve().parents[1]
TEXT_SUFFIXES = {".html", ".css", ".js", ".md"}


def read(name: str) -> str:
    return (ROOT / name).read_text(encoding="utf-8")


def main() -> int:
    failures = []
    index = read("index.html")
    privacy = read("privacy.html")
    css = read("styles.css")
    brand = read("brand.js")
    pages = index + privacy

    for needle in (
        'id="services"',
        'id="how"',
        'id="pricing"',
        'id="contact"',
        "Remote, drop-off, or on-site at your business.",
        "Edmonton, AB",
        "TODO: form handler",
        "privacy.html",
        "Not set",
    ):
        if needle not in index:
            failures.append(f"index.html is missing {needle!r}")

    if "Draft pending review" not in privacy:
        failures.append("privacy page is missing the draft marker")
    if "recording-policy-slot" not in privacy:
        failures.append("privacy page is missing the Recording Policy slot")
    if re.search(r"\b(we collect|we use cookies|personal information is)\b", privacy, re.I):
        failures.append("privacy page looks like policy text")

    def collected(suffixes):
        chunks = []
        for path in ROOT.rglob("*"):
            if not path.is_file() or path.suffix.lower() not in suffixes:
                continue
            if ".git" in path.parts:
                continue
            chunks.append(path.read_text(encoding="utf-8"))
        return "\n".join(chunks)

    # Public pages only. The README names these bans on purpose.
    public = collected({".html", ".css", ".js"}).lower()
    for banned in (
        "googletagmanager",
        "google-analytics",
        "fonts.googleapis",
        "fontshare",
        "cdn.jsdelivr",
        "unpkg.com",
        "cookie",
        "in-home",
        "in home",
        "at your home",
        "house call",
    ):
        if banned in public:
            failures.append(f"found banned text {banned!r}")

    docs = collected(TEXT_SUFFIXES)
    if re.search(r"https?://", docs, re.I):
        failures.append("found an http(s) URL")
    if re.search(r"[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}", docs, re.I):
        failures.append("found an email address")
    if re.search(r"\b\d{3}[-.)]\s*\d{3}[-.)]\s*\d{4}\b", docs):
        failures.append("found a phone number")
    if re.search(r"\$\s*\d", docs):
        failures.append("found a dollar amount")
    if "<script" in pages and pages.count('src="brand.js"') != pages.count("<script"):
        failures.append("a page script is not brand.js")
    if "cybersecurity" in public or "cyber security" in public:
        failures.append("cybersecurity is used as a lead term")

    hero = index.split('id="services"', 1)[0].lower()
    if "security provider" in hero:
        failures.append("the hero leads with security providers")

    if 'email: ""' not in brand or 'phone: ""' not in brand:
        failures.append("brand.js should leave email and phone empty")
    if 'domain: ""' not in brand or 'logoFile: ""' not in brand:
        failures.append("brand.js should leave domain and logo empty")
    if not re.search(r'price:\s*""', brand):
        failures.append("brand.js prices should start empty")

    if failures:
        print("\n".join(failures))
        return 1
    print("site checks passed")
    return 0


if __name__ == "__main__":
    sys.exit(main())
