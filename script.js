// ==========================================================================
// INITIALIZE ICONS & SCRIPTS
// ==========================================================================
document.addEventListener('DOMContentLoaded', () => {
    // Initialize Lucide Icons
    if (typeof lucide !== 'undefined') {
        lucide.createIcons();
    }

    // Initialize Menu Toggle
    initMobileNav();

    // Initialize Subtitle Typing Animation
    initTypingAnimation();

    // Initialize Scroll Reveal Animations
    initScrollReveal();
});

// ==========================================================================
// MOBILE NAVIGATION MENU
// ==========================================================================
function initMobileNav() {
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');

    if (navToggle && navMenu) {
        navToggle.addEventListener('click', () => {
            navMenu.classList.toggle('nav-menu-active');
            
            // Toggle icon menu / close
            const icon = navToggle.querySelector('i');
            if (icon) {
                const isOpened = navMenu.classList.contains('nav-menu-active');
                icon.setAttribute('data-lucide', isOpened ? 'x' : 'menu');
                lucide.createIcons();
            }
        });

        // Close menu on link click (for mobile experience)
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('nav-menu-active');
                const icon = navToggle.querySelector('i');
                if (icon) {
                    icon.setAttribute('data-lucide', 'menu');
                    lucide.createIcons();
                }
            });
        });
    }
}

// ==========================================================================
// DYNAMIC TYPING ANIMATION (HERO SECTION)
// ==========================================================================
function initTypingAnimation() {
    const typedTextSpan = document.getElementById('typed-text');
    const textArray = ["Secure Cyber Solutions", "AI-Powered Platforms", "Modern Web Apps", "Robust Codebases"];
    const typingSpeed = 100;
    const erasingSpeed = 50;
    const newTextDelay = 2000; // Delay between words
    let textArrayIndex = 0;
    let charIndex = 0;

    function type() {
        if (charIndex < textArray[textArrayIndex].length) {
            typedTextSpan.textContent += textArray[textArrayIndex].charAt(charIndex);
            charIndex++;
            setTimeout(type, typingSpeed);
        } else {
            setTimeout(erase, newTextDelay);
        }
    }

    function erase() {
        if (charIndex > 0) {
            typedTextSpan.textContent = textArray[textArrayIndex].substring(0, charIndex - 1);
            charIndex--;
            setTimeout(erase, erasingSpeed);
        } else {
            textArrayIndex++;
            if (textArrayIndex >= textArray.length) textArrayIndex = 0;
            setTimeout(type, typingSpeed + 500);
        }
    }

    if (typedTextSpan) {
        setTimeout(type, 1000);
    }
}

// ==========================================================================
// SCROLL REVEAL ANIMATIONS (INTERSECTION OBSERVER)
// ==========================================================================
function initScrollReveal() {
    const revealElements = document.querySelectorAll('.scroll-reveal');
    
    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('reveal-active');
                // Optional: stop observing once revealed
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.15, // trigger when 15% of the element is visible
        rootMargin: "0px 0px -50px 0px"
    });

    revealElements.forEach(el => {
        observer.observe(el);
    });
}

// ==========================================================================
// CLIPBOARD COPY UTILITY
// ==========================================================================
function copyText(elementId, buttonElement) {
    const textToCopy = document.getElementById(elementId).innerText;
    
    navigator.clipboard.writeText(textToCopy).then(() => {
        // Show tooltip success state
        const tooltip = buttonElement.querySelector('.tooltip');
        const icon = buttonElement.querySelector('i');
        
        if (tooltip) {
            tooltip.innerText = "Copied!";
            tooltip.style.opacity = "1";
        }
        
        if (icon) {
            icon.setAttribute('data-lucide', 'check');
            lucide.createIcons();
        }

        // Reset state after 2 seconds
        setTimeout(() => {
            if (tooltip) {
                tooltip.innerText = "Copy";
                tooltip.style.opacity = "0";
            }
            if (icon) {
                icon.setAttribute('data-lucide', 'copy');
                lucide.createIcons();
            }
        }, 2000);
    }).catch(err => {
        console.error('Could not copy text: ', err);
    });
}

// ==========================================================================
// CONTACT FORM HANDLER (MOCK ACTION)
// ==========================================================================
function handleFormSubmit(event) {
    event.preventDefault();
    
    const form = event.target;
    const submitBtn = document.getElementById('submitBtn');
    const feedback = document.getElementById('formFeedback');
    
    // Disable inputs & show loading state
    submitBtn.disabled = true;
    const originalBtnText = submitBtn.innerHTML;
    submitBtn.innerHTML = `<span>Sending...</span> <i data-lucide="loader-2" class="animate-spin"></i>`;
    lucide.createIcons();
    
    // Simulate API network request (1.5 seconds)
    setTimeout(() => {
        // Clear form fields
        form.reset();
        
        // Restore submit button
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalBtnText;
        lucide.createIcons();
        
        // Show success message
        if (feedback) {
            feedback.innerText = "Message sent successfully! Sai Harshitha Alla will contact you soon.";
            feedback.classList.add('success');
            
            // Clear message after 5 seconds
            setTimeout(() => {
                feedback.classList.remove('success');
                feedback.innerText = "";
            }, 5000);
        }
    }, 1500);
}
