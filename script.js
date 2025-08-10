// script.js
document.addEventListener('DOMContentLoaded', () => {
  // Elements (quiz page)
  const quizTitle = document.getElementById('quiz-title');
  const questionContainer = document.getElementById('question-container');
  const optionsContainer = document.getElementById('options-container');
  const timeEl = document.getElementById('time');
  const progressEl = document.getElementById('progress');
  const nextBtn = document.getElementById('next-btn');
  const prevBtn = document.getElementById('prev-btn');
  const submitBtn = document.getElementById('submit-btn');
  const homeBtn = document.getElementById('home-btn');
  const darkToggle = document.getElementById('dark-toggle-quiz');

  // Theme restore for quiz page
  const storedTheme = localStorage.getItem('themeDark');
  if (storedTheme === '1') document.documentElement.classList.add('dark');

  // Get selected category
  const selectedCategory = localStorage.getItem('selectedCategory');
  if (!selectedCategory || !Questions[selectedCategory]) {
    alert('No category selected or questions missing. Redirecting to home.');
    window.location.href = 'index.html';
    return;
  }

  const quizData = Questions[selectedCategory];
  const total = quizData.length;
  localStorage.setItem('total', total);

  // State
  let current = 0;
  let answers = Array(total).fill(null); // store chosen option index
  let timer = null;
  let timeLeft = 60;

  // Initialize UI
  quizTitle.textContent = `Category: ${selectedCategory.toUpperCase()}`;
  updateProgress();
  renderQuestion();

  // Start per-question timer
  function startTimer() {
    clearInterval(timer);
    timeLeft = 60;
    timeEl.textContent = timeLeft;
    timer = setInterval(() => {
      timeLeft--;
      timeEl.textContent = timeLeft;
      if (timeLeft <= 0) {
        clearInterval(timer);
        // Auto-move: if unanswered, treat as unanswered and go next
        if (answers[current] === null) {
          // no selection, keep null
        }
        handleNextAfterTimeout();
      }
    }, 1000);
  }

  function handleNextAfterTimeout() {
    // if last question => finish quiz
    if (current === total - 1) {
      finishQuiz();
      return;
    }
    current++;
    renderQuestion();
    startTimer();
  }

  function updateProgress() {
    progressEl.textContent = `Question ${current + 1} of ${total}`;
  }

  function renderQuestion() {
    const q = quizData[current];
    questionContainer.textContent = `${current + 1}. ${q.question}`;
    optionsContainer.innerHTML = '';

    q.options.forEach((opt, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'option-btn';
      btn.textContent = opt;
      btn.dataset.index = idx;
      if (answers[current] === idx) btn.classList.add('selected');
      btn.addEventListener('click', () => {
        // save answer
        answers[current] = idx;
        // visually mark selected
        Array.from(optionsContainer.children).forEach(c => c.classList.remove('selected'));
        btn.classList.add('selected');
      });
      optionsContainer.appendChild(btn);
    });

    // Prev button state
    prevBtn.disabled = current === 0;
    // Reset/start timer for this question
    startTimer();
    updateProgress();
  }

  // Next
  nextBtn.addEventListener('click', () => {
    // require selection to move next
    if (answers[current] === null) {
      alert('Please select an option before continuing.');
      return;
    }
    if (current < total - 1) {
      current++;
      renderQuestion();
    } else {
      finishQuiz();
    }
  });

  // Prev
  prevBtn.addEventListener('click', () => {
    if (current > 0) {
      current--;
      renderQuestion();
    }
  });

  // Submit
  submitBtn.addEventListener('click', () => {
    if (answers[current] === null) {
      if (!confirm('Current question is unanswered. Submit anyway?')) return;
    }
    finishQuiz();
  });

  // Home
  homeBtn.addEventListener('click', () => {
    if (confirm('Quit quiz and return home? Progress will be lost.')) {
      window.location.href = 'index.html';
    }
  });

  // Dark toggle on quiz page
  if (darkToggle) {
    darkToggle.addEventListener('click', () => {
      const isDark = document.documentElement.classList.toggle('dark');
      localStorage.setItem('themeDark', isDark ? '1' : '0');
    });
  }

  // finish quiz: compute score and redirect
  function finishQuiz() {
    clearInterval(timer);
    let score = 0;
    for (let i = 0; i < total; i++) {
      if (answers[i] !== null && answers[i] === quizData[i].answer) score++;
    }
    localStorage.setItem('score', score);
    localStorage.setItem('total', total);
    window.location.href = 'result.html';
  }
});
