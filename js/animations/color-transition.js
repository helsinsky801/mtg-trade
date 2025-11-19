// Transisi warna menggunakan CSS transition
function colorTransition(element, newColor = '#ff0000') {
    element.style.transition = 'color 0.5s ease-in-out, background-color 0.5s ease-in-out';
    element.style.color = newColor;
    element.style.backgroundColor = newColor;
    setTimeout(() => {
        element.style.color = '';
        element.style.backgroundColor = '';
    }, 500);
}

// Contoh penggunaan: colorTransition(document.getElementById('myElement'), '#00ff00');
