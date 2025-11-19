// Animasi gelombang sederhana menggunakan transform
function wave(element, amplitude = 10, frequency = 0.1) {
    let time = 0;
    const animate = () => {
        time += frequency;
        const y = Math.sin(time) * amplitude;
        element.style.transform = `translateY(${y}px)`;
        requestAnimationFrame(animate);
    };
    animate();
}

// Contoh penggunaan: wave(document.getElementById('myElement'), 5, 0.05);
