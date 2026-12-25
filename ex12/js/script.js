"use strict";

const weekdayFormatter = new Intl.DateTimeFormat("vi-VN", {
    weekday: "long"
});

const displayYear = document.getElementById("display-year");
const displayMonth = document.getElementById("display-month");
const displayDay = document.getElementById("display-day");
const displayWeekday = document.getElementById("display-weekday");
const greetingEl = document.getElementById("greeting");
const formEl = document.getElementById("calendar-form");
const errorEl = document.getElementById("form-error");

const inputDay = document.getElementById("input-day");
const inputMonth = document.getElementById("input-month");
const inputYear = document.getElementById("input-year");

/**
 * Cập nhật lời chào theo giờ hiện tại của máy tính.
 */
function updateGreeting() {
    const currentHour = new Date().getHours();

    if (currentHour < 12) {
        greetingEl.textContent = "Chào buổi sáng!";
    } else if (currentHour < 18) {
        greetingEl.textContent = "Chào buổi chiều!";
    } else {
        greetingEl.textContent = "Chào buổi tối!";
    }
}

/**
 * Viết hoa chữ cái đầu cho chuỗi thứ tiếng Việt.
 * @param {string} text
 * @returns {string}
 */
function capitalizeFirst(text) {
    if (!text) {
        return "";
    }
    return text.charAt(0).toUpperCase() + text.slice(1);
}

/**
 * Kiểm tra tính hợp lệ và hiển thị tờ lịch theo ngày/tháng/năm.
 * @param {number} day
 * @param {number} month
 * @param {number} year
 * @returns {boolean}
 */
function renderCalendar(day, month, year) {
    if (
        !Number.isInteger(day) ||
        !Number.isInteger(month) ||
        !Number.isInteger(year) ||
        year < 1 ||
        year > 9999 ||
        month < 1 ||
        month > 12 ||
        day < 1 ||
        day > 31
    ) {
        errorEl.textContent = "Vui lòng nhập Ngày (1–31), Tháng (1–12) và Năm hợp lệ.";
        return false;
    }

    const date = new Date(year, month - 1, day);
    date.setFullYear(year);

    if (
        date.getFullYear() !== year ||
        date.getMonth() !== month - 1 ||
        date.getDate() !== day
    ) {
        errorEl.textContent = `Ngày ${day}/${month}/${year} không tồn tại trong lịch.`;
        return false;
    }

    errorEl.textContent = "";
    displayYear.textContent = String(year);
    displayMonth.textContent = `Tháng ${month}`;
    displayDay.textContent = String(day);
    displayWeekday.textContent = capitalizeFirst(weekdayFormatter.format(date));
    return true;
}

formEl.addEventListener("submit", (event) => {
    event.preventDefault();

    const day = Number.parseInt(inputDay.value, 10);
    const month = Number.parseInt(inputMonth.value, 10);
    const year = Number.parseInt(inputYear.value, 10);

    renderCalendar(day, month, year);
});

updateGreeting();
renderCalendar(24, 12, 2026);
