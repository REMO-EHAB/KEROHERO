/* ============================================================
   1) تشغيل زرار "اعرف ماذا تفعل" داخل كل بطاقة نصيحة
============================================================ */
document.querySelectorAll(".tip-card").forEach(card => {
    const btn = card.querySelector(".show-tip");
    const content = card.querySelector(".tip-content");

    btn.addEventListener("click", () => {
        content.style.display =
            content.style.display === "block" ? "none" : "block";
    });
});



/* ============================================================
   2) تشغيل إجابات المواقف التدريبية
============================================================ */
document.querySelectorAll(".scenario").forEach(box => {
    const btn = box.querySelector(".answer-btn");
    const answer = box.querySelector(".scenario-answer");

    btn.addEventListener("click", () => {
        answer.style.display = "block";
        box.style.boxShadow = "0 0 15px rgba(50,170,255,0.4)";
    });
});



/* ============================================================
   3) تأثير بسيط عند التحميل (Glow)
============================================================ */
window.addEventListener("load", () => {
    document.querySelector("#hero-academy").style.boxShadow =
        "0 0 25px rgba(0,255,200,0.25)";
});



/* ============================================================
   4) تفعيل Hover Glow على الأزرار من خلال JS (اختياري)
============================================================ */
document.querySelectorAll("button").forEach(btn => {
    btn.addEventListener("mouseover", () => {
        btn.style.boxShadow = "0 0 10px rgba(77,238,234,0.7)";
    });
    btn.addEventListener("mouseleave", () => {
        btn.style.boxShadow = "none";
    });
});
