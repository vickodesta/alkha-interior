
const toggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");

toggle.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  toggle.setAttribute("aria-expanded", String(open));
  toggle.textContent = open ? "✕" : "☰";
});

nav.querySelectorAll("a").forEach(a => a.addEventListener("click", () => {
  nav.classList.remove("open");
  toggle.setAttribute("aria-expanded", "false");
  toggle.textContent = "☰";
}));

document.getElementById("year").textContent = new Date().getFullYear();

// Nomor WhatsApp resmi Alkha Interior
const whatsappNumber = "628551863118";

const message = encodeURIComponent(
  "Halo Alkha Interior, saya ingin konsultasi mengenai desain, build interior, atau renovasi."
);

document.getElementById("wa-link").href =
  `https://wa.me/${whatsappNumber}?text=${message}`;

const filterButtons = document.querySelectorAll(".filter");
const cards = document.querySelectorAll(".work-card");

filterButtons.forEach(button => button.addEventListener("click", () => {
  filterButtons.forEach(item => item.classList.remove("active"));
  button.classList.add("active");

  const category = button.dataset.filter;

  cards.forEach(card => {
    card.hidden = category !== "all" &&
      card.dataset.category !== category;
  });
}));
