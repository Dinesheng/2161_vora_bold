// IDs of each digit
const ids = ["h1", "h2", "m1", "m2", "s1", "s2"];

// ==========================
// SET STARTING TIME HERE
// ==========================
let hour = 10;
let minute = 30;
let second = 0;

// Update the display
function displayTime() {

    const h = String(hour).padStart(2, "0");
    const m = String(minute).padStart(2, "0");
    const s = String(second).padStart(2, "0");

    const time = h + m + s;

    time.split("").forEach((num, index) => {

        const digit = document.getElementById(ids[index]);

        if (digit.textContent !== num) {

            digit.textContent = num;

            digit.classList.remove("flip");
            void digit.offsetWidth;
            digit.classList.add("flip");
        }

    });

}

// Countdown
function updateClock() {

    if (hour === 0 && minute === 0 && second === 0) {
        clearInterval(timer);
        return;
    }

    second--;

    if (second < 0) {
        second = 59;
        minute--;
    }

    if (minute < 0) {
        minute = 59;
        hour--;
    }

    displayTime();

}

// Show the starting time immediately
displayTime();

// Run every second
const timer = setInterval(updateClock, 1000);