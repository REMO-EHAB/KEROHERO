const quizData = [
    {
        question: "ماذا يجب أن تفعل أولاً عند رؤية حريق في المطبخ؟",
        options: [
            "استمر في الطهي",
            "اغلق مصدر النار فورًا واطلب المساعدة",
            "جرّب إطفاء النار بنفسك بدون حماية"
        ],
        correct: 1
    },
    {
        question: "ما هي أول خطوة عند العثور على شخص مصاب على الأرض؟",
        options: [
            "ضعه في مكان آمن واطلب الإسعاف",
            "انقله فوراً إلى السيارة",
            "تجاهل الأمر"
        ],
        correct: 0
    },
    {
        question: "ماذا تفعل عند رائحة غاز في المنزل؟",
        options: [
            "تشعل شمعة للتأكد",
            "تفتح النوافذ وتبتعد فورًا",
            "تتجاهل الأمر"
        ],
        correct: 1
    },
    {
        question: "إذا أصيب شخص بجرح، أول شيء يجب فعله؟",
        options: [
            "تنظيف الجرح ثم التوقف",
            "ضغط على الجرح لمنع النزيف وطلب الإسعاف",
            "ترك الشخص بمفرده"
        ],
        correct: 1
    },
    {
        question: "كيف تتصرف عند مشاهدة حريق صغير؟",
        options: [
            "تخبر شخص بالغ فورًا",
            "تحاول إطفائه وحدك دون حماية",
            "تتجاهله"
        ],
        correct: 0
    },
    {
        question: "ما هي الطريقة الصحيحة لعبور الطريق؟",
        options: [
            "تنظر يسار ويمين قبل العبور",
            "تركض بسرعة دون النظر",
            "تمشي بعينك على الهاتف فقط"
        ],
        correct: 0
    },
    {
        question: "ماذا تفعل عند التعرض لصعقة كهربائية؟",
        options: [
            "تمسك بالشخص مباشرة",
            "تفصل الكهرباء أولاً ثم تقدم الإسعافات",
            "تتجاهل الموقف"
        ],
        correct: 1
    },
    {
        question: "ماذا تفعل عند سقوط شخص في الماء؟",
        options: [
            "تقفز فوراً لإنقاذه بدون أدوات",
            "تنادي شخص بالغ وتحاول استخدام عوامة أو حبل",
            "تتركه يغرق"
        ],
        correct: 1
    },
    {
        question: "إذا لاحظت حريق في المدرسة، ماذا تفعل؟",
        options: [
            "تتظاهر بعدم رؤية الحريق",
            "تخبر المعلم فورًا وتتبع خطة الإخلاء",
            "تحاول الهروب وحدك"
        ],
        correct: 1
    },
    {
        question: "ماذا تفعل عند السقوط على الأرض؟",
        options: [
            "تستمر في الحركة فورًا",
            "تفحص نفسك ثم تطلب المساعدة إذا لزم",
            "تتجاهل الألم"
        ],
        correct: 1
    },
    {
        question: "كيف تستخدم طفاية الحريق بشكل آمن؟",
        options: [
            "تتبع التعليمات على الطفاية",
            "ترش النار بدون النظر",
            "تتركها بدون استخدام"
        ],
        correct: 0
    },
    {
        question: "ماذا تفعل عند التعرض لحروق بسيطة؟",
        options: [
            "تغمر الحرق بالماء البارد فورًا",
            "تغطيه بالزيت",
            "تتركه دون أي معالجة"
        ],
        correct: 0
    },
    {
        question: "كيف تتصرف عند رؤية سيارة تقترب بسرعة؟",
        options: [
            "تعبر الطريق بسرعة دون نظر",
            "تنتظر حتى تتأكد من خلو الطريق",
            "تركض وراء السيارة"
        ],
        correct: 1
    },
    {
        question: "ما هو التصرف الصحيح عند انهيار شيء ثقيل؟",
        options: [
            "تهرب بعيدًا فورًا",
            "تقترب لتراه",
            "تحاول رفعه بنفسك"
        ],
        correct: 0
    },
    {
        question: "ماذا تفعل عند الشعور بدخان كثيف في مكان مغلق؟",
        options: [
            "تبقى مكانك",
            "تغطي الأنف والفم وتخرج بسرعة",
            "تتنفس بعمق"
        ],
        correct: 1
    }
];

const quizContainer = document.querySelector('.quiz-container');
const quizResult = document.getElementById('quiz-result');

let currentQuestion = 0;
let score = 0;

function showQuestion(index) {
    quizContainer.innerHTML = '';

    const q = quizData[index];
    const questionDiv = document.createElement('div');
    questionDiv.classList.add('quiz-question');

    const questionText = document.createElement('p');
    questionText.textContent = `${index + 1}. ${q.question}`;
    questionDiv.appendChild(questionText);

    const optionsList = document.createElement('ul');
    optionsList.classList.add('quiz-options');

    q.options.forEach((opt, optIndex) => {
        const li = document.createElement('li');
        li.textContent = opt;
        li.style.cursor = 'pointer';
        li.addEventListener('click', () => {
            if (optIndex === q.correct) {
                li.style.backgroundColor = '#32ff7e';
                li.style.color = '#000';
                score++;
            } else {
                li.style.backgroundColor = '#ff4c4c';
                li.style.color = '#fff';
            }

            optionsList.querySelectorAll('li').forEach(o => o.style.pointerEvents = 'none');

            setTimeout(() => {
                currentQuestion++;
                if (currentQuestion < quizData.length) {
                    showQuestion(currentQuestion);
                } else {
                    showResult();
                }
            }, 1200);
        });
        optionsList.appendChild(li);
    });

    questionDiv.appendChild(optionsList);
    quizContainer.appendChild(questionDiv);
}

function showResult() {
    quizContainer.innerHTML = '';
    let feedback = '';
    let title = '';

    if (score <= 5) {
        feedback = 'حاول التعلم أكثر عن إجراءات السلامة!';
        title = 'مبتدئ السلامة';
    } else if (score <= 10) {
        feedback = 'أداء جيد! لكن يمكنك التحسين.';
        title = 'حامي السلامة';
    } else {
        feedback = 'ممتاز! أنت خبير في السلامة!';
        title = 'أستاذ السلامة';
    }

    quizResult.style.display = 'block';
    quizResult.innerHTML = `درجتك: ${score} من ${quizData.length} <br> لقبك: ${title} <br> نصيحة: ${feedback}`;
}

showQuestion(currentQuestion);
