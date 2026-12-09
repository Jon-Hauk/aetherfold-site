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

    visible = re.sub(r"<!--.*?-->", "", index, flags=re.S)
    if "We do the job, or refer you to another provider." not in visible:
        failures.append("how it works is missing the current referral step")
    if "vetted provider" in visible.lower():
        failures.append("visible copy still says a provider is vetted")
    if "We check that it was handled." in visible:
        failures.append("visible copy still claims a follow-up check")
    if "We do the job, or we route it to a vetted provider." not in index:
        failures.append("original vetted-provider wording is missing from the comment")
    if "We check that it was handled." not in index:
        failures.append("original follow-up wording is missing from the comment")

    lead = re.search(r'<p class="lead">(.*?)</p>', index, flags=re.S)
    if not lead or "outside our lane" not in lead.group(1).lower():
        failures.append("the lead is missing the referral half")
    if lead and "small it jobs" in lead.group(1).lower():
        failures.append("the lead restates the heading")

    if "pricingNote:" not in brand or "pricingCaption:" not in brand:
        failures.append("brand.js should own the pricing note and caption")
    if 'id="pricing-note"' not in index or 'id="pricing-caption"' not in index:
        failures.append("the pricing note and caption have no brand.js hooks")
    if "pricingNote.hidden = true" not in brand or "pricingCaption.hidden = true" not in brand:
        failures.append("brand.js does not hide the pricing lines once prices are set")

    consent_rule = re.search(r"\.consent label\s*\{([^}]*)\}", css)
    if not consent_rule or "display: block" not in consent_rule.group(1):
        failures.append("the consent label does not keep its text in one flow")
    if consent_rule and "display: grid" in consent_rule.group(1):
        failures.append("the consent label is still a grid")

    launch = read("LAUNCH.md")
    for needle in (
        "noindex",
        "TODO",
        "novalidate",
        "consent",
        "domain, logo, prices, and contact",
        "Oracle",
        "recordingPolicyUrl",
        "check_site.py",
    ):
        if needle not in launch:
            failures.append(f"LAUNCH.md is missing {needle!r}")

    if failures:
        print("\n".join(failures))
        return 1
    print("site checks passed")
    return 0


if __name__ == "__main__":
    sys.exit(main())
