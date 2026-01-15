/**
 * AXION-CUBE 2026
 * Final Production Script (Vanilla JS)
 */

document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Инициализация иконок
    if (window.lucide) {
        lucide.createIcons();
    }

    // 2. Мобильное меню
    const burger = document.getElementById('burger');
    const mobileMenu = document.getElementById('mobile-menu');
    const mobileLinks = document.querySelectorAll('.mobile-nav__link');

    const toggleMenu = () => {
        burger.classList.toggle('active');
        mobileMenu.classList.toggle('active');
        document.body.style.overflow = mobileMenu.classList.contains('active') ? 'hidden' : '';
    };

    if (burger) {
        burger.addEventListener('click', toggleMenu);
        mobileLinks.forEach(link => link.addEventListener('click', toggleMenu));
    }

    // 3. Математическая капча
    let captchaResult;
    const captchaLabel = document.getElementById('captcha-question');
    const captchaInput = document.getElementById('captcha-answer');

    function generateCaptcha() {
        if (!captchaLabel) return;
        const a = Math.floor(Math.random() * 10) + 1;
        const b = Math.floor(Math.random() * 10) + 1;
        captchaResult = a + b;
        captchaLabel.textContent = `${a} + ${b} = ?`;
    }
    generateCaptcha();

    // 4. Валидация телефона и формы
    const contactForm = document.getElementById('contact-form');
    const phoneInput = document.getElementById('phone-input');
    const successMsg = document.getElementById('success-msg');

    if (phoneInput) {
        phoneInput.addEventListener('input', (e) => {
            e.target.value = e.target.value.replace(/\D/g, '');
        });
    }

    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const userAnswer = parseInt(captchaInput.value);

            if (userAnswer !== captchaResult) {
                alert('Ошибка: Неверный ответ капчи. Попробуйте еще раз.');
                generateCaptcha();
                captchaInput.value = '';
                return;
            }

            // Имитация отправки
            const submitBtn = contactForm.querySelector('button[type="submit"]');
            submitBtn.disabled = true;
            submitBtn.innerHTML = '<span>Отправка...</span>';

            setTimeout(() => {
                successMsg.classList.add('active');
                if (window.lucide) lucide.createIcons();
            }, 1000);
        });
    }

    // 5. Анимация появления (Intersection Observer)
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                const counter = entry.target.querySelector('.stat-card__value');
                if (counter && !counter.classList.contains('counted')) {
                    animateValue(counter);
                }
            }
        });
    }, { threshold: 0.15 });

    document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

    // 6. Функция анимации чисел
    function animateValue(obj) {
        const target = parseInt(obj.getAttribute('data-target'));
        const duration = 2000;
        const startTime = performance.now();

        function update(currentTime) {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            obj.innerText = Math.floor(progress * target);
            if (progress < 1) {
                requestAnimationFrame(update);
            } else {
                obj.innerText = target + (obj.innerText.includes('+') ? '+' : '');
                obj.classList.add('counted');
            }
        }
        requestAnimationFrame(update);
    }

    // 7. Аккордеон и Tilt-эффект (Интерактив)
    document.querySelectorAll('.accordion__header').forEach(header => {
        header.addEventListener('click', () => {
            const item = header.parentElement;
            const isActive = item.classList.contains('active');
            document.querySelectorAll('.accordion__item').forEach(el => el.classList.remove('active'));
            if (!isActive) item.classList.add('active');
        });
    });

    document.querySelectorAll('.eco-card, .about-card').forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            const rotateX = (y - centerY) / 25;
            const rotateY = (centerX - x) / 25;
            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-5px)`;
            
            const glow = card.querySelector('.about-card__glow');
            if (glow) {
                glow.style.left = `${x}px`;
                glow.style.top = `${y}px`;
            }
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = `perspective(1000px) rotateX(0) rotateY(0) translateY(0)`;
        });
    });

    // 8. Cookie Popup
    const cookiePopup = document.getElementById('cookie-popup');
    if (cookiePopup && !localStorage.getItem('cookies-accepted')) {
        setTimeout(() => cookiePopup.classList.add('show'), 2000);
        document.getElementById('cookie-accept').addEventListener('click', () => {
            localStorage.setItem('cookies-accepted', 'true');
            cookiePopup.classList.remove('show');
        });
    }
});

// Глобальная функция сброса для кнопки в окне успеха
window.resetForm = () => {
    const form = document.getElementById('contact-form');
    if (form) {
        form.reset();
        document.getElementById('success-msg').classList.remove('active');
        const submitBtn = form.querySelector('button[type="submit"]');
        submitBtn.disabled = false;
        submitBtn.innerHTML = '<span>Отправить заявку</span>';
        // Обновляем капчу при сбросе
        const a = Math.floor(Math.random() * 10) + 1;
        const b = Math.floor(Math.random() * 10) + 1;
        window.captchaResult = a + b;
        document.getElementById('captcha-question').textContent = `${a} + ${b} = ?`;
    }
};