document.addEventListener('DOMContentLoaded', function() {
    console.log('🔍 بدء التهيئة...');
    
    // 1️⃣ إضافة مؤشر يد لجميع خيارات الاختبار
    const allOptions = document.querySelectorAll('.quiz-options li');
    console.log(`تم العثور على ${allOptions.length} خيار`);
    
    allOptions.forEach((option, index) => {
        // جعل الخيار قابلاً للنقر بوضوح
        option.style.cursor = 'pointer';
        option.style.userSelect = 'none';
        option.style.pointerEvents = 'auto';
        option.style.position = 'relative';
        option.style.zIndex = '100';
        
        console.log(`تم تحسين الخيار ${index + 1}`);
    });
    
    // 2️⃣ إضافة أحداث النقر مباشرة
    setupQuizClickEvents();
    
    // 3️⃣ إعداد زر الإرسال
    setupSubmitButton();
});

/**
 * إعداد أحداث النقر للاختبار
 */
function setupQuizClickEvents() {
    const questions = document.querySelectorAll('.quiz-question');
    
    questions.forEach((question, qIndex) => {
        const options = question.querySelectorAll('.quiz-options li');
        
        options.forEach((option, oIndex) => {
            // إزالة أي أحداث سابقة
            option.onclick = null;
            
            // إضافة حدث النقر الجديد
            option.addEventListener('click', function(e) {
                e.preventDefault();
                e.stopPropagation();
                
                console.log(`تم النقر على السؤال ${qIndex + 1}، الخيار ${oIndex + 1}`);
                
                // إزالة التحديد من جميع خيارات هذا السؤال
                options.forEach(opt => {
                    opt.classList.remove('selected');
                    opt.style.backgroundColor = '';
                    opt.style.border = '';
                });
                
                // تحديد الخيار الحالي
                this.classList.add('selected');
                this.style.backgroundColor = 'rgba(50, 255, 126, 0.3)';
                this.style.border = '2px solid #32ff7e';
                this.style.color = '#fff';
                
                // إضافة تأثير مرئي
                this.style.transform = 'scale(0.98)';
                setTimeout(() => {
                    this.style.transform = 'scale(1)';
                }, 150);
            });
            
            // تأثير عند التمرير
            option.addEventListener('mouseenter', function() {
                if (!this.classList.contains('selected')) {
                    this.style.backgroundColor = 'rgba(50, 255, 126, 0.15)';
                    this.style.border = '1px solid #32ff7e';
                }
            });
            
            option.addEventListener('mouseleave', function() {
                if (!this.classList.contains('selected')) {
                    this.style.backgroundColor = '';
                    this.style.border = '';
                }
            });
        });
    });
    
    console.log('✅ تم إعداد أحداث النقر');
}

/**
 * إعداد زر إرسال الاختبار
 */
function setupSubmitButton() {
    const submitBtn = document.getElementById('submit-quiz');
    
    if (!submitBtn) {
        console.error('❌ لم يتم العثور على زر الإرسال');
        return;
    }
    
    submitBtn.addEventListener('click', function() {
        console.log('🔍 بدء تصحيح الاختبار...');
        
        const questions = document.querySelectorAll('.quiz-question');
        let score = 0;
        
        questions.forEach((question, qIndex) => {
            const correctIndex = parseInt(question.getAttribute('data-correct'));
            const options = question.querySelectorAll('.quiz-options li');
            const feedback = question.querySelector('.quiz-feedback');
            
            // إعادة تعيين الألوان
            options.forEach(opt => {
                opt.classList.remove('correct', 'wrong');
                opt.style.backgroundColor = '';
                opt.style.border = '';
                opt.style.color = '';
            });
            
            // العثور على الإجابة المختارة
            let selectedOption = null;
            let selectedIndex = -1;
            
            options.forEach((opt, idx) => {
                if (opt.classList.contains('selected')) {
                    selectedOption = opt;
                    selectedIndex = idx;
                }
            });
            
            // التحقق من الإجابة
            if (selectedOption) {
                if (selectedIndex === correctIndex) {
                    // إجابة صحيحة
                    selectedOption.classList.add('correct');
                    selectedOption.style.backgroundColor = '#32ff7e';
                    selectedOption.style.color = '#0d1b2a';
                    selectedOption.style.fontWeight = 'bold';
                    score++;
                    
                    if (feedback) {
                        feedback.textContent = '✅ إجابة صحيحة! أحسنت!';
                        feedback.style.color = '#32ff7e';
                        feedback.style.display = 'block';
                    }
                } else {
                    // إجابة خاطئة
                    selectedOption.classList.add('wrong');
                    selectedOption.style.backgroundColor = '#ff4d6d';
                    selectedOption.style.color = '#fff';
                    
                    // عرض الإجابة الصحيحة
                    options[correctIndex].classList.add('correct');
                    options[correctIndex].style.backgroundColor = '#32ff7e';
                    options[correctIndex].style.color = '#0d1b2a';
                    options[correctIndex].style.fontWeight = 'bold';
                    
                    if (feedback) {
                        feedback.textContent = '❌ إجابة خاطئة! الإجابة الصحيحة مظللة بالأخضر';
                        feedback.style.color = '#ff4d6d';
                        feedback.style.display = 'block';
                    }
                }
            } else {
                // لم يتم اختيار إجابة
                options[correctIndex].classList.add('correct');
                options[correctIndex].style.backgroundColor = '#32ff7e';
                options[correctIndex].style.color = '#0d1b2a';
                options[correctIndex].style.fontWeight = 'bold';
                
                if (feedback) {
                    feedback.textContent = '⚠️ لم تختَر إجابة! الإجابة الصحيحة مظللة بالأخضر';
                    feedback.style.color = '#ffd166';
                    feedback.style.display = 'block';
                }
            }
        });
        
        // عرض النتيجة
        showResult(score, questions.length);
    });
    
    console.log('✅ تم إعداد زر الإرسال');
}

/**
 * عرض نتيجة الاختبار
 */
function showResult(score, total) {
    const resultDiv = document.getElementById('quiz-result');
    if (!resultDiv) return;
    
    const percentage = Math.round((score / total) * 100);
    let message = '';
    
    if (percentage === 100) {
        message = '🏆 ممتاز! أنت خبير في السلامة!';
    } else if (percentage >= 70) {
        message = '✨ جيد جداً! معلوماتك ممتازة!';
    } else if (percentage >= 50) {
        message = '💡 جيد! يمكنك تحسين معرفتك.';
    } else {
        message = '📚 حاول مرة أخرى! استمر في التعلم.';
    }
    
    resultDiv.innerHTML = `
        <div style="
            background: rgba(13, 27, 42, 0.95);
            padding: 25px;
            border-radius: 15px;
            border: 3px solid #32ff7e;
            margin-top: 20px;
            text-align: center;
            box-shadow: 0 0 30px rgba(50, 255, 126, 0.3);
        ">
            <h3 style="color: #32ff7e; margin-bottom: 20px;">🎯 نتيجة الاختبار</h3>
            <div style="
                display: flex;
                justify-content: center;
                align-items: center;
                gap: 30px;
                margin-bottom: 20px;
            ">
                <div style="
                    font-size: 3rem;
                    font-weight: bold;
                    color: #32ff7e;
                    text-shadow: 0 0 10px #32ff7e;
                ">
                    ${score}/${total}
                </div>
                <div style="
                    font-size: 2.5rem;
                    font-weight: bold;
                    color: #fff;
                ">
                    ${percentage}%
                </div>
            </div>
            <p style="
                font-size: 1.3rem;
                color: #fff;
                margin: 20px 0;
                padding: 15px;
                background: rgba(50, 255, 126, 0.1);
                border-radius: 10px;
            ">
                ${message}
            </p>
            <button onclick="location.reload()" style="
                background: linear-gradient(90deg, #32ff7e, #0ff);
                color: #0d1b2a;
                border: none;
                padding: 12px 30px;
                border-radius: 10px;
                font-weight: bold;
                font-size: 1rem;
                cursor: pointer;
                margin-top: 10px;
                transition: all 0.3s;
            ">
                🔄 حاول مرة أخرى
            </button>
        </div>
    `;
    
    resultDiv.style.display = 'block';
    resultDiv.scrollIntoView({ behavior: 'smooth' });
    
    console.log(`✅ النتيجة: ${score}/${total} (${percentage}%)`);
}