// ISAI VIBES 2026 - shared JavaScript across all pages

// ---------- Mobile menu ----------
var menuBtn = document.getElementById("menu-btn");
var menu = document.getElementById("menu");
if (menuBtn && menu) {
  menuBtn.onclick = function () { menu.classList.toggle("open"); };
  menu.onclick = function () { menu.classList.remove("open"); };
}

// ---------- Hero decorations (music waves + crowd) ----------
var waves = document.getElementById("waves");
if (waves) {
  for (var i = 0; i < 50; i++) {
    var bar = document.createElement("i");
    bar.style.animationDelay = (Math.random() * -1.2) + "s";
    bar.style.animationDuration = (0.6 + Math.random()) + "s";
    waves.appendChild(bar);
  }
  var crowd = document.getElementById("crowd");
  if (crowd) {
    for (var j = 0; j < 36; j++) {
      var p = document.createElement("div");
      p.className = "person";
      p.style.height = (35 + Math.random() * 40) + "px";
      p.style.animationDelay = (Math.random() * -2) + "s";
      crowd.appendChild(p);
    }
  }
}

// ---------- Countdown ----------
var target = new Date("December 24, 2026 18:00:00").getTime();
function setNumber(id, value) {
  var el = document.getElementById(id);
  if (!el) return;
  var text = String(value).padStart(2, "0");
  if (el.textContent !== text) {          // only animate when the number changes
    el.textContent = text;
    el.classList.remove("flip");
    void el.offsetWidth;                  // restart the animation
    el.classList.add("flip");
  }
}
function updateCountdown() {
  var left = target - Date.now();
  if (left <= 0) {
    clearInterval(timer);                 // stop the timer
    document.getElementById("countdown-boxes").innerHTML =
      '<h2 class="festival-here">THE FESTIVAL IS HERE!</h2>';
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

// ---------- Artists Data ----------
// Photos go in the "images" folder using these file names.
// If a picture is missing, a stylish initials badge is shown instead.
var artists = [
  {
    name: "Yuvan Shankar Raja",
    role: "The Youth Icon",
    photo: "yuvan.jpg",
    a: "#b026ff", b: "#ff2d95", r: "-4deg", ink: "#fff",
    genre: "Synth & Soul",
    slot: "Main Stage · 9:00 PM",
    bio: "Known as the pioneer of youth anthems and soulful background scores in Tamil cinema, Yuvan blends electronic grooves with unforgettable melodies.",
    song: { title: "Loosu Penne", sub: "Vallavan · Yuvan Shankar Raja", file: "songs/yuvan_loosu.m4a" }
  },
  {
    name: "Sai Abhyankkar",
    role: "Rising Star",
    photo: "sai.jpg",
    a: "#ff7a1a", b: "#ffd60a", r: "3deg", ink: "#1b0836",
    genre: "Indie Pop",
    slot: "Main Stage · 6:00 PM",
    bio: "One of the freshest voices in contemporary Tamil independent music, bringing infectious hooks, modern pop production, and viral stage energy.",
    song: { title: "Katchi Sera", sub: "Think Indie · Sai Abhyankkar", file: "songs/sai.m4a" }
  },
  {
    name: "Anirudh Ravichander",
    role: "Rockstar of Tamil Music",
    photo: "anirudh.jpg",
    a: "#1de2ff", b: "#5b2bff", r: "-3deg", ink: "#fff",
    genre: "EDM & Mass Beats",
    slot: "Main Stage · 10:15 PM",
    bio: "The ultimate crowd-igniter behind Tamil cinema's biggest stadium anthems, blending heavy bass drops, rock guitars, and electrifying live energy.",
    song: { title: "Hukum – Thalaivar Alappara", sub: "Jailer · Anirudh Ravichander", file: "songs/anirudh.m4a" }
  },
  {
    name: "A. R. Rahman",
    role: "The Mozart of Madras",
    photo: "arr.jpg",
    a: "#ffd60a", b: "#ff7a1a", r: "4deg", ink: "#1b0836",
    genre: "World Fusion & Sufi",
    slot: "Main Stage · 11:00 PM",
    bio: "Two-time Academy Award winner whose timeless soundscapes fuse Indian classical traditions with orchestral grandeur and futuristic electronics.",
    song: { title: "Munbe Vaa", sub: "Sillunu Oru Kaadhal · A. R. Rahman", file: "songs/arr.m4a" }
  },
  {
    name: "Vijay Antony",
    role: "Music Maverick",
    photo: "vijay.jpg",
    a: "#ff2d95", b: "#7a0bc0", r: "-5deg", ink: "#fff",
    genre: "High-Energy Kuthu",
    slot: "Main Stage · 9:30 PM",
    bio: "Hit composer and performer famous for foot-tapping rhythms, experimental beats, and crowd-favorite dance numbers that turn every arena into a party.",
    song: { title: "Mascara", sub: "Salim · Vijay Antony", file: "songs/vijay_mascara.m4a", startAt: 1.75 }
  },
  {
    name: "Harris Jayaraj",
    role: "Melody Master",
    photo: "harris.jpg",
    a: "#00d68f", b: "#1de2ff", r: "3deg", ink: "#06231f",
    genre: "Lush Romantic Pop",
    slot: "Main Stage · 7:30 PM",
    bio: "Celebrated for crystal-clear production, acoustic guitars, and breezy melodies that defined an entire era of Tamil romantic classics.",
    song: { title: "Nenjukkul Peidhidum", sub: "Vaaranam Aayiram · Harris Jayaraj", file: "songs/harris.m4a" }
  },
  {
    name: "Paal Dappa",
    role: "Street Beat Sensation",
    photo: "paal.jpg",
    a: "#ff7a1a", b: "#ff2d95", r: "-3deg", ink: "#fff",
    genre: "Tamil Hip-Hop & Trap",
    slot: "Main Stage · 6:30 PM",
    bio: "Bringing Chennai street culture and razor-sharp Tamil rap flows to the big stage with bass-heavy trap grooves and raw charisma.",
    song: { title: "Kaathu Mela", sub: "Think Indie · Paal Dabba & ofRO", file: "songs/paal.m4a" }
  },
  {
    name: "Asal Kolaru",
    role: "Folk Fire",
    photo: "asal.jpg",
    a: "#7a0bc0", b: "#1de2ff", r: "5deg", ink: "#fff",
    genre: "Gaana & Rap Fusion",
    slot: "Main Stage · 7:00 PM",
    bio: "Fusing Chennai Gaana roots with modern hip-hop energy, Asal Kolaru delivers high-octane storytelling and unstoppable rhythm.",
    song: { title: "Jorthaale", sub: "Asal Kolaar & ofRO", file: "songs/asal.m4a" }
  },
  {
    name: "Hariharan",
    role: "The Golden Voice",
    photo: "hariharan.jpg",
    a: "#ffd60a", b: "#ff2d95", r: "-4deg", ink: "#1b0836",
    genre: "Classical & Melody",
    slot: "Main Stage · 8:00 PM",
    bio: "A legendary vocal maestro whose effortless classical improvisations and soulful timbre have graced some of Tamil music's greatest masterpieces.",
    song: { title: "Pachai Nirame", sub: "Alaipayuthey · Hariharan", file: "songs/hariharan.m4a" }
  },
  {
    name: "Sid Sriram",
    role: "Soulful Sensation",
    photo: "sid.jpg",
    a: "#5b2bff", b: "#ff7a1a", r: "3deg", ink: "#fff",
    genre: "R&B & Carnatic Soul",
    slot: "Main Stage · 8:30 PM",
    bio: "Blending Carnatic vocal nuances with contemporary R&B emotion, Sid Sriram creates soaring live moments that give audiences goosebumps.",
    song: { title: "Thalli Pogathey", sub: "Achcham Yenbadhu Madamaiyada · Sid Sriram", file: "songs/sid.m4a" }
  },
  {
    name: "D. Imman",
    role: "Hit Machine",
    photo: "imman.jpg",
    a: "#1de2ff", b: "#00d68f", r: "-3deg", ink: "#06231f",
    genre: "Folk & Orchestral",
    slot: "Main Stage · 9:50 PM",
    bio: "National Award-winning composer celebrated for rich folk percussion, heartfelt melodies, and celebratory anthems that unite every generation.",
    song: { title: "Kannaana Kanney", sub: "Viswasam · D. Imman", file: "songs/imman.m4a", startAt: 0.75 }
  },
  {
    name: "Shweta Mohan",
    role: "Voice of Velvet",
    photo: "shweta.jpg",
    a: "#ff2d95", b: "#ffd60a", r: "4deg", ink: "#1b0836",
    genre: "Melodic Playback",
    slot: "Main Stage · 7:50 PM",
    bio: "One of South India's most beloved playback singers, captivating listeners with crystalline vocals and expressive, heartwarming performances.",
    song: { title: "Vaa Vaathi", sub: "Vaathi · Shweta Mohan", file: "songs/shweta.m4a" }
  },
  {
    name: "Hip Hop Aadhi",
    role: "Hiphop Tamizha",
    photo: "aadhi.jpg",
    a: "#ffd60a", b: "#5b2bff", r: "-3deg", ink: "#fff",
    genre: "Tamil Hip-Hop & Anthem",
    slot: "Main Stage · 8:45 PM",
    bio: "Pioneer of independent Tamil hip-hop and blockbuster composer known for electrifying live shows, motivational anthems, and massive youth following.",
    song: { title: "Vaadi Pulla Vaadi", sub: "Meesaya Murukku · Hiphop Tamizha", file: "songs/aadhi_vaadi.m4a" }
  },
  {
    name: "Ilaiyaraaja",
    role: "Isaignani · The Maestro",
    photo: "ilayaraja.jpg",
    a: "#ff7a1a", b: "#7a0bc0", r: "4deg", ink: "#fff",
    genre: "Classic & Symphonic",
    slot: "Main Stage · 10:40 PM",
    bio: "The legendary maestro who revolutionized Indian film music with timeless melodies, orchestral brilliance, and soulful Tamil folk fusion.",
    song: { title: "Raja Raja Chozhan", sub: "Rettai Vaal Kuruvi · Ilaiyaraaja", file: "songs/ilaya_raja.m4a" }
  },
  {
    name: "G. V. Prakash Kumar",
    role: "Melody & Mass Hitmaker",
    photo: "gvprakash.jpg",
    a: "#00d68f", b: "#5b2bff", r: "-4deg", ink: "#fff",
    genre: "Romantic & Folk Beats",
    slot: "Main Stage · 8:15 PM",
    bio: "National Award-winning composer and actor celebrated for soul-stirring melodies, raw folk rhythms, and chart-topping youth anthems.",
    song: { title: "Pookkal Pookkum", sub: "Madharasapattinam · G. V. Prakash Kumar", file: "songs/gv_pookkal.m4a" }
  }
];

function initials(name) {
  return name.replace(/\./g, "").split(" ").map(function (w) { return w[0]; }).slice(0, 2).join("");
}

// ---------- Real Audio Player (plays each artist's song) ----------
var player = new Audio();
player.preload = "auto";
var isPlaying = false;
var currentArtistIndex = -1;

function updatePlayerUI() {
  var playIcon = document.getElementById("play-icon");
  var eq = document.getElementById("modal-eq");
  if (playIcon) playIcon.innerHTML = isPlaying ? "&#9646;&#9646;" : "&#9654;";
  if (eq) {
    if (isPlaying) eq.classList.add("playing");
    else eq.classList.remove("playing");
  }
}

player.addEventListener("play", function () { isPlaying = true; updatePlayerUI(); });
player.addEventListener("pause", function () { isPlaying = false; updatePlayerUI(); });
player.addEventListener("ended", function () { isPlaying = false; updatePlayerUI(); });

function stopSong() {
  player.onloadedmetadata = null;
  player.pause();
  player.currentTime = 0;
  isPlaying = false;
  updatePlayerUI();
}

function startSong(artist) {
  var track = artist.song;
  document.getElementById("modal-song-title").textContent = track.title;
  document.getElementById("modal-song-sub").textContent = track.sub;

  stopSong();
  var offset = track.startAt || 0;
  player.src = track.file;
  if (offset > 0) {
    player.onloadedmetadata = function () {
      player.onloadedmetadata = null;
      try { player.currentTime = offset; } catch (e) {}
    };
  }
  var playPromise = player.play();
  if (playPromise && typeof playPromise.catch === "function") {
    playPromise.catch(function () {
      isPlaying = false;
      updatePlayerUI();
    });
  }
}

// ---------- Render Artists Collage & Modal ----------
var collage = document.getElementById("collage");
var modal = document.getElementById("artist-modal");

function openArtistModal(index) {
  if (!modal) return;
  currentArtistIndex = (index + artists.length) % artists.length;
  var a = artists[currentArtistIndex];

  var card = document.getElementById("modal-card");
  card.style.setProperty("--modal-a", a.a);
  card.style.setProperty("--modal-b", a.b);

  var photoEl = document.getElementById("modal-photo");
  photoEl.innerHTML = initials(a.name) +
    '<img src="images/' + a.photo + '" alt="' + a.name + '" onerror="this.remove()">';

  document.getElementById("modal-genre").textContent = a.genre;
  document.getElementById("modal-name").textContent = a.name;
  document.getElementById("modal-role").textContent = a.role;
  document.getElementById("modal-slot").textContent = a.slot;
  document.getElementById("modal-bio").textContent = a.bio;

  modal.classList.remove("hidden");
  document.body.style.overflow = "hidden";
  startSong(a);
}

function closeArtistModal() {
  if (!modal) return;
  modal.classList.add("hidden");
  document.body.style.overflow = "";
  stopSong();
}

if (collage) {
  artists.forEach(function (a, index) {
    var card = document.createElement("div");
    card.className = "artist";
    card.setAttribute("role", "button");
    card.setAttribute("tabindex", "0");
    card.setAttribute("aria-label", "View details and play song for " + a.name);
    card.style.setProperty("--a", a.a);
    card.style.setProperty("--b", a.b);
    card.style.setProperty("--r", a.r);
    card.style.setProperty("--ink", a.ink);
    card.style.setProperty("--m", (index % 2 ? "30px -14px -10px 0" : "-10px 0 20px -14px"));
    card.innerHTML =
      '<div class="no">' + (index + 1) + '</div><div class="shape"></div>' +
      '<div class="photo">' + initials(a.name) +
      '<img src="images/' + a.photo + '" alt="' + a.name + '" onerror="this.remove()"></div>' +
      '<h3>' + a.name + '</h3><p>' + a.role + '</p>' +
      '<div class="tap-hint">&#9654; Tap for details &amp; song</div>';

    card.addEventListener("click", function () { openArtistModal(index); });
    card.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openArtistModal(index);
      }
    });
    collage.appendChild(card);
  });
}

if (modal) {
  document.getElementById("modal-close").onclick = closeArtistModal;
  document.getElementById("modal-backdrop").onclick = closeArtistModal;
  document.getElementById("modal-prev").onclick = function () { openArtistModal(currentArtistIndex - 1); };
  document.getElementById("modal-next").onclick = function () { openArtistModal(currentArtistIndex + 1); };
  document.getElementById("modal-play-btn").onclick = function () {
    if (isPlaying) {
      player.pause();
    } else if (currentArtistIndex >= 0) {
      if (player.src) player.play();
      else startSong(artists[currentArtistIndex]);
    }
  };
  document.addEventListener("keydown", function (e) {
    if (modal.classList.contains("hidden")) return;
    if (e.key === "Escape") closeArtistModal();
    else if (e.key === "ArrowLeft") openArtistModal(currentArtistIndex - 1);
    else if (e.key === "ArrowRight") openArtistModal(currentArtistIndex + 1);
  });
}

// ---------- Registration form ----------
var form = document.getElementById("reg-form");
if (form) {
  var typeEl = document.getElementById("type");
  var qtyEl = document.getElementById("qty");
  function updateTotal() {
    var qty = parseInt(qtyEl.value) || 0;
    document.getElementById("total").textContent = (parseInt(typeEl.value) * qty).toLocaleString("en-IN");
  }
  typeEl.onchange = updateTotal;
  qtyEl.oninput = updateTotal;

  function setError(id, msg) { document.getElementById("err-" + id).textContent = msg; return msg === ""; }

  form.onsubmit = function (e) {
    e.preventDefault();
    var name = document.getElementById("name").value.trim();
    var email = document.getElementById("email").value.trim();
    var phone = document.getElementById("phone").value.trim();
    var qty = parseInt(qtyEl.value);

    var ok1 = setError("name", name.length < 3 ? "Enter your full name (at least 3 letters)." : "");
    var ok2 = setError("email", /^\S+@\S+\.\S+$/.test(email) ? "" : "Enter a valid email, like you@example.com.");
    var ok3 = setError("phone", /^[6-9]\d{9}$/.test(phone) ? "" : "Enter a 10-digit mobile number starting with 6-9.");
    var ok4 = setError("qty", qty >= 1 && qty <= 10 ? "" : "Choose between 1 and 10 tickets.");
    if (!(ok1 && ok2 && ok3 && ok4)) return;

    var id = "IV26-" + Math.floor(10000 + Math.random() * 90000);
    var typeName = typeEl.options[typeEl.selectedIndex].text.split(" –")[0];
    var total = document.getElementById("total").textContent;

    // Save the booking in the browser (localStorage)
    var bookings = JSON.parse(localStorage.getItem("isaiBookings") || "[]");
    bookings.push({ id: id, name: name, email: email, phone: phone, type: typeName, qty: qty, total: total });
    localStorage.setItem("isaiBookings", JSON.stringify(bookings));

    document.getElementById("ticket-msg").textContent =
      name + ", your " + qty + " " + typeName + " ticket(s) are booked. Total paid: ₹" + total + ".";
    document.getElementById("ticket-id").textContent = id;
    form.classList.add("hidden");
    document.getElementById("ticket").classList.remove("hidden");
  };
}
