function capnhaloichao(){
    const giohientai = new Date().getHours();
    const theloichao = document.getElementById("loichao");

    if(giohientai >= 5 && giohientai < 12){
        theloichao.textContent = "Chào Buổi sáng";
    }
    else if(giohientai >= 12 && giohientai < 18){
        theloichao.textContent = "Chào buổi chiều";
    }
    else{
        theloichao.textContent = "Chào Buổi tối"; 
    }
}

function intolich(ngay,thang,nam){
    const doingaytuong = new Date(nam, thang - 1, ngay);

    if(doingaytuong.getFullYear() !== nam || doingaytuong.getMonth() !== thang - 1 || doingaytuong.getDate() !== ngay){
        alert("Ngày không hợp lệ"); return;
    }
}
const thutrongtuan = new Intl.DateTimeFormat('vi-VN', { weekday: 'long' });


document.getElementById("hienthingay").textContent = nam;
document.getElementById("hienthithang").textContent = thang;
document.getElementById("hienthinam").textContent = nam;
document.getElementById("hienthithu").textContent = thutrongtuan;


capnhaloichao();
intolich(24, 12, 2026);
document.getElementById("formlich").addEventListener("submit", function(event){
    event.preventDefault();
    const ngay = parseInt(document.getElementById("ngay").value,10);
    const thang = parseInt(document.getElementById("thang").value,10);
    const nam = parseInt(document.getElementById("nam").value,10);

    intolich(ngay, thang, nam);
});