// Animasi rotasi menggunakan CSS transition
function rotate(element, degrees = 360) {
    element.style.transition = 'transform 0.5s ease-in-out';
    element.style.transform = `rotate(${degrees}deg)`;
    setTimeout(() => {
        element.style.transform = 'rotate(0deg)';
    }, 500);
}

// Contoh penggunaan: rotate(document.getElementById('myElement'), 180);
