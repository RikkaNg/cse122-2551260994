"use strict";

const clockDisplay = document.getElementById("clock-display");
const greetingBox = document.getElementById("greeting-box");

const digitImages = [];
const prevDigits = new Array(6).fill(-1);
let prevGreeting = "";

/**
 * Tạo một phần tử <img> cho chữ số hoặc dấu hai chấm với đúng kích thước pixel gốc.
 * @param {string} src
 * @param {string} alt
 * @param {number} width
 * @param {number} height
 * @returns {HTMLImageElement}
 */
function createClockImage(src, alt, width, height) {
    const img = document.createElement("img");
    img.src = src;
    img.alt = alt;
    img.width = width;
    img.height = height;
    img.decoding = "async";
    return img;
}

/**
 * Khởi tạo đúng 8 thẻ <img> (6 chữ số + 2 dấu hai chấm) một lần duy nhất.
 */
function initClockImages() {
    const fragment = document.createDocumentFragment();
    const layout = ["digit", "digit", "colon", "digit", "digit", "colon", "digit", "digit"];

    layout.forEach((slot) => {
        if (slot === "colon") {
            fragment.appendChild(createClockImage("images/haicham.gif", ":", 22, 52));
        } else {
            const img = createClockImage("images/00.gif", "0", 42, 52);
            digitImages.push(img);
            fragment.appendChild(img);
        }
    });

    clockDisplay.replaceChildren(fragment);
}

/**
 * Trả về lời chào theo giờ hiện hành của máy tính.
 * @param {number} hour
 * @returns {string}
 */
function getGreetingByHour(hour) {
    if (hour < 12) {
        return "Chào buổi sáng!";
    }
    if (hour < 18) {
        return "Chào buổi chiều!";
    }
    return "Chào buổi tối!";
}

/**
 * Tách hàng chục (Math.floor(n / 10)) và hàng đơn vị (n % 10),
 * chỉ cập nhật các chữ số thay đổi để tránh nhấp nháy và giữ nguyên GIF hai chấm.
 */
function updateClock() {
    const now = new Date();
    const hours = now.getHours();
    const minutes = now.getMinutes();
    const seconds = now.getSeconds();

    const digits = [
        Math.floor(hours / 10),
        hours % 10,
        Math.floor(minutes / 10),
        minutes % 10,
        Math.floor(seconds / 10),
        seconds % 10
    ];

    for (let i = 0; i < digits.length; i += 1) {
        if (digits[i] !== prevDigits[i]) {
            const d = digits[i];
            digitImages[i].src = `images/0${d}.gif`;
            digitImages[i].alt = String(d);
            prevDigits[i] = d;
        }
    }

    const timeText = `${digits[0]}${digits[1]}:${digits[2]}${digits[3]}:${digits[4]}${digits[5]}`;
    clockDisplay.setAttribute("aria-label", `Đồng hồ thời gian thực: ${timeText}`);

    const greeting = getGreetingByHour(hours);
    if (greeting !== prevGreeting) {
        greetingBox.textContent = greeting;
        prevGreeting = greeting;
    }
}

initClockImages();
updateClock();
setInterval(updateClock, 1000);
