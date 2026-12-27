"use strict";

const THEME_STORAGE_KEY = "ex22-theme";

const themeSwitchBtn = document.getElementById("theme-switch");
const themeStatusEl = document.getElementById("theme-status");

/**
 * Đọc lựa chọn giao diện đã lưu trong localStorage (an toàn khi bị chặn lưu trữ).
 * @returns {"dark" | "light" | null}
 */
function readSavedTheme() {
    try {
        const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
        return saved === "dark" || saved === "light" ? saved : null;
    } catch {
        return null;
    }
}

/**
 * Lưu lựa chọn giao diện vào localStorage.
 * @param {"dark" | "light"} theme
 */
function saveTheme(theme) {
    try {
        window.localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
        // Bỏ qua khi trình duyệt tắt quyền lưu trữ cục bộ
    }
}

/**
 * Áp dụng chế độ Sáng hoặc Tối cho toàn trang và cập nhật nút gạt cùng dòng trạng thái.
 * @param {boolean} isDark
 */
function applyTheme(isDark) {
    document.body.classList.toggle("dark-theme", isDark);
    document.body.classList.toggle("light-theme", !isDark);
    themeSwitchBtn.setAttribute("aria-checked", String(isDark));
    themeStatusEl.textContent = isDark
        ? "Đây là giao diện ở chế độ TỐI (đang bật)."
        : "Đây là giao diện ở chế độ SÁNG (mặc định).";
}

/**
 * Khởi tạo chế độ hiển thị ban đầu theo lựa chọn đã lưu hoặc cài đặt hệ thống.
 */
function initTheme() {
    const savedTheme = readSavedTheme();
    const prefersDark =
        typeof window.matchMedia === "function" &&
        window.matchMedia("(prefers-color-scheme: dark)").matches;

    const isDark = savedTheme ? savedTheme === "dark" : prefersDark;
    applyTheme(isDark);
}

themeSwitchBtn.addEventListener("click", () => {
    const nextIsDark = !document.body.classList.contains("dark-theme");
    applyTheme(nextIsDark);
    saveTheme(nextIsDark ? "dark" : "light");
});

initTheme();
