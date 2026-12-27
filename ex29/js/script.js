"use strict";

const paginationList = document.getElementById("results-pagination");
const pageStatusEl = document.getElementById("page-status");

if (paginationList) {
    const pageItems = Array.from(paginationList.querySelectorAll("li.page-item[data-page]"));
    const prevItem = paginationList.querySelector('li.page-item[data-nav="prev"]');
    const nextItem = paginationList.querySelector('li.page-item[data-nav="next"]');
    const totalPages = pageItems.length;
    let currentPage = 1;

    /**
     * Cập nhật trạng thái disabled và thuộc tính trợ năng cho nút điều hướng Trước / Sau.
     * @param {HTMLLIElement | null} navItem
     * @param {boolean} isDisabled
     */
    function setNavDisabled(navItem, isDisabled) {
        if (!navItem) {
            return;
        }
        const link = navItem.querySelector("a.page-link");
        navItem.classList.toggle("disabled", isDisabled);
        if (link) {
            if (isDisabled) {
                link.setAttribute("tabindex", "-1");
                link.setAttribute("aria-disabled", "true");
            } else {
                link.removeAttribute("tabindex");
                link.removeAttribute("aria-disabled");
            }
        }
    }

    /**
     * Chuyển trạng thái .active sang trang được chọn và đồng bộ nút Trước / Sau.
     * @param {number} targetPage
     */
    function setActivePage(targetPage) {
        if (targetPage < 1 || targetPage > totalPages || targetPage === currentPage) {
            return;
        }

        currentPage = targetPage;

        pageItems.forEach((item) => {
            const pageNum = Number.parseInt(item.dataset.page, 10);
            const isActive = pageNum === currentPage;
            const link = item.querySelector("a.page-link");

            item.classList.toggle("active", isActive);
            if (link) {
                if (isActive) {
                    link.setAttribute("aria-current", "page");
                } else {
                    link.removeAttribute("aria-current");
                }
            }
        });

        setNavDisabled(prevItem, currentPage === 1);
        setNavDisabled(nextItem, currentPage === totalPages);

        if (pageStatusEl) {
            pageStatusEl.textContent = `Đang xem trang ${currentPage} / ${totalPages}`;
        }
    }

    paginationList.addEventListener("click", (event) => {
        const link = event.target.closest("a.page-link");
        if (!link) {
            return;
        }

        event.preventDefault();
        const listItem = link.closest("li.page-item");
        if (!listItem || listItem.classList.contains("disabled")) {
            return;
        }

        if (listItem.dataset.nav === "prev") {
            setActivePage(currentPage - 1);
        } else if (listItem.dataset.nav === "next") {
            setActivePage(currentPage + 1);
        } else if (listItem.dataset.page) {
            const pageNum = Number.parseInt(listItem.dataset.page, 10);
            if (!Number.isNaN(pageNum)) {
                setActivePage(pageNum);
            }
        }
    });
}
