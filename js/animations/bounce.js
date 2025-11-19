// Efek bounce ringan menggunakan CSS animation
function bounce(element) {
    element.style.animation = 'bounce 0.6s ease-in-out';
}

// Tambahkan keyframes bounce ke CSS jika belum ada
// @keyframes bounce {
//     0%, 20%, 50%, 80%, 100% { transform: translateY(0); }
//     40% { transform: translateY(-30px); }
//     60% { transform: translateY(-15px); }
// }

// Contoh penggunaan: bounce(document.getElementById('myElement'));
