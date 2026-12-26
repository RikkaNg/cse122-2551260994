"use strict";

const registerForm = document.getElementById("register-form");
const fullNameInput = document.getElementById("full-name");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const confirmPasswordInput = document.getElementById("confirm-password");
const formStatusEl = document.getElementById("form-status");

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/**
 * Kiểm tra trường Họ và tên: không để trống và tối thiểu 2 ký tự.
 * @param {string} value
 * @returns {{ valid: boolean, message: string }}
 */
function validateFullName(value) {
    const trimmed = value.trim();
    if (!trimmed) {
        return { valid: false, message: "Họ và tên không được để trống" };
    }
    if (trimmed.length < 2) {
        return { valid: false, message: "Họ và tên phải có tối thiểu 2 ký tự" };
    }
    return { valid: true, message: "Hợp lệ" };
}

/**
 * Kiểm tra trường Email theo biểu thức chính quy chuẩn.
 * @param {string} value
 * @returns {{ valid: boolean, message: string }}
 */
function validateEmail(value) {
    const trimmed = value.trim();
    if (!trimmed) {
        return { valid: false, message: "Email không được để trống" };
    }
    if (!trimmed.includes("@")) {
        return { valid: false, message: "Email không hợp lệ (thiếu ký tự @)" };
    }

    const parts = trimmed.split("@");
    if (parts.length !== 2 || !parts[0]) {
        return { valid: false, message: "Email không đúng định dạng (ví dụ an.nv@tlu.edu.vn)" };
    }
    if (!parts[1] || !parts[1].includes(".")) {
        return { valid: false, message: "Email không hợp lệ (thiếu tên miền)" };
    }
    if (!EMAIL_PATTERN.test(trimmed)) {
        return { valid: false, message: "Email không đúng định dạng (ví dụ an.nv@tlu.edu.vn)" };
    }

    return { valid: true, message: "Hợp lệ" };
}

/**
 * Kiểm tra trường Mật khẩu: tối thiểu 6 ký tự.
 * @param {string} value
 * @returns {{ valid: boolean, message: string }}
 */
function validatePassword(value) {
    if (!value) {
        return { valid: false, message: "Mật khẩu không được để trống" };
    }
    if (value.length < 6) {
        return { valid: false, message: "Mật khẩu phải có ít nhất 6 ký tự" };
    }
    return { valid: true, message: "Hợp lệ" };
}

/**
 * Kiểm tra trường Xác nhận mật khẩu: không rỗng và khớp chính xác với ô Mật khẩu.
 * @param {string} value
 * @returns {{ valid: boolean, message: string }}
 */
function validateConfirmPassword(value) {
    if (!value) {
        return { valid: false, message: "Vui lòng nhập lại mật khẩu xác nhận" };
    }
    if (value !== passwordInput.value) {
        return { valid: false, message: "Mật khẩu xác nhận không khớp với mật khẩu ở trên" };
    }
    return { valid: true, message: "Hợp lệ" };
}

const fieldConfigs = [
    {
        input: fullNameInput,
        feedback: document.getElementById("full-name-feedback"),
        validate: validateFullName
    },
    {
        input: emailInput,
        feedback: document.getElementById("email-feedback"),
        validate: validateEmail
    },
    {
        input: passwordInput,
        feedback: document.getElementById("password-feedback"),
        validate: validatePassword
    },
    {
        input: confirmPasswordInput,
        feedback: document.getElementById("confirm-password-feedback"),
        validate: validateConfirmPassword
    }
];

/**
 * Cập nhật giao diện viền xanh/đỏ, aria-invalid và thông báo dưới ô nhập.
 * @param {{ input: HTMLInputElement, feedback: HTMLElement, validate: (v: string) => { valid: boolean, message: string } }} config
 * @returns {boolean}
 */
function applyFieldValidation(config) {
    const { input, feedback, validate } = config;
    const result = validate(input.value);

    input.classList.toggle("is-valid", result.valid);
    input.classList.toggle("is-invalid", !result.valid);
    input.setAttribute("aria-invalid", String(!result.valid));

    feedback.classList.toggle("is-valid", result.valid);
    feedback.classList.toggle("is-invalid", !result.valid);
    feedback.textContent = result.valid
        ? `✓ ${result.message}`
        : `✗ ${result.message}`;

    return result.valid;
}

registerForm.addEventListener("input", (event) => {
    const targetConfig = fieldConfigs.find((config) => config.input === event.target);
    if (!targetConfig) {
        return;
    }

    formStatusEl.textContent = "";
    applyFieldValidation(targetConfig);

    if (targetConfig.input === passwordInput) {
        const confirmHasInteracted =
            confirmPasswordInput.value.length > 0 ||
            confirmPasswordInput.classList.contains("is-valid") ||
            confirmPasswordInput.classList.contains("is-invalid");

        if (confirmHasInteracted) {
            const confirmConfig = fieldConfigs.find((config) => config.input === confirmPasswordInput);
            if (confirmConfig) {
                applyFieldValidation(confirmConfig);
            }
        }
    }
});

registerForm.addEventListener("submit", (event) => {
    event.preventDefault();

    let firstInvalidInput = null;
    const allValid = fieldConfigs.reduce((isFormValid, config) => {
        const fieldValid = applyFieldValidation(config);
        if (!fieldValid && !firstInvalidInput) {
            firstInvalidInput = config.input;
        }
        return isFormValid && fieldValid;
    }, true);

    if (!allValid) {
        formStatusEl.textContent = "";
        if (firstInvalidInput) {
            firstInvalidInput.focus();
        }
        return;
    }

    const registeredName = fullNameInput.value.trim();
    formStatusEl.textContent = `✓ Đăng ký tài khoản thành công! Chào mừng ${registeredName}.`;
});
