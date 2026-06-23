// IDs of each digit
const ids = ["h1", "h2", "m1", "m2", "s1", "s2"];

// Display current system time
function updateClock() {

    const now = new Date();

    const h = String(now.getHours()).padStart(2, "0");
    const m = String(now.getMinutes()).padStart(2, "0");
    const s = String(now.getSeconds()).padStart(2, "0");

    const time = h + m + s;

    time.split("").forEach((num, index) => {

        const digit = document.getElementById(ids[index]);

        if (digit.textContent !== num) {

            digit.textContent = num;

            digit.classList.remove("flip");
            void digit.offsetWidth; // Restart animation
            digit.classList.add("flip");
        }

    });

}

// Show current time immediately
updateClock();

// Update every second
setInterval(updateClock, 1000);