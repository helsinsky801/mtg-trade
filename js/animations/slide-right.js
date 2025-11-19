// Animasi slide dari kanan menggunakan CSS transition
function slideRight(element) {
    element.style.transform = 'translateX(100%)';
    element.style.transition = 'transform 0.5s ease-in-out';
    setTimeout(() => {
        element.style.transform = 'translateX(0)';
    }, 10);
}

// Contoh penggunaan: slideRight(document.getElementById('myElement'));
