// Fade bertahap untuk daftar elemen
function staggerFade(elements, delay = 100) {
    elements.forEach((element, index) => {
        setTimeout(() => {
            element.style.opacity = '0';
            element.style.transition = 'opacity 0.5s ease-in-out';
            setTimeout(() => {
                element.style.opacity = '1';
            }, 10);
        }, index * delay);
    });
}

// Contoh penggunaan: staggerFade(document.querySelectorAll('.list-item'), 200);
