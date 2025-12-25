// ===============================
// 1) جلب عناصر الصفحة
// ===============================
const police = document.getElementById("police");
const fire = document.getElementById("fire");
const ambulance = document.getElementById("imblunce");
const report = document.getElementById("report");

const heroImg = document.querySelector("#hero-avatar img");
const heroText = document.querySelector(".hero-tooltip");

const missionBtn = document.getElementById("button");

// ===============================
// 2) صوت بسيط عند الضغط
// ===============================
function playClick() {
    let sound = document.getElementById("clickSound");
    if (sound) {
        sound.currentTime = 0;
        sound.play();
    }
}

// ===============================
// 3) تأثير اللمعان عند المرور (Hover)
// ===============================
function addHoverEffect(element) {
    element.addEventListener("mouseenter", function () {
        element.classList.add("glow");
        element.style.cursor = "pointer"; // تغيير شكل الماوس
    });

    element.addEventListener("mouseleave", function () {
        element.classList.remove("glow");
    });
}

addHoverEffect(police);
addHoverEffect(fire);
addHoverEffect(ambulance);
addHoverEffect(report);
addHoverEffect(missionBtn);
addHoverEffect(heroImg);

// ===============================
// 4) عند الضغط على أي خدمة
// ===============================
function addClickAction(element, text, redirect = null) {
    element.addEventListener("click", function () {
        playClick();
        if (text) alert(text);
        if (redirect) window.location.href = redirect;
    });
}

addClickAction(police, "📢 الشرطة: جاهزون لحماية المدينة!");
addClickAction(fire, "🔥 الإطفاء: لنطفئ النيران يا بطل!");
addClickAction(ambulance, "🚑 الإسعاف: إنقاذ الأرواح مهمتنا!");
addClickAction(report, "📝 الإبلاغ: أرسل تقريرك الآن!");

// ===============================
// 5) تفاعل شخصية البطل كيرو
// ===============================
heroImg.addEventListener("click", function () {
    playClick();
    heroText.classList.toggle("show-text");
});

// ===============================
// 6) زر مهمة عاجلة
// ===============================
missionBtn.addEventListener("click", function () {
    playClick();
});

// ===============================
// 7) إضافة صوت للنقر (HTML يجب أن يحتوي)
// ===============================
/*
<audio id="clickSound" src="sounds/click.mp3"></audio>
*/

// ===============================
// 8) Tooltip للبطل والزر
// ===============================
// HTML للزرار: <button id="button" title="اضغط للذهاب إلى مركز الطوارئ">مهمة عاجلة</button>
// CSS للماوس: #button, .glow { cursor: pointer; }
