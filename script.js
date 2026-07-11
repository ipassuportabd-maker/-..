const envelope = document.getElementById("envelope");
const viewer = document.getElementById("viewer");
const closeBtn = document.getElementById("close");

const openSound = document.getElementById("openSound");
const oceanSound = document.getElementById("oceanSound");

let isOpen = false;
let busy = false;
let oceanStarted = false; // برای اینکه صدا فقط یک بار پخش بشه

// ================================================
// ترفند: وقتی کاربر برای اولین بار کلیک کرد، صدا پخش بشه و تا ابد ادامه پیدا کنه
// ================================================
function startOceanOnce() {
    if (!oceanStarted && oceanSound) {
        oceanSound.loop = true;
        oceanSound.currentTime = 0;
        oceanSound.play().catch(() => {});
        oceanStarted = true; // دیگه دوباره پخش نمیشه
    }
}

// باز کردن پاکت
envelope.addEventListener("click", () => {
    if (busy || isOpen) return;

    busy = true;
    isOpen = true;

    // ۱. صدای دریا رو با اولین کلیک روشن کن (تا ابد ادامه داره)
    startOceanOnce();

    // ۲. صدای باز شدن پاکت
    if (openSound) {
        openSound.currentTime = 0;
        openSound.play();
    }

    envelope.classList.add("open");

    setTimeout(() => {
        viewer.classList.add("show");
        busy = false;
    }, 1000);
});

function closeViewer() {
    if (busy) return;
    busy = true;

    viewer.classList.remove("show");

    setTimeout(() => {
        envelope.classList.remove("open");
        isOpen = false;
        busy = false;
    }, 800);
}

closeBtn.addEventListener("click", closeViewer);

viewer.addEventListener("click", (e) => {
    if (e.target === viewer) {
        closeViewer();
    }
});

document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && isOpen) {
        closeViewer();
    }
});