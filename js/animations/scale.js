// Animasi scale up/down menggunakan CSS transition
function scale(element, scaleValue = 1.1) {
    element.style.transition = 'transform 0.3s ease-in-out';
    element.style.transform = `scale(${scaleValue})`;
    setTimeout(() => {
        element.style.transform = 'scale(1)';
    }, 300);
}

// Contoh penggunaan: scale(document.getElementById('myElement'), 1.2);
