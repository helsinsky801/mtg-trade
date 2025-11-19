// Animasi fade-in ringan menggunakan CSS transition
function fadeIn(element) {
    element.style.opacity = '0';
    element.style.transition = 'opacity 0.5s ease-in-out';
    setTimeout(() => {
        element.style.opacity = '1';
    }, 10);
}

// Contoh penggunaan: fadeIn(document.getElementById('myElement'));
