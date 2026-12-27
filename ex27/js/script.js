"use strict";

const detailDialog = document.getElementById("md");
const dialogTitle = document.getElementById("mdTitle");
const dialogBody = document.getElementById("mdBody");

/**
 * Cập nhật tiêu đề và nội dung hộp thoại Dialog dựa trên data-title và data-info của nút kích hoạt.
 * @param {CustomEvent & { relatedTarget?: EventTarget | null }} event
 */
function handleDialogShow(event) {
    const triggerBtn = event.relatedTarget;
    if (!(triggerBtn instanceof HTMLElement)) {
        return;
    }

    dialogTitle.textContent = triggerBtn.dataset.title || "Thông tin chi tiết";
    dialogBody.textContent =
        triggerBtn.dataset.info || "Chưa có thông tin chi tiết cho địa danh này.";
}

if (detailDialog && dialogTitle && dialogBody) {
    detailDialog.addEventListener("show.bs.dialog", handleDialogShow);
}
