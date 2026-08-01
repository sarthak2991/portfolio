document.addEventListener('DOMContentLoaded', () => {
  const nav = document.querySelector('.nav');
  const navLinks = document.querySelector('.nav-links');
  
  // Close mobile nav when clicking links
  document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('nav-links-active');
    });
  });
  
  // Header shadow shift on scroll
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      nav.classList.add('scrolled');
    } else {
      nav.classList.remove('scrolled');
    }
  });
  
  // Scroll Reveal Observer
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, {
    threshold: 0.15,
  });
  
  const revealElements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');
  revealElements.forEach((element) => {
    observer.observe(element);
  });
  
  const form = document.querySelector('.contact-form');
if (form) {
  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const submitBtn = form.querySelector('.submit-button');
    const originalBtnText = submitBtn.textContent;

    // Show loading state
    submitBtn.textContent = 'Sending...';
    submitBtn.disabled = true;

    // Get input fields
    const name = form.querySelector('input[type="text"]').value;
    const email = form.querySelector('input[type="email"]').value;
    const message = form.querySelector('textarea').value;

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          access_key: 'YOUR_ACCESS_KEY_HERE', // Paste your Access Key from Step 1
          name: name,
          email: email,
          message: message,
          subject: `New Portfolio Message from ${name}`
        })
      });

      const result = await response.json();

      if (result.success) {
        // Render success banner inline
        showFormNotice('✓ Thank you! Your message has been sent to my inbox.', 'success');
        form.reset();
      } else {
        showFormNotice('Something went wrong. Please try emailing me directly.', 'error');
      }
    } catch (error) {
      showFormNotice('Network error. Please try again later.', 'error');
    } finally {
      // Reset button
      submitBtn.textContent = originalBtnText;
      submitBtn.disabled = false;
    }
  });
}

// Helper function for user feedback
function showFormNotice(message, type) {
  const form = document.querySelector('.contact-form');
  
  // Remove existing alert if present
  const existingNotice = form.querySelector('.form-notice');
  if (existingNotice) existingNotice.remove();

  const notice = document.createElement('div');
  notice.className = `form-notice ${type}`;
  notice.textContent = message;

  form.appendChild(notice);

  setTimeout(() => {
    notice.remove();
  }, 5000);
}
});