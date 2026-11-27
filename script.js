const openBtn = document.getElementById('openBtn');
const envelope = document.getElementById('envelope');
const envelopeScreen = document.getElementById('envelopeScreen');
const invitationContent = document.getElementById('invitationContent');
const bgMusic = document.getElementById('bgMusic');
const musicBtn = document.getElementById('musicBtn');
let isPlaying = false;

function updateMusicBtn() {
    if (!musicBtn) return;
    musicBtn.innerText = isPlaying ? '🎵' : '🔇';
}

// 1. Oltin uchqunlarni yaratish
function createSparkles() {
    const container = document.getElementById('particles');
    if (!container) return;
    for (let i = 0; i < 25; i++) {
        const spark = document.createElement('div');
        spark.className = 'sparkle';
        spark.style.left = Math.random() * 100 + 'vw';
        spark.style.animationDuration = (Math.random() * 5 + 5) + 's';
        spark.style.animationDelay = (Math.random() * 5) + 's';
        container.appendChild(spark);
    }
}
createSparkles();

// 2. Konvertni ochish animatsiyasi va musiqa
if (openBtn) {
    openBtn.addEventListener('click', () => {
        envelope.classList.add('open');

        if (bgMusic) {
            bgMusic.volume = 0.5;
            bgMusic.play().then(() => {
                isPlaying = true;
                updateMusicBtn();
            }).catch(() => {});
        }

        setTimeout(() => {
            envelopeScreen.classList.add('hidden');
            invitationContent.classList.add('visible');
        }, 1400);
    });
}

if (musicBtn && bgMusic) {
    musicBtn.addEventListener('click', () => {
        if (isPlaying) {
            bgMusic.pause();
            isPlaying = false;
        } else {
            bgMusic.play().catch(() => {});
            isPlaying = true;
        }
        updateMusicBtn();
    });
}

// 3. Jonli teskari sanoq (Countdown)
const weddingDate = new Date("December 25, 2026 18:00:00").getTime();

setInterval(() => {
    const now = new Date().getTime();
    const distance = weddingDate - now;
    if (distance < 0) return;

    document.getElementById("days").innerText = Math.floor(distance / (1000 * 60 * 60 * 24));
    document.getElementById("hours").innerText = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    document.getElementById("minutes").innerText = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    document.getElementById("seconds").innerText = Math.floor((distance % (1000 * 60)) / 1000);
}, 1000);

// 4. TELEFONDAN JOYLASHUVNI BOSHQARISH
const locTitle = document.getElementById('locTitle');
const locAddress = document.getElementById('locAddress');
const locMapLink = document.getElementById('locMapLink');

const editLocBtn = document.getElementById('editLocBtn');
const editModal = document.getElementById('editModal');
const closeModalBtn = document.getElementById('closeModalBtn');
const saveAndCopyBtn = document.getElementById('saveAndCopyBtn');
const copyStatus = document.getElementById('copyStatus');

const inputTitle = document.getElementById('inputTitle');
const inputAddress = document.getElementById('inputAddress');
const inputMapUrl = document.getElementById('inputMapUrl');

function loadLocationFromURL() {
    const params = new URLSearchParams(window.location.search);
    if (params.has('joy')) locTitle.innerText = params.get('joy');
    if (params.has('manzil')) locAddress.innerText = params.get('manzil');
    if (params.has('xarita')) locMapLink.href = params.get('xarita');
}
loadLocationFromURL();

editLocBtn.addEventListener('click', () => {
    inputTitle.value = locTitle.innerText;
    inputAddress.value = locAddress.innerText;
    inputMapUrl.value = locMapLink.href;
    copyStatus.innerText = '';
    editModal.classList.add('active');
});

closeModalBtn.addEventListener('click', () => {
    editModal.classList.remove('active');
});

saveAndCopyBtn.addEventListener('click', () => {
    const newTitle = inputTitle.value.trim();
    const newAddress = inputAddress.value.trim();
    const newMap = inputMapUrl.value.trim();

    if (newTitle) locTitle.innerText = newTitle;
    if (newAddress) locAddress.innerText = newAddress;
    if (newMap) locMapLink.href = newMap;

    const url = new URL(window.location.origin + window.location.pathname);
    if (newTitle) url.searchParams.set('joy', newTitle);
    if (newAddress) url.searchParams.set('manzil', newAddress);
    if (newMap) url.searchParams.set('xarita', newMap);

    window.history.replaceState({}, '', url);

    navigator.clipboard.writeText(url.toString()).then(() => {
        copyStatus.innerText = "✅ Havola nusxalandi! Endi Telegramga tashlashingiz mumkin.";
    }).catch(() => {
        copyStatus.innerText = "✅ Manzil yangilandi! Yuqoridagi brauzer havolasini nusxalab yuboring.";
    });
});