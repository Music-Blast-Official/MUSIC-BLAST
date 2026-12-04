
// ISAI VIBES 2026 - JavaScript

// ---------- Mobile menu ----------
var menuBtn = document.getElementById("menu-btn");
var menu = document.getElementById("menu");

if (menuBtn && menu) {
  menuBtn.onclick = function () {
    menu.classList.toggle("open");
  };

  menu.onclick = function () {
    menu.classList.remove("open");
  };
}

// ---------- Hero decorations ----------
var waves = document.getElementById("waves");

if (waves) {
  for (var i = 0; i < 50; i++) {
    var bar = document.createElement("i");
    bar.style.animationDelay = (Math.random() * -1.2) + "s";
    bar.style.animationDuration = (0.6 + Math.random()) + "s";
    waves.appendChild(bar);
  }

  var crowd = document.getElementById("crowd");

  for (var j = 0; j < 36; j++) {
    var p = document.createElement("div");
    p.className = "person";
    p.style.height = (35 + Math.random() * 40) + "px";
    p.style.animationDelay = (Math.random() * -2) + "s";
    crowd.appendChild(p);
  }
}

// ---------- Countdown ----------
var target = new Date("December 24, 2026 18:00:00").getTime();

function setNumber(id, value) {
  var el = document.getElementById(id);

  if (!el) return;

  var text = String(value).padStart(2, "0");

  if (el.textContent !== text) {
    el.textContent = text;
    el.classList.remove("flip");
    void el.offsetWidth;
    el.classList.add("flip");
  }
}

function updateCountdown() {
  var left = target - Date.now();

  if (left <= 0) {
    clearInterval(timer);

    var countdownBox = document.getElementById("countdown-boxes");

    if (countdownBox) {
      countdownBox.innerHTML =
        '<h2 class="festival-here">THE FESTIVAL IS HERE!</h2>';
    }

    return;
  }

  setNumber("days", Math.floor(left / 86400000));
  setNumber("hours", Math.floor(left / 3600000) % 24);
  setNumber("minutes", Math.floor(left / 60000) % 60);
  setNumber("seconds", Math.floor(left / 1000) % 60);
}

var timer;

if (document.getElementById("countdown-boxes")) {
  updateCountdown();
  timer = setInterval(updateCountdown, 1000);
}

// ---------- Artists ----------
var artists = [
  ["Yuvan Shankar Raja", "The Youth Icon", "yuvan.jpg", "#b026ff", "#ff2d95", "-4deg", "#fff"],
  ["Sai Abhyankkar", "Rising Star", "sai.jpg", "#ff7a1a", "#ffd60a", "3deg", "#1b0836"],
  ["Anirudh Ravichander", "Rockstar of Tamil Music", "anirudh.jpg", "#1de2ff", "#5b2bff", "-3deg", "#fff"],
  ["A. R. Rahman", "The Mozart of Madras", "arr.jpg", "#ffd60a", "#ff7a1a", "4deg", "#1b0836"],
  ["Vijay Antony", "Music Maverick", "vijay.jpg", "#ff2d95", "#7a0bc0", "-5deg", "#fff"],
  ["Harris Jayaraj", "Melody Master", "harris.jpg", "#00d68f", "#1de2ff", "3deg", "#06231f"],
  ["Paal Dappa", "Street Beat Sensation", "paal.jpg", "#ff7a1a", "#ff2d95", "-3deg", "#fff"],
  ["Asal Kolaru", "Folk Fire", "asal.jpg", "#7a0bc0", "#1de2ff", "5deg", "#fff"],
  ["Hariharan", "The Golden Voice", "hariharan.jpg", "#ffd60a", "#ff2d95", "-4deg", "#1b0836"],
  ["Sid Sriram", "Soulful Sensation", "sid.jpg", "#5b2bff", "#ff7a1a", "3deg", "#fff"],
  ["D. Imman", "Hit Machine", "imman.jpg", "#1de2ff", "#00d68f", "-3deg", "#06231f"],
  ["Shweta Mohan", "Voice of Velvet", "shweta.jpg", "#ff2d95", "#ffd60a", "4deg", "#1b0836"]
];

function initials(name) {
  return name.replace(/\./g, "")
    .split(" ")
    .map(function (w) {
      return w[0];
    })
    .slice(0, 2)
    .join("");
}

var collage = document.getElementById("collage");

if (collage) {
  artists.forEach(function (a, index) {
    var card = document.createElement("div");

    card.className = "artist";
    card.style.setProperty("--a", a[3]);
    card.style.setProperty("--b", a[4]);
    card.style.setProperty("--r", a[5]);
    card.style.setProperty("--ink", a[6]);

    card.style.setProperty(
      "--m",
      index % 2 ? "30px -14px -10px 0" : "-10px 0 20px -14px"
    );

    card.innerHTML =
      '<div class="no">' + (index + 1) + '</div>' +
      '<div class="shape"></div>' +
      '<div class="photo">' +
      initials(a[0]) +
      '<img src="images/' + a[2] + '" alt="' + a[0] +
      '" onerror="this.remove()">' +
      '</div>' +
      '<h3>' + a[0] + '</h3>' +
      '<p>' + a[1] + '</p>';

    collage.appendChild(card);
  });
}

// ---------- Registration form ----------
var form = document.getElementById("reg-form");

if (form) {
  var typeEl = document.getElementById("type");
  var qtyEl = document.getElementById("qty");

  function updateTotal() {
    var qty = parseInt(qtyEl.value) || 0;

    document.getElementById("total").textContent =
      (parseInt(typeEl.value) * qty).toLocaleString("en-IN");
  }

  typeEl.onchange = updateTotal;
  qtyEl.oninput = updateTotal;

  function setError(id, msg) {
    document.getElementById("err-" + id).textContent = msg;
    return msg === "";
  }

  form.onsubmit = function (e) {
    e.preventDefault();

    var name = document.getElementById("name").value.trim();
    var email = document.getElementById("email").value.trim();
    var phone = document.getElementById("phone").value.trim();
    var qty = parseInt(qtyEl.value);

    var ok1 = setError(
      "name",
      name.length < 3 ? "Enter your full name (at least 3 letters)." : ""
    );

    var ok2 = setError(
      "email",
      /^\S+@\S+\.\S+$/.test(email)
        ? ""
        : "Enter a valid email, like you@example.com."
    );

    var ok3 = setError(
      "phone",
      /^[6-9]\d{9}$/.test(phone)
        ? ""
        : "Enter a 10-digit mobile number starting with 6-9."
    );

    var ok4 = setError(
      "qty",
      qty >= 1 && qty <= 10
        ? ""
        : "Choose between 1 and 10 tickets."
    );

    if (!(ok1 && ok2 && ok3 && ok4)) return;

    var id = "IV26-" + Math.floor(10000 + Math.random() * 90000);

    var typeName =
      typeEl.options[typeEl.selectedIndex].text.split(" –")[0];

    var total = document.getElementById("total").textContent;

    // Save demo booking in browser
    var bookings = JSON.parse(
      localStorage.getItem("isaiBookings") || "[]"
    );

    bookings.push({
      id: id,
      name: name,
      email: email,
      phone: phone,
      type: typeName,
      qty: qty,
      total: total
    });

    localStorage.setItem("isaiBookings", JSON.stringify(bookings));

    document.getElementById("ticket-msg").textContent =
      name + ", your " + qty + " " + typeName +
      " ticket(s) are booked. Total paid: ₹" + total + ".";

    document.getElementById("ticket-id").textContent = id;

    form.classList.add("hidden");
    document.getElementById("ticket").classList.remove("hidden");
  };
}
