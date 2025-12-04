// Main JavaScript for VM Presentation

document.addEventListener('DOMContentLoaded', () => {

    // Intersection Observer for Fade-in Animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target); // Only animate once
            }
        });
    }, observerOptions);

    // Observe all elements with fade classes
    document.querySelectorAll('.fade-up, .fade-right, .fade-left').forEach(el => {
        observer.observe(el);
    });

    // Navbar Active State
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-link');

    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (pageYOffset >= (sectionTop - 200)) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(li => {
            li.classList.remove('active');
            if (li.getAttribute('href').includes(current)) {
                li.classList.add('active');
            }
        });
    });
});

// Quiz Logic
let score = 0;
let answeredCount = 0;
const totalQuestions = 3;

function checkAnswer(btn, isCorrect) {
    // Prevent multiple clicks
    if (btn.parentElement.classList.contains('answered')) return;

    btn.parentElement.classList.add('answered');
    const buttons = btn.parentElement.querySelectorAll('.quiz-btn');

    // Disable all buttons in this question
    buttons.forEach(b => b.disabled = true);

    if (isCorrect) {
        btn.classList.add('btn-success');
        btn.classList.remove('btn-outline-secondary');
        score++;
    } else {
        btn.classList.add('btn-danger');
        btn.classList.remove('btn-outline-secondary');

        // Highlight the correct answer
        buttons.forEach(b => {
            if (b.getAttribute('onclick').includes('true')) {
                b.classList.add('btn-success');
                b.classList.remove('btn-outline-secondary');
            }
        });
    }

    answeredCount++;

    if (answeredCount === totalQuestions) {
        showResult();
    }
}

function showResult() {
    const resultDiv = document.getElementById('quiz-result');
    const scoreSpan = document.getElementById('score');
    const feedback = document.getElementById('feedback-msg');

    scoreSpan.textContent = score;
    resultDiv.classList.remove('d-none');

    if (score === 3) {
        feedback.textContent = "ممتاز! أنت خبير في الأنظمة الافتراضية 🎓";
    } else if (score === 2) {
        feedback.textContent = "جيد جداً! لديك فهم قوي للموضوع 👍";
    } else {
        feedback.textContent = "لا بأس، راجع المحتوى وحاول مرة أخرى! 💪";
    }
}

function resetQuiz() {
    score = 0;
    answeredCount = 0;

    // Reset UI
    document.querySelectorAll('.quiz-btn').forEach(btn => {
        btn.disabled = false;
        btn.classList.remove('btn-success', 'btn-danger');
        btn.classList.add('btn-outline-secondary');
        btn.parentElement.classList.remove('answered');
    });

    document.getElementById('quiz-result').classList.add('d-none');
}
