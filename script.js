(function () {
  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  var toggle = document.querySelector(".nav-toggle");
  var panel = document.getElementById("nav-panel");
  if (toggle && panel) {
    toggle.addEventListener("click", function () {
      var open = panel.hasAttribute("hidden");
      panel.hidden = !open;
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    });
    panel.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        panel.hidden = true;
        toggle.setAttribute("aria-expanded", "false");
        toggle.setAttribute("aria-label", "Open menu");
      });
    });
  }

  var form = document.getElementById("booking-form");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var fd = new FormData(form);
      var email =
        form.getAttribute("data-booking-email") || "bookings@example.com";
      var lines = [
        "Booking request — Johns Taxi Service",
        "",
        "Name: " + (fd.get("name") || ""),
        "Phone: " + (fd.get("phone") || ""),
        "Pickup: " + (fd.get("pickup") || ""),
        "Destination: " + (fd.get("destination") || ""),
        "Date: " + (fd.get("date") || ""),
        "Time: " + (fd.get("time") || ""),
        "Passengers: " + (fd.get("passengers") || ""),
        "Luggage / notes: " + (fd.get("luggage") || ""),
        "",
        "Extra details:",
        fd.get("message") || "(none)",
      ];
      var body = encodeURIComponent(lines.join("\n"));
      var subject = encodeURIComponent("Taxi booking — " + (fd.get("date") || ""));
      window.location.href =
        "mailto:" + encodeURIComponent(email) + "?subject=" + subject + "&body=" + body;
    });
  }
})();
