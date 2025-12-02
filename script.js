document.addEventListener("DOMContentLoaded", function() {

    // --- Efeito Typewriter (Máquina de Escrever) ---
    const typewriterElement = document.getElementById('typewriter');
    if (typewriterElement) {
        const phrases = ["Desenvolvedor Web", "Estudante de Análise de Sistemas", "Entusiasta de Tecnologia", "Futuro Dev Full-Stack"];
        let phraseIndex = 0;
        let charIndex = 0;
        let isDeleting = false;

        function type() {
            const currentPhrase = phrases[phraseIndex];
            
            if (isDeleting) {
                // Deleta caracteres
                typewriterElement.textContent = currentPhrase.substring(0, charIndex - 1);
                charIndex--;
            } else {
                // Adiciona caracteres
                typewriterElement.textContent = currentPhrase.substring(0, charIndex + 1);
                charIndex++;
            }

            // Define o tempo de digitação
            let typingSpeed = isDeleting ? 100 : 150;

            if (!isDeleting && charIndex === currentPhrase.length) {
                // Pausa no final da palavra
                typingSpeed = 2000;
                isDeleting = true;
            } else if (isDeleting && charIndex === 0) {
                // Passa para a próxima palavra
                isDeleting = false;
                phraseIndex = (phraseIndex + 1) % phrases.length;
            }

            setTimeout(type, typingSpeed);
        }
        
        type(); // Inicia o efeito
    }


    // --- Animação de Fade-in ao Rolar (Intersection Observer) ---
    // Esta é a forma moderna e eficiente de fazer animações de scroll
    
    const sectionsToFade = document.querySelectorAll('.fade-in-section');

    if (sectionsToFade.length) {
        const observerOptions = {
            root: null, // Observa em relação ao viewport
            rootMargin: '0px',
            threshold: 0.15 // 15% da seção precisa estar visível
        };

        const observerCallback = (entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-visible');
                    observer.unobserve(entry.target); // Para a animação não repetir
                }
            });
        };

        const observer = new IntersectionObserver(observerCallback, observerOptions);
        
        sectionsToFade.forEach(section => {
            observer.observe(section);
        });
    }

    // ...existing code...
    // --- Theme toggle (dark / light) ---
    const themeToggle = document.getElementById('theme-toggle');
    const themeIcon = document.getElementById('theme-icon');
    const body = document.body;
    const savedTheme = localStorage.getItem('theme');

    function applyTheme(theme) {
        if (theme === 'light') {
            body.classList.add('light-mode');
            if (themeIcon) themeIcon.className = 'bi bi-sun-fill';
        } else {
            body.classList.remove('light-mode');
            if (themeIcon) themeIcon.className = 'bi bi-moon-fill';
        }
        localStorage.setItem('theme', theme);
    }

    if (savedTheme) {
        applyTheme(savedTheme);
    } else {
        const prefersLight = window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches;
        applyTheme(prefersLight ? 'light' : 'dark');
    }

    if (themeToggle) {
        themeToggle.addEventListener('click', () => {
            const isLight = body.classList.contains('light-mode');
            applyTheme(isLight ? 'dark' : 'light');
        });
    }


});