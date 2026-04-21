// Navbar scroll
const header = document.getElementById("site-header");
window.addEventListener(
  "scroll",
  () => {
    header.classList.toggle("scrolled", window.scrollY > 20);
  },
  { passive: true },
);

// Menu hamburger
const hbg = document.getElementById("hamburger");
const mob = document.getElementById("mobile-menu");
let menuOpen = false;

hbg.addEventListener("click", () => {
  menuOpen = !menuOpen;
  mob.classList.toggle("hidden");
  hbg.setAttribute("aria-expanded", menuOpen);

  // Animasi yang lebih halus dengan transisi
  const hl1 = document.getElementById("hl1");
  const hl2 = document.getElementById("hl2");
  const hl3 = document.getElementById("hl3");

  if (menuOpen) {
    hl1.style.transform = "rotate(45deg) translate(4px, 5px)";
    hl2.style.opacity = "0";
    hl3.style.transform = "rotate(-45deg) translate(4px, -5px)";
  } else {
    hl1.style.transform = "";
    hl2.style.opacity = "1";
    hl3.style.transform = "";
  }
});

function closeMenu() {
  menuOpen = false;
  mob.classList.add("hidden");
  hbg.setAttribute("aria-expanded", "false");

  // Reset animasi hamburger
  const hl1 = document.getElementById("hl1");
  const hl2 = document.getElementById("hl2");
  const hl3 = document.getElementById("hl3");

  hl1.style.transform = "";
  hl2.style.opacity = "1";
  hl3.style.transform = "";
}

// Filter kartu
function filterCards(btn, cat) {
  document.querySelectorAll(".filter-pill").forEach((p) => {
    p.classList.remove(
      "active",
      "bg-blue-600",
      "border-blue-600",
      "text-white",
    );
    p.classList.add("border-gray-300", "text-gray-800");
  });
  btn.classList.add("active", "bg-blue-600", "border-blue-600", "text-white");
  btn.classList.remove("border-gray-300", "text-gray-800");

  let shown = 0;
  document.querySelectorAll("#cards-grid .info-card").forEach((card) => {
    const visible = cat === "semua" || card.dataset.category === cat;
    if (visible) {
      card.style.display = "";
      card.style.opacity = "0";
      card.style.transform = "translateY(20px)";
      // Trigger reflow
      card.offsetHeight;
      card.style.transition = "opacity 0.3s ease-out, transform 0.3s ease-out";
      card.style.opacity = "1";
      card.style.transform = "translateY(0)";
      shown++;
    } else {
      card.style.transition = "opacity 0.3s ease-out, transform 0.3s ease-out";
      card.style.opacity = "0";
      card.style.transform = "translateY(20px)";
      setTimeout(() => {
        card.style.display = "none";
      }, 300);
    }
  });
  document.getElementById("empty-state").classList.toggle("hidden", shown > 0);
}

// Validasi form
document.getElementById("reg-form").addEventListener("submit", function (e) {
  e.preventDefault();
  let valid = true;

  // Validasi nama
  const nama = document.getElementById("nama");
  const namaErr = document.getElementById("nama-error");
  if (!nama.value.trim()) {
    namaErr.textContent = "Nama lengkap wajib diisi.";
    nama.classList.add("border-red-500");
    valid = false;
  } else {
    namaErr.textContent = "";
    nama.classList.remove("border-red-500");
  }

  // Validasi email
  const email = document.getElementById("email");
  const emailErr = document.getElementById("email-error");
  const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!email.value.trim() || !emailRe.test(email.value)) {
    emailErr.textContent = "Masukkan alamat email yang valid.";
    email.classList.add("border-red-500");
    valid = false;
  } else {
    emailErr.textContent = "";
    email.classList.remove("border-red-500");
  }

  // Validasi persetujuan
  const setuju = document.getElementById("setuju");
  const setujuErr = document.getElementById("setuju-error");
  if (!setuju.checked) {
    setujuErr.textContent = "Kamu harus menyetujui syarat penggunaan.";
    valid = false;
  } else {
    setujuErr.textContent = "";
  }

  if (valid) {
    document.getElementById("reg-form").classList.add("hidden");
    document.getElementById("form-success").classList.remove("hidden");
  }
});
