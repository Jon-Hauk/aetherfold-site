/*
 * Aetherfold brand values. Edit this file to drop in the name, colours,
 * fonts, logo, domain, prices, and contact details. No rebuild.
 *
 * logoFile must be a file in this site (for example "assets/logo.svg").
 * Leave it empty until Jon picks a logo. Do not point it at a web address.
 * Prices stay blank until Jon sets them. While any price is blank, the
 * pricing note and caption stay visible. Once every price is set, both
 * are hidden. email and phone stay empty until
 * he chooses what to publish. recordingPolicyUrl stays empty until the
 * Recording Policy has a page to link to.
 */
(function () {
  var brand = {
    name: "Aetherfold",
    legalName: "Aetherfold Ltd.",
    location: "Edmonton, AB",
    domain: "",
    logoFile: "",
    logoAlt: "",
    logoReplacesWordmark: false,
    recordingPolicyUrl: "",
    contact: {
      email: "",
      phone: "",
      note: "Email and phone are not published yet."
    },
    colors: {
      background: "#f4f1ea",
      surface: "#fffdf8",
      ink: "#1c1915",
      muted: "#3f3a33",
      accent: "#16352f",
      accentText: "#f4f1ea",
      line: "#cfc6b8",
      focus: "#0b3d91",
      link: "#0c3f86"
    },
    fonts: {
      body: "system-ui, \"Segoe UI\", sans-serif",
      heading: "system-ui, \"Segoe UI\", sans-serif"
    },
    pricePlaceholder: "Not set",
    pricingNote: "Prices are not set. Nothing in this table is a quote.",
    pricingCaption: "Placeholder prices",
    prices: [
      { service: "IT support", price: "" },
      { service: "Network and system setup", price: "" },
      { service: "Microsoft 365 and admin", price: "" },
      { service: "Custom software and automation", price: "" },
      { service: "Simple hardware repairs", price: "" }
    ]
  };

  function localPath(path) {
    if (!path || path.indexOf("://") !== -1 || path.indexOf("//") === 0) {
      return "";
    }
    return path;
  }

  function safeHttpUrl(url) {
    if (!url) {
      return "";
    }
    if (url.charAt(0) === "/" || url.indexOf("./") === 0 || url.indexOf("../") === 0) {
      return url;
    }
    try {
      var parsed = new URL(url, window.location.href);
      if (parsed.protocol === "https:" || parsed.protocol === "http:") {
        return parsed.href;
      }
    } catch (error) {
      return "";
    }
    return "";
  }

  var root = document.documentElement;
  var colorNames = Object.keys(brand.colors);
  for (var i = 0; i < colorNames.length; i += 1) {
    root.style.setProperty("--color-" + colorNames[i].replace(/[A-Z]/g, function (letter) {
      return "-" + letter.toLowerCase();
    }), brand.colors[colorNames[i]]);
  }
  root.style.setProperty("--font-body", brand.fonts.body);
  root.style.setProperty("--font-heading", brand.fonts.heading);

  var text = {
    name: brand.name,
    legalName: brand.legalName,
    location: brand.location,
    contactNote: brand.contact.note
  };
  var nodes = document.querySelectorAll("[data-brand]");
  for (var n = 0; n < nodes.length; n += 1) {
    var key = nodes[n].getAttribute("data-brand");
    if (Object.prototype.hasOwnProperty.call(text, key) && text[key]) {
      nodes[n].textContent = text[key];
    }
  }

  document.title = document.body.getAttribute("data-page") === "privacy"
    ? brand.name + " privacy policy"
    : brand.name;

  var logo = document.getElementById("logo");
  var wordmark = document.getElementById("wordmark");
  var logoFile = localPath(brand.logoFile);
  if (logo && logoFile) {
    logo.src = logoFile;
    logo.hidden = false;
    if (brand.logoReplacesWordmark) {
      logo.alt = brand.logoAlt || brand.name;
      if (wordmark) {
        wordmark.hidden = true;
      }
    } else {
      logo.alt = "";
    }
  }

  var domainSlot = document.getElementById("domain-slot");
  if (domainSlot && brand.domain) {
    domainSlot.hidden = false;
    domainSlot.textContent = brand.domain;
  }

  var emailSlot = document.getElementById("email-slot");
  if (emailSlot && brand.contact.email) {
    emailSlot.hidden = false;
    emailSlot.textContent = "";
    var emailLink = document.createElement("a");
    emailLink.href = "mailto:" + brand.contact.email;
    emailLink.textContent = brand.contact.email;
    emailSlot.appendChild(document.createTextNode("Email: "));
    emailSlot.appendChild(emailLink);
  }

  var phoneSlot = document.getElementById("phone-slot");
  if (phoneSlot && brand.contact.phone) {
    phoneSlot.hidden = false;
    phoneSlot.textContent = "";
    var phoneLink = document.createElement("a");
    phoneLink.href = "tel:" + brand.contact.phone.replace(/\s+/g, "");
    phoneLink.textContent = brand.contact.phone;
    phoneSlot.appendChild(document.createTextNode("Phone: "));
    phoneSlot.appendChild(phoneLink);
  }

  var priceCells = document.querySelectorAll("[data-price-for]");
  for (var p = 0; p < priceCells.length; p += 1) {
    var serviceName = priceCells[p].getAttribute("data-price-for");
    var amount = brand.pricePlaceholder;
    for (var r = 0; r < brand.prices.length; r += 1) {
      if (brand.prices[r].service === serviceName) {
        amount = (brand.prices[r].price || "").trim() || brand.pricePlaceholder;
        break;
      }
    }
    priceCells[p].textContent = amount;
  }

  var pricesAreSet = brand.prices.length > 0;
  for (var s = 0; s < brand.prices.length; s += 1) {
    if (!(brand.prices[s].price || "").trim()) {
      pricesAreSet = false;
      break;
    }
  }
  var pricingNote = document.getElementById("pricing-note");
  var pricingCaption = document.getElementById("pricing-caption");
  var pricingRegion = document.getElementById("pricing-region");
  if (pricesAreSet) {
    if (pricingNote) {
      pricingNote.hidden = true;
      pricingNote.textContent = "";
    }
    if (pricingCaption) {
      pricingCaption.hidden = true;
      pricingCaption.textContent = "";
    }
    if (pricingRegion) {
      pricingRegion.setAttribute("aria-label", "Prices");
    }
  } else {
    if (pricingNote) {
      pricingNote.hidden = false;
      pricingNote.textContent = brand.pricingNote;
    }
    if (pricingCaption) {
      pricingCaption.hidden = false;
      pricingCaption.textContent = brand.pricingCaption;
    }
    if (pricingRegion) {
      pricingRegion.setAttribute("aria-label", brand.pricingCaption);
    }
  }

  var recordingSlot = document.getElementById("recording-policy-slot");
  var recordingUrl = safeHttpUrl(brand.recordingPolicyUrl);
  if (recordingSlot && recordingUrl) {
    recordingSlot.textContent = "";
    var recordingLink = document.createElement("a");
    recordingLink.href = recordingUrl;
    recordingLink.textContent = "Recording Policy";
    recordingSlot.appendChild(recordingLink);
  }

  var form = document.getElementById("contact-form");
  var status = document.getElementById("form-status");
  if (form) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      if (status) {
        status.textContent = "Not sent. TODO: connect a form handler. This form does not send your message.";
      }
    });
  }
}());
