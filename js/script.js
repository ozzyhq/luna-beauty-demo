
// ============================
// MOBİL MENÜ
// ============================

const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");

function closeMenu() {
    navMenu.classList.remove("active");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.textContent = "☰";
}

menuToggle.addEventListener("click", () => {

    const isOpen = navMenu.classList.toggle("active");

    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.textContent = isOpen ? "✕" : "☰";

});

document.querySelectorAll("#navMenu a").forEach(link => {

    link.addEventListener("click", closeMenu);

});


// ============================
// RANDEVU AYARLARI
// ============================

// Gerçek müşterinin WhatsApp numarası buraya yazılacak.
// Ülke koduyla, boşluksuz ve + işareti olmadan.
// Örnek format: 905XXXXXXXXX
const salonPhone = "";

// Müşterinin kaç gün sonrasına kadar randevu alabileceği
const maxBookingDays = 30;

const bookingForm = document.getElementById("bookingForm");
const nameInput = document.getElementById("name");
const serviceSelect = document.getElementById("service");
const dateInput = document.getElementById("date");
const timeInput = document.getElementById("time");
const formMessage = document.getElementById("formMessage");


// ============================
// TARİH SINIRLANDIRMASI
// ============================

function formatLocalDate(date) {

    const year = date.getFullYear();

    const month = String(
        date.getMonth() + 1
    ).padStart(2, "0");

    const day = String(
        date.getDate()
    ).padStart(2, "0");

    return `${year}-${month}-${day}`;

}

const today = new Date();

const maxDate = new Date();
maxDate.setDate(maxDate.getDate() + maxBookingDays);

dateInput.min = formatLocalDate(today);
dateInput.max = formatLocalDate(maxDate);


// ============================
// HİZMET KARTLARI
// ============================

const serviceCards = document.querySelectorAll(".service-card");
const bookingSection = document.getElementById("randevu");

serviceCards.forEach(card => {

    card.addEventListener("click", () => {

        const selectedService = card.dataset.service;

        serviceSelect.value = selectedService;

        const reducedMotion = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches;

        bookingSection.scrollIntoView({
            behavior: reducedMotion ? "auto" : "smooth"
        });

        serviceSelect.focus({
            preventScroll: true
        });

    });

});


// ============================
// WHATSAPP RANDEVU SİSTEMİ
// ============================

bookingForm.addEventListener("submit", event => {

    event.preventDefault();

    formMessage.textContent = "";

    const name = nameInput.value.trim();
    const service = serviceSelect.value;
    const date = dateInput.value;
    const time = timeInput.value;

    if (!name) {

        nameInput.focus();

        formMessage.textContent = "Lütfen adınızı giriniz.";

        return;

    }

    if (!bookingForm.reportValidity()) {

        return;

    }

    if (
        date < dateInput.min ||
        date > dateInput.max
    ) {

        formMessage.textContent =
            `Lütfen önümüzdeki ${maxBookingDays} gün içerisinde bir tarih seçiniz.`;

        dateInput.focus();

        return;

    }

    // Demo güvenliği:
    // Geçerli bir WhatsApp numarası tanımlanmadan
    // başka bir numaraya yönlendirme yapılmaz.

    if (!/^90\d{10}$/.test(salonPhone)) {

        formMessage.textContent =
            "Demo modu: Randevu sistemi hazır. İşletmenin WhatsApp numarası tanımlandığında mesaj gönderme aktif olacaktır.";

        return;

    }

    const formattedDate = date
        .split("-")
        .reverse()
        .join(".");

    const message =
        `Merhaba, Luna Beauty Studio için randevu talebim var.\n\n` +
        `Ad Soyad: ${name}\n` +
        `Hizmet: ${service}\n` +
        `Tarih: ${formattedDate}\n` +
        `Saat: ${time}\n\n` +
        `Müsaitlik durumunu öğrenebilir miyim?`;

    const whatsappURL =
        `https://wa.me/${salonPhone}?text=${encodeURIComponent(message)}`;

    window.location.assign(whatsappURL);

});
