// نبدأ بإنشاء طلب جديد
let xhr = new XMLHttpRequest();

// نفتح الملف
xhr.open("GET", "quiz.json", true);

// نبدأ التحميل
xhr.onload = function() {
  if (xhr.status === 200) {
    // نحول النص القادم من JSON إلى كائن JavaScript
    let data = JSON.parse(xhr.responseText);
    let questions = data.questions;
    
    // متغيرات
    let currentIndex = 0;
    let score = 0;

    // عناصر HTML
    const questionEl = document.getElementById("question");
    const option1 = document.getElementById("option1");
    const option2 = document.getElementById("option2");
    const option3 = document.getElementById("option3");
    const option4 = document.getElementById("option4");
    const nextBtn = document.getElementById("next-btn");
    const resultBox = document.getElementById("result-box");
    const quizBox = document.querySelector(".quiz-box");
    const scoreEl = document.getElementById("score");
    const restartBtn = document.getElementById("restart-btn");

    // دالة لعرض السؤال الحالي
    function showQuestion() {
      let q = questions[currentIndex];
      questionEl.textContent = q.question;
      option1.textContent = q.option1;
      option2.textContent = q.option2;
      option3.textContent = q.option3;
      option4.textContent = q.option4;

      // إزالة التنسيقات القديمة
      document.querySelectorAll(".option-btn").forEach(btn => {
        btn.classList.remove("correct", "wrong");
        btn.disabled = false;
      });
    }

    // التحقق من الإجابة
    function checkAnswer(selected, correctAnswer) {
      if (selected.textContent === correctAnswer) {
        selected.classList.add("correct");
        score++;
      } else {
        selected.classList.add("wrong");
      }

      // قفل الأزرار بعد الاختيار
      document.querySelectorAll(".option-btn").forEach(btn => {
        btn.disabled = true;
      });
    }

    // عند الضغط على أي اختيار
    document.querySelectorAll(".option-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        let correct = questions[currentIndex].answer;
        checkAnswer(btn, correct);
      });
    });

    // عند الضغط على الزر التالي
    nextBtn.addEventListener("click", () => {
      currentIndex++;
      if (currentIndex < questions.length) {
        showQuestion();
      } else {
        quizBox.classList.add("hidden");
        resultBox.classList.remove("hidden");
        scoreEl.textContent = `Your Score: ${score} / ${questions.length}`;
      }
    });

    // زر إعادة التشغيل
    restartBtn.addEventListener("click", () => {
      currentIndex = 0;
      score = 0;
      resultBox.classList.add("hidden");
      quizBox.classList.remove("hidden");
      showQuestion();
    });

    // عرض أول سؤال عند التحميل
    showQuestion();
  }
};

// إرسال الطلب
xhr.send();
