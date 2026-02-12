document.addEventListener('DOMContentLoaded', () => {
    const cards = document.querySelectorAll('.card');

    cards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            card.style.animationPlayState = 'paused';
            card.style.zIndex = '10';
            card.style.transform = card.style.transform + ' scale(1.1)';
            card.style.background = 'rgba(255,255,255,0.1)';
            card.style.cursor = 'default';
        });

        card.addEventListener('mouseleave', () => {
            card.style.animationPlayState = 'running';
            card.style.zIndex = '2';
            card.style.background = 'rgba(16, 20, 30, 0.9)';
        });
    });

    console.log('Elevate Labs Demo App Loaded');
});
