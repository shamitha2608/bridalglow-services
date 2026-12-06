
const artists = [
  { id: 1, name: "Priya Makeup Studio", category: "Makeup", location: "Chennai", rating: 4.9, price: 15000, experience: "8 years",
    phone: "+91 90000 10001", email: "priya@bridalglow.in", availableDays: ["Mon", "Wed", "Fri", "Sat", "Sun"], duration: "3–4 hours per look",
    image: "images/priya.jpg", portfolio: ["images/priya1.jpg", "images/priya2.jpg"],
    description: "Professional bridal makeup artist known for natural, long-lasting HD looks.",
    packages: ["Basic Bridal - ₹15,000", "HD Bridal - ₹22,000", "Airbrush Bridal - ₹30,000"] },

  { id: 2, name: "Blush & Bloom by Nisha", category: "Makeup", location: "Mumbai", rating: 4.7, price: 12000, experience: "5 years",
    phone: "+91 90000 10002", email: "nisha@bridalglow.in", availableDays: ["Tue", "Thu", "Sat", "Sun"], duration: "2–3 hours per look",
    image: "images/nisha.jpg", portfolio: ["images/nisha1.jpg", "images/nisha2.jpg"],
    description: "Soft glam and party makeup for brides and bridesmaids.",
    packages: ["Party Makeup - ₹12,000", "Bridal Makeup - ₹20,000"] },

  { id: 3, name: "Mehndi Magic by Anjali", category: "Mehndi", location: "Delhi", rating: 4.8, price: 3000, experience: "6 years",
    phone: "+91 90000 10003", email: "anjali@bridalglow.in", availableDays: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat"], duration: "2–6 hours",
    image: "images/anjali.jpg", portfolio: ["images/anjali1.jpg", "images/anjali2.jpg"],
    description: "Expert in intricate bridal and Arabic mehndi designs.",
    packages: ["Hands only - ₹3,000", "Hands + Feet - ₹6,000", "Full Bridal - ₹12,000"] },

  { id: 4, name: "Henna Hues by Fatima", category: "Mehndi", location: "Chennai", rating: 4.9, price: 2500, experience: "9 years",
    phone: "+91 90000 10004", email: "fatima@bridalglow.in", availableDays: ["Wed", "Thu", "Fri", "Sat", "Sun"], duration: "2–5 hours",
    image: "images/fatima.jpg", portfolio: ["images/fatima1.jpg", "images/fatima2.jpg"],
    description: "Glitter and Indo-Arabic bridal mehndi specialist.",
    packages: ["Hands only - ₹2,500", "Full Bridal - ₹10,000"] },

  { id: 5, name: "Candid Moments by Arjun", category: "Photography", location: "Bangalore", rating: 4.7, price: 40000, experience: "10 years",
    phone: "+91 90000 10005", email: "arjun@bridalglow.in", availableDays: ["Fri", "Sat", "Sun"], duration: "Full day coverage",
    image: "images/arjun.jpg", portfolio: ["images/arjun1.jpg", "images/arjun2.jpg"],
    description: "Candid wedding photography and cinematic videos.",
    packages: ["Pre-wedding Shoot - ₹40,000", "Wedding Day - ₹75,000", "Full Package - ₹1,20,000"] },

  { id: 6, name: "Lens & Love Studio", category: "Photography", location: "Mumbai", rating: 4.6, price: 35000, experience: "6 years",
    phone: "+91 90000 10006", email: "lens@bridalglow.in", availableDays: ["Thu", "Fri", "Sat", "Sun"], duration: "Full day coverage",
    image: "images/lens.jpg", portfolio: ["images/lens1.jpg", "images/lens2.jpg"],
    description: "Traditional and candid photography with drone coverage.",
    packages: ["Wedding Day - ₹35,000", "Wedding + Reception - ₹60,000"] },

  { id: 7, name: "Royal Drapes by Meera", category: "Bridal Wear", location: "Mumbai", rating: 4.6, price: 8000, experience: "5 years",
    phone: "+91 90000 10007", email: "meera@bridalglow.in", availableDays: ["Mon", "Wed", "Fri", "Sat"], duration: "1–2 hours",
    image: "images/meera.jpg", portfolio: ["images/meera1.jpg", "images/meera2.jpg"],
    description: "Saree draping and lehenga styling for every tradition.",
    packages: ["Draping - ₹8,000", "Draping + Accessories - ₹14,000"] },

  { id: 8, name: "Silk Stories by Lakshmi", category: "Bridal Wear", location: "Chennai", rating: 4.8, price: 10000, experience: "12 years",
    phone: "+91 90000 10008", email: "lakshmi@bridalglow.in", availableDays: ["Tue", "Thu", "Sat", "Sun"], duration: "1–2 hours",
    image: "images/lakshmi.jpg", portfolio: ["images/lakshmi1.jpg", "images/lakshmi2.jpg"],
    description: "Kanjeevaram silk saree draping and temple jewellery styling.",
    packages: ["Saree Draping - ₹10,000", "Draping + Jewellery - ₹18,000"] },

  { id: 9, name: "Glam Hair by Kavya", category: "Hair Styling", location: "Chennai", rating: 4.5, price: 5000, experience: "4 years",
    phone: "+91 90000 10009", email: "kavya@bridalglow.in", availableDays: ["Mon", "Tue", "Fri", "Sat", "Sun"], duration: "1–2 hours",
    image: "images/kavya.jpg", portfolio: ["images/kavya1.jpg", "images/kavya2.jpg"],
    description: "Bridal buns, braids and floral hairstyles.",
    packages: ["Simple Bun - ₹5,000", "Bridal Braid with Flowers - ₹9,000"] },

  { id: 10, name: "Tresses by Riya", category: "Hair Styling", location: "Delhi", rating: 4.6, price: 4500, experience: "3 years",
    phone: "+91 90000 10010", email: "riya@bridalglow.in", availableDays: ["Wed", "Thu", "Sat", "Sun"], duration: "1–2 hours",
    image: "images/riya.jpg", portfolio: ["images/riya1.jpg", "images/riya2.jpg"],
    description: "Modern bridal hairstyles, curls and hair accessories.",
    packages: ["Curls & Waves - ₹4,500", "Bridal Updo - ₹8,000"] },

  { id: 11, name: "Glow Skin Clinic", category: "Skincare", location: "Bangalore", rating: 4.8, price: 4000, experience: "7 years",
    phone: "+91 90000 10011", email: "glow@bridalglow.in", availableDays: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat"], duration: "1 hour per session",
    image: "images/glow.jpg", portfolio: ["images/glow1.jpg", "images/glow2.jpg"],
    description: "Pre-bridal facials and glow treatments.",
    packages: ["Single Facial - ₹4,000", "1-Month Glow Plan - ₹18,000"] },

  { id: 12, name: "Radiance Bridal Spa", category: "Skincare", location: "Chennai", rating: 4.7, price: 3500, experience: "6 years",
    phone: "+91 90000 10012", email: "radiance@bridalglow.in", availableDays: ["Tue", "Wed", "Thu", "Fri", "Sat", "Sun"], duration: "1–2 hours per session",
    image: "images/radiance.jpg", portfolio: ["images/radiance1.jpg", "images/radiance2.jpg"],
    description: "Relaxing pre-bridal spa, body polishing and skin care.",
    packages: ["Facial + Cleanup - ₹3,500", "Full Pre-Bridal Spa - ₹15,000"] }
];


let reviews = JSON.parse(localStorage.getItem("reviews")) || [
  { artistId: 1,  user: "Divya",   rating: 5, comment: "My makeup lasted the whole day and looked flawless in photos!" },
  { artistId: 2,  user: "Pooja",   rating: 4, comment: "Soft glam look was exactly what I wanted for my engagement." },
  { artistId: 3,  user: "Sneha",   rating: 5, comment: "Beautiful, detailed mehndi. The colour came out really dark!" },
  { artistId: 4,  user: "Aisha",   rating: 5, comment: "Loved the Indo-Arabic design, so neat and quick." },
  { artistId: 5,  user: "Ramya",   rating: 4, comment: "Lovely candid shots, delivered on time." },
  { artistId: 6,  user: "Karthik", rating: 5, comment: "The drone shots of our wedding were amazing." },
  { artistId: 7,  user: "Nandini", rating: 5, comment: "My saree draping was perfect and stayed in place all day." },
  { artistId: 8,  user: "Swathi",  rating: 5, comment: "Her Kanjeevaram draping and temple jewellery styling were stunning." },
  { artistId: 9,  user: "Harini",  rating: 4, comment: "Bridal braid with flowers looked beautiful and lasted till night." },
  { artistId: 10, user: "Meghna",  rating: 5, comment: "Perfect curls for my reception, very professional." },
  { artistId: 11, user: "Ishita",  rating: 5, comment: "My skin was glowing by the wedding day after the 1-month plan." },
  { artistId: 12, user: "Tanvi",   rating: 4, comment: "Very relaxing spa session and my skin felt so fresh." }
];
let bookings = JSON.parse(localStorage.getItem("bookings")) || [];
let favorites = JSON.parse(localStorage.getItem("favorites")) || [];
let currentUser = JSON.parse(localStorage.getItem("user")) || null;

// Connect JavaScript to the two Bootstrap popups
const artistModal = new bootstrap.Modal(document.getElementById("artistModal"));
const loginModal = new bootstrap.Modal(document.getElementById("loginModal"));
const imageModal = new bootstrap.Modal(document.getElementById("imageModal"));
// Save everything into localStorage (JSON.stringify turns arrays into text)
function saveData() {
  localStorage.setItem("bookings", JSON.stringify(bookings));
  localStorage.setItem("reviews", JSON.stringify(reviews));
  localStorage.setItem("favorites", JSON.stringify(favorites));
}
// ================= 2. ARTIST CARDS =================
function renderArtists(list) {
  const container = document.getElementById("artist-list");

  if (list.length === 0) {
    container.innerHTML = `
  <div class="text-center py-5 no-results">
    <i class="fa-regular fa-face-frown"></i>
    <h5 class="mt-3">No artists found</h5>
    <p>Try changing your filters.</p>
  </div>`;
    return;
  }

  // .map() turns each artist into a piece of HTML. .join("") glues them together.
  // `backticks` let us insert values with ${ }
  container.innerHTML = list.map(a => `
    <div class="col-12 col-sm-6 col-lg-4">
      <div class="artist-card">
                <img src="${a.image}" alt="${a.name}" loading="lazy">
        <button class="fav-btn" onclick="toggleFavorite(${a.id})">${favorites.includes(a.id) ? '<i class="fa-solid fa-heart"></i>' : '<i class="fa-regular fa-heart"></i>'}</button>
        <div class="p-3">
          <span class="badge-cat">${a.category}</span>
          <h5 class="mt-2">${a.name}</h5>
          <p class="mb-1"><i class="fa-solid fa-location-dot"></i> ${a.location} · <i class="fa-solid fa-star"></i> ${a.rating} · ${a.experience}</p>
          <p class="price">From ₹${a.price.toLocaleString("en-IN")}</p>
          <button class="btn btn-pink w-100" onclick="openArtist(${a.id})">View &amp; Book</button>
        </div>
      </div>
    </div>
  `).join("");
}

// ================= 3. FILTERS =================
function applyFilters() {
  const category = document.getElementById("filter-category").value;
  const loc = document.getElementById("filter-location").value;
  const maxPrice = Number(document.getElementById("filter-price").value);
  const minRating = Number(document.getElementById("filter-rating").value);

  // .filter() keeps only the artists where ALL conditions are true (&& means AND)
  const result = artists.filter(a =>
    (category === "All" || a.category === category) &&
    (loc === "All" || a.location === loc) &&
    a.price <= maxPrice &&
    a.rating >= minRating
  );
  renderArtists(result);
}

// Run applyFilters whenever any dropdown changes
["filter-category", "filter-location", "filter-price", "filter-rating"].forEach(id =>
  document.getElementById(id).addEventListener("change", applyFilters)
);

// ================= 4. FAVORITES =================
function toggleFavorite(id) {
  if (favorites.includes(id)) {
    favorites = favorites.filter(f => f !== id);   // remove it
  } else {
    favorites.push(id);                            // add it
  }
  saveData();
  applyFilters();
  renderDashboard();
}
function openArtist(id) {
  const a = artists.find(x => x.id === id);
  const artistReviews = reviews.filter(r => r.artistId === id);
  const today = new Date().toISOString().split("T")[0];

  document.getElementById("modal-name").textContent = a.name;
  document.getElementById("modal-body").innerHTML = `
    <img src="${a.image}" class="img-fluid rounded mb-3" alt="${a.name}">
    <p><strong>${a.category}</strong> · <i class="fa-solid fa-location-dot"></i> ${a.location} · <i class="fa-solid fa-star"></i> ${a.rating} · ${a.experience} experience</p>
    <p>${a.description}</p>

    <div class="info-box mb-3">
      <p class="mb-1"><i class="fa-solid fa-phone"></i> <a href="tel:${a.phone}">${a.phone}</a></p>
<p class="mb-1"><i class="fa-solid fa-envelope"></i> <a href="mailto:${a.email}">${a.email}</a></p>
<p class="mb-1"><i class="fa-regular fa-calendar"></i> Available: ${a.availableDays.join(", ")}</p>
<p class="mb-0"><i class="fa-regular fa-clock"></i> Typical session: ${a.duration}</p>
    </div>

    <h6>Portfolio</h6>
    <div class="row g-2 mb-3">
      ${a.portfolio.map(img => `<div class="col-6"><img src="${img}" class="img-fluid rounded" alt="Work sample"></div>`).join("")}
    </div>

    <h6>Book an Appointment</h6>
    <form id="booking-form" class="mb-4">
      <label class="form-label">Package</label>
      <select id="book-package" class="form-select mb-2">
        ${a.packages.map(p => `<option>${p}</option>`).join("")}
      </select>

      <label class="form-label">Date</label>
      <input type="date" id="book-date" class="form-control mb-2" min="${today}" required>

      <label class="form-label">Start time</label>
      <input type="time" id="book-time" class="form-control mb-2" required>

      <label class="form-label">How long do you need them?</label>
      <select id="book-duration" class="form-select mb-3">
        <option>Single session</option>
        <option>Half day (4 hrs)</option>
        <option>Full day (8 hrs)</option>
        <option>2 days (Engagement + Wedding)</option>
        <option>3 days (Full wedding)</option>
      </select>

      <button type="submit" class="btn btn-pink w-100">Confirm Booking</button>
    </form>

    <h6>Reviews (${artistReviews.length})</h6>
    ${artistReviews.map(r => `
      <div class="review-box">
        <strong>${r.user}</strong> ${"⭐".repeat(r.rating)}
        <p class="mb-0">${r.comment}</p>
      </div>`).join("") || "<p>No reviews yet.</p>"}

    <form id="review-form" class="mt-3">
      <select id="review-rating" class="form-select mb-2">
        <option value="5">⭐⭐⭐⭐⭐</option>
        <option value="4">⭐⭐⭐⭐</option>
        <option value="3">⭐⭐⭐</option>
        <option value="2">⭐⭐</option>
        <option value="1">⭐</option>
      </select>
      <textarea id="review-text" class="form-control mb-2" placeholder="Write your review" required></textarea>
      <button type="submit" class="btn btn-outline-secondary w-100">Post Review</button>
    </form>
  `;

  document.getElementById("booking-form").addEventListener("submit", e => { e.preventDefault(); bookArtist(a); });
  document.getElementById("review-form").addEventListener("submit", e => { e.preventDefault(); addReview(a); });

  artistModal.show();
}
function bookArtist(a) {
  if (!currentUser) {
    alert("Please login first (top-right Login button) to book!");
    return;
  }

  const date = document.getElementById("book-date").value;

  // Which weekday is the chosen date? (e.g. "Mon")
  const dayName = new Date(date).toLocaleDateString("en-US", { weekday: "short" });

  // Check 1: does the artist work on that day?
  if (!a.availableDays.includes(dayName)) {
    alert(`Sorry, ${a.name} is not available on ${dayName}. Available days: ${a.availableDays.join(", ")}`);
    return;
  }

  // Check 2: is the artist already booked on that date?
  if (bookings.some(b => b.artistId === a.id && b.date === date)) {
    alert(`${a.name} is already booked on ${date}. Please choose another date.`);
    return;
  }

  const booking = {
    id: Date.now(),
    artistId: a.id,
    artistName: a.name,
    package: document.getElementById("book-package").value,
    date: date,
    time: document.getElementById("book-time").value,
    duration: document.getElementById("book-duration").value,
    status: "Confirmed"
  };
  bookings.push(booking);
  saveData();
  renderDashboard();
  artistModal.hide();
  alert(`Booking confirmed with ${a.name} on ${booking.date} at ${booking.time} (${booking.duration})!`);
}


function cancelBooking(id) {
  bookings = bookings.filter(b => b.id !== id);
  saveData();
  renderDashboard();
}

// ================= 7. REVIEWS =================
function addReview(a) {
  reviews.push({
    artistId: a.id,
    user: currentUser ? currentUser.name : "Guest",
    rating: Number(document.getElementById("review-rating").value),
    comment: document.getElementById("review-text").value
  });
  saveData();
  renderReviews();
  openArtist(a.id);   // reopen to show the new review
}

function renderReviews() {
  // .slice(-6) = last 6 reviews, .reverse() = newest first
  document.getElementById("review-list").innerHTML = reviews.slice(-6).reverse().map(r => {
    const a = artists.find(x => x.id === r.artistId);
    return `
      <div class="col-md-4">
        <div class="review-box h-100">
          <p>"${r.comment}"</p>
          <strong>— ${r.user}</strong> ${"⭐".repeat(r.rating)}
          <p class="small text-muted mb-0">for ${a.name}</p>
        </div>
      </div>`;
  }).join("");
}
// ================= 8. PORTFOLIO GALLERY =================
function renderPortfolio() {
  // keep the artist's id with each photo, so we know whose work it is
  const allWork = artists.flatMap(a => a.portfolio.map(img => ({ img: img, name: a.name, id: a.id })));
  document.getElementById("portfolio-list").innerHTML = allWork.map(w => `
    <div class="col-6 col-md-3">
      <div class="portfolio-item" onclick="openImage('${w.img}', ${w.id})">
                <img src="${w.img}" alt="Work by ${w.name}" loading="lazy">
        <div class="overlay">${w.name}</div>
      </div>
    </div>`).join("");
}

// Show the big photo, with a button to open that artist
function openImage(img, id) {
  const a = artists.find(x => x.id === id);
  document.getElementById("big-image").src = img;
  document.getElementById("image-artist").textContent = `${a.name} · ${a.category}`;

  document.getElementById("image-view-btn").onclick = () => {
    // wait until the image popup is fully closed, then open the artist popup
    document.getElementById("imageModal").addEventListener("hidden.bs.modal", () => openArtist(id), { once: true });
    imageModal.hide();
  };
  imageModal.show();
}

// ================= 9. LOGIN (simulated) =================
function openLogin() {
  if (currentUser) {
    window.location.hash = "#dashboard";   // already logged in: go to dashboard
    return;
  }
  loginModal.show();
}

document.getElementById("login-form").addEventListener("submit", e => {
  e.preventDefault();
  currentUser = {
    name: document.getElementById("login-name").value,
    email: document.getElementById("login-email").value
  };
  localStorage.setItem("user", JSON.stringify(currentUser));
  loginModal.hide();
  updateLoginButton();
  renderDashboard();
});

function updateLoginButton() {
  document.getElementById("login-btn").textContent = currentUser ? `Hi, ${currentUser.name}` : "Login";
}

function logout() {
  currentUser = null;
  localStorage.removeItem("user");
  updateLoginButton();
  renderDashboard();
}

// ================= 10. DASHBOARD =================
function renderDashboard() {
  const box = document.getElementById("booking-list");
  if (!currentUser) {
    box.innerHTML = `<p class="text-center">Please login to see your bookings.</p>`;
    return;
  }
  const favArtists = artists.filter(a => favorites.includes(a.id));

  box.innerHTML = `
    <h5>Welcome, ${currentUser.name}</h5>
    <p class="text-muted">${currentUser.email}</p>

    <h6 class="mt-4">My Bookings (${bookings.length})</h6>
    ${bookings.length === 0 ? "<p>No bookings yet.</p>" : bookings.map(b => `
      <div class="booking-item">
                <div><strong>${b.artistName}</strong><br>${b.package}<br><i class="fa-regular fa-calendar"></i> ${b.date} at ${b.time}<br><i class="fa-regular fa-clock"></i> ${b.duration}</div>
        <div>
          <span class="badge bg-success">${b.status}</span>
          <button class="btn btn-sm btn-outline-danger ms-2" onclick="cancelBooking(${b.id})">Cancel</button>
        </div>
      </div>`).join("")}

    <h6 class="mt-4">My Favorites <i class="fa-solid fa-heart"></i></h6>
    ${favArtists.length === 0 ? "<p>No favorites yet.</p>" : favArtists.map(a => `<span class="badge-cat me-2">${a.name}</span>`).join("")}

    <div class="mt-4"><button class="btn btn-outline-secondary" onclick="logout()">Logout</button></div>
  `;
}

// ================= 11. DARK MODE =================
function toggleDark() {
  document.body.classList.toggle("dark");   // adds "dark" class if missing, removes if present
}
// Clicking a service card: set the category filter and scroll to artists
function showCategory(cat) {
  document.getElementById("filter-category").value = cat;
  applyFilters();
  document.getElementById("artists").scrollIntoView({ behavior: "smooth" });
}
// ================= 12. START: draw everything when page loads =================
renderArtists(artists);
renderPortfolio();
renderReviews();
renderDashboard();
updateLoginButton();
