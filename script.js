document.addEventListener('DOMContentLoaded', function() {
    
    // --- 1. CONFIGURAÇÃO DA ANIMAÇÃO DE ENTRADA (SCROLL REVEAL) ---
    
    const animationClasses = [
        '.animate-fade-in-up', '.animate-fade-in-left', '.animate-fade-in-right', 
        '.animate-pop-in', '.animate-slide-in-left', '.animate-slide-in-right'
    ];
    
    const animatedElements = document.querySelectorAll(animationClasses.join(', '));

    const observerOptions = {
        root: null, 
        rootMargin: '0px',
        threshold: 0.2 // 20% do elemento visível
    };

    const observerCallback = (entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const element = entry.target;
                
                // Dispara a animação (classe 'is-visible' no CSS)
                element.classList.add('is-visible');
                
                // Para de observar o elemento
                observer.unobserve(element);
            }
        });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);

    animatedElements.forEach(element => {
        // Trata o delay
        const delayClass = Array.from(element.classList).find(cls => cls.startsWith('delay-'));
        
        if (delayClass) {
            const delayIndex = parseInt(delayClass.split('-')[1]);
            // Define o atraso de transição no CSS
            element.style.transitionDelay = `${delayIndex * 0.2}s`; 
        }
        
        // Inicia a observação
        observer.observe(element);
    });


    // --- 2. SMOOTH SCROLL PARA LINKS INTERNOS ---
    
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (href.length > 1) { 
                e.preventDefault();

                document.querySelector(href).scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });

}); 