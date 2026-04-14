document.addEventListener('DOMContentLoaded', function() {
    const pixelButtons = document.querySelectorAll('.pixel-button');
    
    pixelButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            this.style.transform = 'translateY(0px)';
            setTimeout(() => {
                this.style.transform = '';
            }, 100);
            
            console.log('Pixel click!');
        });
        
        button.addEventListener('mousedown', function() {
            this.style.boxShadow = '2px 2px 0 var(--dark-red)';
        });
        
        button.addEventListener('mouseup', function() {
            this.style.boxShadow = '4px 4px 0 var(--dark-red)';
        });
    });
    
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');
            if (targetId.startsWith('#') && targetId.length > 1) {
                e.preventDefault();
                const targetElement = document.querySelector(targetId);
                if (targetElement) {
                    targetElement.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }
        });
    });
    
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('pixel-visible');
            }
        });
    }, observerOptions);
    
    document.querySelectorAll('.category-card, .game-promo').forEach(el => {
        observer.observe(el);
    });
});

function updateCartCount() {
    fetch('/cart/count/')
        .then(response => response.json())
        .then(data => {
            const cartCount = document.getElementById('cartCount');
            if (cartCount) {
                cartCount.textContent = data.count;
            }
        });
}

document.addEventListener('DOMContentLoaded', function() {
    updateCartCount();
    
    setInterval(updateCartCount, 10000);
});