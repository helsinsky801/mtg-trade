// Pengisian progress bar sederhana
function progressFill(progressBar, targetWidth = 100, duration = 1000) {
    let width = 0;
    const increment = targetWidth / (duration / 10);
    const timer = setInterval(() => {
        if (width >= targetWidth) {
            clearInterval(timer);
        } else {
            width += increment;
            progressBar.style.width = width + '%';
        }
    }, 10);
}

// Contoh penggunaan: progressFill(document.getElementById('progressBar'), 75, 2000);
