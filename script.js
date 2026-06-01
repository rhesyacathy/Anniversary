// ============================
// HITUNG LAMA HUBUNGAN
// ============================

const startDate = new Date("2007-06-01");

function updateCounter() {

    const now = new Date();

    const diff = now - startDate;

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));

    const years = Math.floor(days / 365);

    const months = Math.floor(days / 30);

    document.getElementById("loveCounter").innerHTML = `
        <h3>Sudah Bersama Selama 💙</h3>
        <br>
        <strong>${years} Tahun</strong><br><br>
        ${months} Bulan<br>
        ${days.toLocaleString()} Hari<br><br>
        dan masih terus bertambah...
    `;
}

updateCounter();


// ============================
// TOMBOL KEJUTAN
// ============================

const surpriseBtn = document.getElementById("surpriseBtn");
const surpriseMessage = document.getElementById("surpriseMessage");

surpriseBtn.addEventListener("click", () => {

    if (surpriseMessage.style.display === "block") {

        surpriseMessage.style.display = "none";

        surpriseBtn.innerText = "Klik Aku 💙";

    } else {

        surpriseMessage.style.display = "block";

        surpriseBtn.innerText = "Tutup Pesan 💙";

        surpriseMessage.scrollIntoView({
            behavior: "smooth"
        });

    }

});


// ============================
// EFEK HATI BERJATUHAN
// ============================

const heartsContainer = document.querySelector(".hearts");

function createHeart() {

    const heart = document.createElement("div");

    heart.classList.add("heart");

    heart.innerHTML = "💙";

    heart.style.left = Math.random() * 100 + "vw";

    heart.style.fontSize =
        Math.random() * 20 + 15 + "px";

    heart.style.animationDuration =
        Math.random() * 5 + 5 + "s";

    heartsContainer.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 10000);

}

setInterval(createHeart, 500);


// ============================
// ANIMASI SCROLL
// ============================

const sections =
    document.querySelectorAll(".section");

function revealSections() {

    sections.forEach(section => {

        const sectionTop =
            section.getBoundingClientRect().top;

        const triggerPoint =
            window.innerHeight - 120;

        if (sectionTop < triggerPoint) {

            section.classList.add("show");

        }

    });

}

window.addEventListener(
    "scroll",
    revealSections
);

revealSections();


// ============================
// EFEK FOTO GALERI
// ============================

const images =
    document.querySelectorAll(".gallery img");

images.forEach(img => {

    img.addEventListener("click", () => {

        const overlay =
            document.createElement("div");

        overlay.style.position = "fixed";
        overlay.style.top = "0";
        overlay.style.left = "0";
        overlay.style.width = "100%";
        overlay.style.height = "100%";
        overlay.style.background =
            "rgba(0,0,0,0.85)";
        overlay.style.display = "flex";
        overlay.style.justifyContent = "center";
        overlay.style.alignItems = "center";
        overlay.style.zIndex = "9999";

        const photo =
            document.createElement("img");

        photo.src = img.src;

        photo.style.maxWidth = "90%";
        photo.style.maxHeight = "90%";
        photo.style.borderRadius = "15px";

        overlay.appendChild(photo);

        document.body.appendChild(overlay);

        overlay.addEventListener("click", () => {
            overlay.remove();
        });

    });

});


// ============================
// UCAPAN ANNIVERSARY
// ============================

window.addEventListener("load", () => {

    setTimeout(() => {

        alert(
            "💙 Happy 19th Anniversary 💙\n\nUntuk Papa dan Mama,\nTerima kasih telah menjadi contoh cinta, kesabaran, dan kebersamaan selama 19 tahun.\n\nKami sayang Papa dan Mama 🤍"
        );

    }, 1000);

});