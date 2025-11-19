// Trading Website JavaScript

// Modal functionality
function openModal(modalId) {
  const modal = document.getElementById(modalId);
  modal.style.display = 'block';
  document.body.style.overflow = 'hidden';
}

function closeModal(modalId) {
  const modal = document.getElementById(modalId);
  modal.style.display = 'none';
  document.body.style.overflow = 'auto';
}

// Close modal when clicking outside
window.onclick = function(event) {
  if (event.target.classList.contains('modal')) {
    event.target.style.display = 'none';
    document.body.style.overflow = 'auto';
  }
}

// Smooth scrolling for navigation
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  });
});

// Animation on scroll
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('fade-in');
    }
  });
}, observerOptions);

document.querySelectorAll('.card, .section').forEach(el => {
  observer.observe(el);
});

// Quiz functionality
function checkAnswer(questionId, correctAnswer) {
  const selected = document.querySelector(`input[name="${questionId}"]:checked`);
  const resultDiv = document.getElementById(`result-${questionId}`);

  if (!selected) {
    resultDiv.innerHTML = '<p style="color: #e94560;">Silakan pilih jawaban!</p>';
    return;
  }

  if (selected.value === correctAnswer) {
    resultDiv.innerHTML = '<p style="color: #4CAF50;">Jawaban benar! 🎉</p>';
  } else {
    resultDiv.innerHTML = '<p style="color: #e94560;">Jawaban salah. Coba lagi!</p>';
  }
}

// Progress tracking
let progress = 0;
function updateProgress() {
  progress += 25;
  const progressBar = document.getElementById('progress-bar');
  if (progressBar) {
    progressBar.style.width = progress + '%';
  }
  if (progress >= 100) {
    openModal('completion-modal');
  }
}

// Form validation
function validateForm(formId) {
  const form = document.getElementById(formId);
  const inputs = form.querySelectorAll('input[required], textarea[required]');
  let isValid = true;

  inputs.forEach(input => {
    if (!input.value.trim()) {
      input.style.borderColor = '#e94560';
      isValid = false;
    } else {
      input.style.borderColor = '#4CAF50';
    }
  });

  if (isValid) {
    openModal('success-modal');
  }

  return false;
}

// Dynamic content loading
function loadContent(page) {
  // This would typically load content via AJAX
  console.log(`Loading content for ${page}`);
  // For demo purposes, we'll just show an alert
  alert(`Navigating to ${page} page`);
}

// Hamburger menu functionality
function toggleMenu() {
  const sidebar = document.querySelector('.sidebar');
  const overlay = document.querySelector('.overlay');
  const hamburger = document.querySelector('.hamburger');

  sidebar.classList.toggle('active');
  overlay.classList.toggle('active');
  hamburger.classList.toggle('active');
}

function closeMenu() {
  const sidebar = document.querySelector('.sidebar');
  const overlay = document.querySelector('.overlay');
  const hamburger = document.querySelector('.hamburger');

  sidebar.classList.remove('active');
  overlay.classList.remove('active');
  hamburger.classList.remove('active');
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
  console.log('Trading website loaded successfully!');

  // Add click handlers for all buttons
  document.querySelectorAll('.btn').forEach(btn => {
    btn.addEventListener('click', function(e) {
      e.preventDefault();
      const action = this.getAttribute('data-action');
      if (action) {
        if (action.startsWith('modal-')) {
          openModal(action);
        } else if (action === 'quiz-check') {
          const questionId = this.getAttribute('data-question');
          const correctAnswer = this.getAttribute('data-correct');
          checkAnswer(questionId, correctAnswer);
        } else if (action === 'progress') {
          updateProgress();
        }
      }
    });
  });

  // Add close handlers for modal close buttons
  document.querySelectorAll('.close').forEach(closeBtn => {
    closeBtn.addEventListener('click', function() {
      const modal = this.closest('.modal');
      closeModal(modal.id);
    });
  });
});
