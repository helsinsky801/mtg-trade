// Efek ketik teks sederhana
function typingEffect(element, text, speed = 100) {
    let i = 0;
    element.textContent = '';
    const timer = setInterval(() => {
        if (i < text.length) {
            element.textContent += text.charAt(i);
            i++;
        } else {
            clearInterval(timer);
        }
    }, speed);
}

// Contoh penggunaan: typingEffect(document.getElementById('myElement'), 'Hello World!');
