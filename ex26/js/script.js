"use strict";

const clubForm = document.getElementById("frmClb");
const fullNameInput = document.getElementById("hoTen");
const studentIdInput = document.getElementById("maSv");
const emailInput = document.getElementById("email");
const classSelect = document.getElementById("lop");
const resultBox = document.getElementById("ketQua");

/**
 * Ẩn và xóa nội dung hộp thông báo kết quả đăng ký.
 */
function hideResult() {
    resultBox.classList.add("d-none");
    resultBox.textContent = "";
}

/**
 * Lấy giá trị kỹ năng yêu thích đang được chọn từ nhóm radio.
 * @returns {string}
 */
function getSelectedSkill() {
    const checkedRadio = clubForm.querySelector('input[name="kn"]:checked');
    return checkedRadio ? checkedRadio.value : "HTML5 / CSS3";
}

clubForm.addEventListener("submit", (event) => {
    event.preventDefault();

    fullNameInput.value = fullNameInput.value.trim();
    studentIdInput.value = studentIdInput.value.trim();
    emailInput.value = emailInput.value.trim();

    if (!clubForm.checkValidity()) {
        hideResult();
        clubForm.reportValidity();
        return;
    }

    const fullName = fullNameInput.value;
    const studentId = studentIdInput.value;
    const className = classSelect.value;
    const skill = getSelectedSkill();

    resultBox.textContent = `Đăng ký thành công: ${fullName} (${studentId} - ${className}) | Kỹ năng: ${skill}`;
    resultBox.classList.remove("d-none");
});

clubForm.addEventListener("reset", () => {
    hideResult();
});
