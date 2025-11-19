// Efek glow saat hover menggunakan CSS transition
function addHoverGlow(element, glowColor = 'rgba(255, 255, 255, 0.5)') {
    element.addEventListener('mouseenter', () => {
        element.style.boxShadow = `0 0 10px ${glowColor}`;
        element.style.transition = 'box-shadow 0.3s ease-in-out';
    });
    element.addEventListener('mouseleave', () => {
        element.style.boxShadow = '';
    });
}

// Contoh penggunaan: addHoverGlow(document.getElementById('myElement'), 'rgba(0, 255, 0, 0.5)');
