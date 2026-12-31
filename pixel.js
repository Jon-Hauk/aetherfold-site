(() => {
  const key = "aetherfold.adsMeasurement";
  const choice = document.getElementById("ads-measurement");
  let initialized = false;

  function apply(allowed) {
    choice.checked = allowed;
    if (initialized) {
      window.oaiq("consent", allowed);
      return;
    }
    if (!allowed || window.oaiq) return;

    !function(w,d,s,u){
      if(w.oaiq)return;
      var q=function(){q.q.push(arguments)};
      q.q=[];w.oaiq=q;
      var j=d.createElement(s);j.async=1;j.src=u;
      var f=d.getElementsByTagName(s)[0];
      f.parentNode.insertBefore(j,f);
    }(window,document,"script",
      "https://bzrcdn.openai.com/sdk/oaiq.min.js");
    window.oaiq("consent", true);
    window.oaiq("init", {pixelId: "EurKKUXbda1BKVkek78wtc", debug: true});
    initialized = true;
    // No appointment tracking until a booking system confirms success.
  }

  function restore() {
    let allowed = false;
    try {
      allowed = localStorage.getItem(key) === "yes";
    } catch { /* Storage unavailable. Default to off. */ }
    apply(allowed);
  }

  choice.addEventListener("change", () => {
    try {
      localStorage.setItem(key, choice.checked ? "yes" : "no");
    } catch { /* The choice applies only to this page. */ }
    apply(choice.checked);
  });
  window.addEventListener("storage", event => {
    if (event.key === key || event.key === null) restore();
  });
  window.addEventListener("pageshow", event => {
    if (event.persisted) restore();
  });
  restore();
  choice.parentElement.hidden = false;
})();
