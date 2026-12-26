"use strict";

const WONDERS = [
    {
        id: 1,
        name: "Vịnh Hạ Long",
        description: "Gần 2.000 đảo đá vôi, Di sản thiên nhiên thế giới, thuộc Quảng Ninh.",
        image: "images/1-vinh-ha-long.jpg",
        width: 680,
        height: 453,
        alt: "Toàn cảnh Vịnh Hạ Long với các đảo đá vôi trên mặt nước xanh ngọc"
    },
    {
        id: 2,
        name: "Hang Sơn Đoòng",
        description: "Hang động tự nhiên lớn nhất thế giới, thuộc Quảng Bình.",
        image: "images/2-son-doong.jpg",
        width: 547,
        height: 365,
        alt: "Không gian hùng vĩ với ánh nắng chiếu xuống bên trong Hang Sơn Đoòng"
    },
    {
        id: 3,
        name: "Thác Bản Giốc",
        description: "Thác nước đẹp nhất Việt Nam, nằm ở Cao Bằng.",
        image: "images/3-thac-ban-gioc.jpg",
        width: 588,
        height: 340,
        alt: "Thác Bản Giốc nhiều tầng đổ xuống dòng sông giữa núi rừng Cao Bằng"
    },
    {
        id: 4,
        name: "Fansipan",
        description: "“Mái nhà Đông Dương”, cao 3.147 m, thuộc Lào Cai.",
        image: "images/4-fansipan.jpg",
        width: 667,
        height: 460,
        alt: "Đỉnh núi Fansipan giữa biển mây trắng trên dãy Hoàng Liên Sơn"
    },
    {
        id: 5,
        name: "Đồng bằng sông Cửu Long",
        description: "Vựa lúa, miệt vườn sông nước trù phú miền Nam.",
        image: "images/5-mekong.jpg",
        width: 547,
        height: 365,
        alt: "Cảnh ghe thuyền tấp nập trên sông nước Đồng bằng sông Cửu Long"
    },
    {
        id: 6,
        name: "Động Phong Nha",
        description: "Hệ thống hang động kỳ vĩ, Di sản thiên nhiên thế giới.",
        image: "images/6-phong-nha.jpg",
        width: 640,
        height: 414,
        alt: "Hệ thống thạch nhũ kỳ ảo nhiều màu sắc bên trong Động Phong Nha"
    }
];

/**
 * Tạo phần tử thẻ <article> cho một kỳ quan.
 * @param {object} wonder
 * @param {number} index
 * @returns {HTMLElement}
 */
function createWonderCard(wonder, index) {
    const article = document.createElement("article");
    article.className = "wonder-card";

    const img = document.createElement("img");
    img.src = wonder.image;
    img.alt = wonder.alt;
    img.width = wonder.width;
    img.height = wonder.height;
    img.decoding = "async";
    if (index > 0) {
        img.loading = "lazy";
    }

    const body = document.createElement("div");
    body.className = "wonder-body";

    const title = document.createElement("h2");
    title.className = "wonder-title";
    title.textContent = `${wonder.id}. ${wonder.name}`;

    const desc = document.createElement("p");
    desc.className = "wonder-desc";
    desc.textContent = wonder.description;

    body.append(title, desc);
    article.append(img, body);
    return article;
}

/**
 * Kết xuất toàn bộ danh sách kỳ quan vào lưới chỉ với một lần chèn DOM.
 */
function renderWonders() {
    const grid = document.getElementById("wonders-grid");
    if (!grid) {
        return;
    }

    const fragment = document.createDocumentFragment();
    WONDERS.forEach((wonder, index) => {
        fragment.appendChild(createWonderCard(wonder, index));
    });

    grid.appendChild(fragment);
}

renderWonders();
