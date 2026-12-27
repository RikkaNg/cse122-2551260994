"use strict";

const previewImage = document.getElementById("preview-image");
const effectControls = document.getElementById("effect-controls");
const effectStatus = document.getElementById("effect-status");
const effectButtons = Array.from(effectControls.querySelectorAll(".effect-btn"));

const VALID_EFFECTS = new Set([
    "gray",
    "xray",
    "invert",
    "fliph",
    "flipv",
    "glow",
    "shadow",
    "bold-shadow",
    "drop-shadow",
    "blur",
    "wave",
    "mask",
    "alpha"
]);

/**
 * Áp dụng hiệu ứng CSS3 Filter / Transform tương ứng cho ảnh và cập nhật trạng thái nút đang chọn.
 * @param {string} effectKey
 * @param {string} effectLabel
 */
function applyEffect(effectKey, effectLabel) {
    if (!VALID_EFFECTS.has(effectKey)) {
        return;
    }

    previewImage.className = `preview-image effect-${effectKey}`;

    effectButtons.forEach((button) => {
        const isSelected = button.dataset.effect === effectKey;
        button.classList.toggle("is-active", isSelected);
        button.setAttribute("aria-pressed", String(isSelected));
    });

    effectStatus.textContent = `Đang áp dụng hiệu ứng: ${effectLabel}`;
}

effectControls.addEventListener("click", (event) => {
    const clickedBtn = event.target.closest("button.effect-btn");
    if (!clickedBtn) {
        return;
    }

    const effectKey = clickedBtn.dataset.effect;
    const effectLabel = clickedBtn.textContent.trim();
    applyEffect(effectKey, effectLabel);
});
