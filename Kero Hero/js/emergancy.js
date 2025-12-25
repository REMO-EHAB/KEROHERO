// ===============================
// 1) بيانات الطوارئ المباشرة
// ===============================
const emergencyServices = [
    {
        service: "fire",
        name: "حريق",
        phone: "180",
        advice: "🔥 أخلِ المكان فوراً، حافظ على هدوئك، وابتعد عن مصادر النار. استخدم جهاز الإطفاء إذا كان آمنًا.",
        instructions: [
            "تأكد من أن جميع الأشخاص خارج المبنى",
            "أغلق مصادر الغاز والكهرباء إذا أمكن",
            "ابتعد عن الدخان قدر الإمكان"
        ]
    },
    {
        service: "ambulance",
        name: "إسعاف",
        phone: "123",
        advice: "🚑 ضع المصاب في مكان آمن وهادئ، غطِّ أي جرح لمنع النزيف، وحافظ على تنفسه.",
        instructions: [
            "تأكد أن المصاب في وضع مريح",
            "راقب التنفس والنبض",
            "لا تحرك المصاب إذا كان مصاباً بعمود فقري"
        ]
    },
    {
        service: "police",
        name: "شرطة",
        phone: "122",
        advice: "🚓 لا تعرض نفسك للخطر، لاحظ الوضع وقدم وصف دقيق للشرطة.",
        instructions: [
            "حافظ على سلامتك أولاً",
            "احرص على ملاحظة مكان الحادث بالتفصيل",
            "وصف المشتبه بهم والمركبات للشرطة"
        ]
    },
    {
        service: "general",
        name: "مشاكل عامة",
        phone: "16528 ",
        advice: "⚠️ راقب الوضع، قيّم الخطر، وتواصل مع الرقم المناسب حسب نوع المشكلة.",
        instructions: [
            "ابق هادئاً وقم بتقييم الموقف",
            "تجنب أي تصرف قد يزيد الخطر",
            "اتصل بالرقم المناسب وقدم معلومات دقيقة"
        ]
    }
];

// ===============================
// 2) عناصر HTML للطوارئ
// ===============================
const emergencyItems = document.querySelectorAll(".emergency-item");
const instructionsBox = document.querySelector(".emergency-instructions");
const instructionsTitle = instructionsBox.querySelector("h3");
const instructionsImage = instructionsBox.querySelector("#service-image");
const instructionsText = instructionsBox.querySelector("p");
const callButton = instructionsBox.querySelector(".call-service");
const callInstructionsList = document.createElement("ul");
callInstructionsList.style.marginTop = "10px";
instructionsBox.appendChild(callInstructionsList);

// ===============================
// 3) التعامل مع الضغط على الطوارئ
// ===============================
emergencyItems.forEach(item => {
    item.addEventListener("click", () => {
        const serviceKey = item.dataset.service;
        const serviceData = emergencyServices.find(s => s.service === serviceKey);
        if (!serviceData) return;

        instructionsBox.style.display = "block";
        instructionsTitle.textContent = `إجراء السلامة عند ${serviceData.name}`;
        instructionsText.textContent = `📞 اتصل على الرقم ${serviceData.phone}: ${serviceData.advice}`;

        // تعليمات المكالمة
        callInstructionsList.innerHTML = "";
        serviceData.instructions.forEach(instr => {
            const li = document.createElement("li");
            li.textContent = instr;
            callInstructionsList.appendChild(li);
        });

        // زر الاتصال
        callButton.onclick = () => {
            window.location.href = `tel:${serviceData.phone}`;
        };
    });
});

// ===============================
// 4) بيانات محاكي الأسئلة
// ===============================
const emergencyScenarios = [
    {
        question: "🔥 إذا اكتشفت حريقاً في المطبخ، ما هو أول إجراء يجب اتخاذه؟",
        options: [
            { text: "إخلاء المكان وإطفاء التيار الكهربائي", correct: true },
            { text: "محاولة إطفاء الحريق بنفسك", correct: false }
        ],
        badge: "🎖️ بطل السلامة",
        advice: "اتصل بالإطفاء فوراً وأخلِ المكان"
    },
    {
        question: "🚑 إذا رأيت شخصاً مصاباً، ما هو أول شيء تفعله؟",
        options: [
            { text: "تحريك المصاب من مكانه", correct: false },
            { text: "تأمين المكان والاتصال بالإسعاف فورًا", correct: true }
        ],
        badge: "🦸 بطل الإسعافات",
        advice: "ضع المصاب في مكان آمن واتصل بالإسعاف"
    },
    {
        question: "🚓 إذا رأيت شخصاً يتعرض لسرقة، ماذا تفعل؟",
        options: [
            { text: "تلاحقه بنفسك", correct: false },
            { text: "الاتصال بالشرطة فوراً وتقديم وصف دقيق", correct: true }
        ],
        badge: "👮‍♂️ بطل الأمن",
        advice: "اتصل بالشرطة وصف الموقع والمتهم بدقة"
    }
];

// ===============================
// 5) عناصر HTML لمحاكي الأسئلة
// ===============================
let currentScenarioIndex = 0;

const simQuestion = document.querySelector(".emergency-simulator p");
const optionsContainer = document.querySelector(".simulator-options");
const feedback = document.querySelector(".badge-feedback");
const feedbackBadge = feedback.querySelector(".badge");
const feedbackText = feedback.querySelector("p");

// ===============================
// 6) عرض السيناريو الحالي
// ===============================
function showScenario(index) {
    const scenario = emergencyScenarios[index];
    simQuestion.innerText = scenario.question;
    optionsContainer.innerHTML = "";

    scenario.options.forEach(option => {
        const btn = document.createElement("button");
        btn.className = "option";
        btn.innerText = option.text;
        optionsContainer.appendChild(btn);

        btn.addEventListener("click", () => handleOptionClick(option, scenario, btn));
    });

    feedback.style.display = "none";
}

// ===============================
// 7) التعامل مع الإجابة
// ===============================
function handleOptionClick(option, scenario, btn) {
    const isCorrect = option.correct;

    // تعطيل باقي الأزرار مؤقتاً
    Array.from(optionsContainer.children).forEach(b => b.disabled = true);

    feedback.style.display = "block";
    feedbackBadge.textContent = isCorrect ? scenario.badge : "❌ حاول مرة أخرى";
    feedbackText.textContent = isCorrect ? scenario.advice : "إجابة خاطئة!";

    // إضافة تأثير على الزر
    btn.classList.add(isCorrect ? "selected" : "wrong");

    setTimeout(() => {
        currentScenarioIndex++;
        if (currentScenarioIndex >= emergencyScenarios.length) {
            showGameComplete();
        } else {
            showScenario(currentScenarioIndex);
        }
    }, 1500);
}

// ===============================
// 8) نهاية اللعبة
// ===============================
function showGameComplete() {
    simQuestion.innerText = "🎉انتهي الاختبار يا بطل";
    optionsContainer.innerHTML = "";
    feedback.style.display = "none";
}

// ===============================
// 9) بدء اللعبة
// ===============================
document.addEventListener("DOMContentLoaded", () => {
    showScenario(currentScenarioIndex);
});
