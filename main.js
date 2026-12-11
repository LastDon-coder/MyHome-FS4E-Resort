const roomImages = {
  "Overwater Villa": [
    { src: "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&w=1000&q=80", alt: "Aerial view of a tropical island framed by turquoise lagoon" },
    { src: "https://images.unsplash.com/photo-1519046904884-53103b34b206?auto=format&fit=crop&w=1000&q=80", alt: "Turquoise water beside a tropical island" },
    { src: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=1000&q=80", alt: "A peaceful resort pool surrounded by palms" },
  ],
  "Garden Hideaway": [
    { src: "https://images.unsplash.com/photo-1518509562904-e7ef99cdcc86?auto=format&fit=crop&w=1000&q=80", alt: "Palm-lined tropical coastline seen from above" },
    { src: "https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=1000&q=80", alt: "Gentle waves rolling onto a tropical shoreline" },
    { src: "https://images.unsplash.com/photo-1540541338287-41700207dee6?auto=format&fit=crop&w=1000&q=80", alt: "A quiet resort pool among tropical palms" },
  ],
  "Two-Bedroom Residence": [
    { src: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1000&q=80", alt: "Spacious, light-filled villa living room" },
    { src: "https://images.unsplash.com/photo-1519046904884-53103b34b206?auto=format&fit=crop&w=1000&q=80", alt: "Turquoise water beside a tropical island" },
    { src: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=1000&q=80", alt: "Tropical resort pool and palm-framed views" },
  ],
};

document.querySelectorAll("[data-room-slider]").forEach((slider) => {
  const roomName = slider.querySelector(".slider-prev")?.getAttribute("aria-label")?.replace(/^Previous | image$/g, "");
  const images = roomImages[roomName];
  const image = slider.querySelector(".room-image");
  const count = slider.querySelector(".slider-count");
  let currentIndex = 0;

  if (!images || !image || !count) return;

  const showImage = (index) => {
    currentIndex = (index + images.length) % images.length;
    image.src = images[currentIndex].src;
    image.alt = images[currentIndex].alt;
    count.textContent = `${String(currentIndex + 1).padStart(2, "0")} / ${String(images.length).padStart(2, "0")}`;
  };

  slider.querySelector(".slider-prev")?.addEventListener("click", () => showImage(currentIndex - 1));
  slider.querySelector(".slider-next")?.addEventListener("click", () => showImage(currentIndex + 1));
});

const menuToggle = document.querySelector(".menu-toggle");
const primaryNav = document.querySelector(".primary-nav");

menuToggle?.addEventListener("click", () => {
  const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isExpanded));
  primaryNav?.classList.toggle("is-open", !isExpanded);
  const label = menuToggle.querySelector(".sr-only");
  if (label) label.textContent = isExpanded ? "Open navigation" : "Close navigation";
});

primaryNav?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    primaryNav.classList.remove("is-open");
    menuToggle?.setAttribute("aria-expanded", "false");
    const label = menuToggle?.querySelector(".sr-only");
    if (label) label.textContent = "Open navigation";
  });
});

const arrivalInput = document.querySelector('input[name="arrival"]');
const departureInput = document.querySelector('input[name="departure"]');

if (arrivalInput instanceof HTMLInputElement && departureInput instanceof HTMLInputElement) {
  const today = new Date();
  const todayLocal = new Date(today.getTime() - today.getTimezoneOffset() * 60_000).toISOString().slice(0, 10);
  arrivalInput.min = todayLocal;
  departureInput.min = todayLocal;

  arrivalInput.addEventListener("change", () => {
    departureInput.min = arrivalInput.value || todayLocal;
    if (departureInput.value && departureInput.value < departureInput.min) {
      departureInput.value = "";
    }
  });
}

document.querySelector("#enquiry-form")?.addEventListener("submit", (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  if (!(form instanceof HTMLFormElement) || !form.reportValidity()) return;

  const feedback = document.querySelector("#form-feedback");
  if (feedback) {
    feedback.textContent = "Thanks for dreaming up an island escape with us. This demo form isn't connected to a booking system yet; please email hello@mareacove.example to send your enquiry.";
  }
});

const yearElement = document.querySelector("#current-year");
if (yearElement) yearElement.textContent = String(new Date().getFullYear());
