// ============================================
//   ALASKA SÂN BANH – MAIN JAVASCRIPT
// ============================================

// Navbar scroll effect
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  if (window.scrollY > 60) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});

// Hamburger menu for mobile
const hamburger = document.getElementById('hamburger');
const navLinks = document.querySelector('.nav-links');
const btnNav = document.querySelector('.btn-nav');
hamburger.addEventListener('click', () => {
  navLinks.style.display = navLinks.style.display === 'flex' ? 'none' : 'flex';
  navLinks.style.position = 'fixed';
  navLinks.style.flexDirection = 'column';
  navLinks.style.top = '72px';
  navLinks.style.left = '0';
  navLinks.style.right = '0';
  navLinks.style.background = 'rgba(6,13,10,0.98)';
  navLinks.style.padding = '20px';
  navLinks.style.gap = '20px';
  navLinks.style.backdropFilter = 'blur(20px)';
  navLinks.style.borderBottom = '1px solid rgba(0,230,118,0.15)';
});

// Close menu when clicking a link
document.querySelectorAll('.nav-links a').forEach(a => {
  a.addEventListener('click', () => {
    navLinks.style.display = 'none';
  });
});

// Set min date for booking to today
const ngayDat = document.getElementById('ngay-dat');
if (ngayDat) {
  const today = new Date();
  const yyyy = today.getFullYear();
  const mm = String(today.getMonth() + 1).padStart(2, '0');
  const dd = String(today.getDate()).padStart(2, '0');
  ngayDat.min = `${yyyy}-${mm}-${dd}`;
  ngayDat.value = `${yyyy}-${mm}-${dd}`;
}


// Intersection Observer for scroll animations
const observerOptions = {
  threshold: 0.12,
  rootMargin: '0px 0px -40px 0px'
};
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }, i * 80);
      observer.unobserve(entry.target);
    }
  });
}, observerOptions);

// Animate cards and amenity items
document.querySelectorAll('.card, .amenity-item, .contact-item, .note-item').forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(30px)';
  el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
  observer.observe(el);
});

// Number counter animation for hero stats
function animateCounter(el, target, duration = 1800) {
  let start = 0;
  const isPlus = target.toString().includes('+');
  const isStar = target.toString().includes('★');
  const numTarget = parseFloat(target.toString().replace(/[^0-9.]/g, ''));
  const step = numTarget / (duration / 16);

  const timer = setInterval(() => {
    start += step;
    if (start >= numTarget) {
      start = numTarget;
      clearInterval(timer);
    }
    const isDecimal = !Number.isInteger(numTarget);
    const display = isDecimal ? start.toFixed(1) : Math.floor(start);
    
    // Preserve the original suffix (like ★ or ' sao')
    const originalText = target.toString();
    const suffix = originalText.replace(/[0-9.]/g, '');
    el.textContent = display + suffix;
  }, 16);
}

// Run counters when hero section is visible
const statNumbers = document.querySelectorAll('.stat-number');
const heroObserver = new IntersectionObserver((entries) => {
  if (entries[0].isIntersecting) {
    statNumbers.forEach(el => {
      animateCounter(el, el.textContent);
    });
    heroObserver.disconnect();
  }
}, { threshold: 0.5 });

const heroStats = document.querySelector('.hero-stats');
if (heroStats) heroObserver.observe(heroStats);

// Smooth active nav highlight
const sections = document.querySelectorAll('section[id]');
const navAnchors = document.querySelectorAll('.nav-links a');
window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(sec => {
    if (window.scrollY >= sec.offsetTop - 100) {
      current = sec.getAttribute('id');
    }
  });
  navAnchors.forEach(a => {
    a.style.color = a.getAttribute('href') === '#' + current
      ? 'var(--green-bright)'
      : '';
  });
}, { passive: true });

// Chat Widget Toggle
const chatWidget = document.getElementById('chat-widget');
const chatToggle = document.getElementById('chat-toggle');
if (chatWidget && chatToggle) {
  const iconOpen = chatToggle.querySelector('.chat-icon-open');
  const iconClose = chatToggle.querySelector('.chat-icon-close');
  
  chatToggle.addEventListener('click', () => {
    chatWidget.classList.toggle('active');
    if (chatWidget.classList.contains('active')) {
      iconOpen.style.display = 'none';
      iconClose.style.display = 'block';
    } else {
      iconOpen.style.display = 'block';
      iconClose.style.display = 'none';
    }
  });

  // Close when clicking outside
  document.addEventListener('click', (e) => {
    if (!chatWidget.contains(e.target) && chatWidget.classList.contains('active')) {
      chatWidget.classList.remove('active');
      iconOpen.style.display = 'block';
      iconClose.style.display = 'none';
    }
  });
}
