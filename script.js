const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');
const navItems = document.querySelectorAll('.nav-links a');
const slides = document.querySelectorAll('.slide');
const sliderTrack = document.querySelector('.slider-track');
const prevButton = document.querySelector('.slider-btn.prev');
const nextButton = document.querySelector('.slider-btn.next');
const joinNowBtn = document.getElementById('join-now');
const contactSection = document.getElementById('contact');
const themeToggle = document.getElementById('theme-toggle');
const contactForm = document.getElementById('contact-form');
let activeSlide = 0;

if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', () => {
        navLinks.classList.toggle('active');
    });
}

navItems.forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
    });
});

// Theme toggle
if (themeToggle) {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
        document.body.classList.add('dark-mode');
        themeToggle.textContent = '☀️';
    }

    themeToggle.addEventListener('click', () => {
        document.body.classList.toggle('dark-mode');
        const isDark = document.body.classList.contains('dark-mode');
        themeToggle.textContent = isDark ? '☀️' : '🌙';
        localStorage.setItem('theme', isDark ? 'dark' : 'light');
    });
}

// Contact form
if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const formData = new FormData(contactForm);
        const name = formData.get('name');
        const email = formData.get('email');
        const message = formData.get('message');

        try {
            const response = await fetch('/api/contact', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ name, email, message })
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.error || 'Unable to submit the form.');
            }

            alert(data.message || 'Thank you! Your message has been sent.');
            contactForm.reset();
        } catch (error) {
            alert(error.message || 'There was a problem sending your message.');
        }
    });
}

if (joinNowBtn && contactSection) {
    joinNowBtn.addEventListener('click', () => {
        contactSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
}

// Scroll animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animate');
        }
    });
}, observerOptions);

document.querySelectorAll('.animate-on-scroll').forEach(el => {
    observer.observe(el);
});

// Plan selection and price slider (existing code)
const planCards = document.querySelectorAll('.plan-card');
const selectedPlanEl = document.getElementById('selected-plan');
const selectedPriceEl = document.getElementById('selected-price');
const selectedDescEl = document.getElementById('selected-description');
const priceSlider = document.getElementById('price-slider');
const customPriceEl = document.getElementById('custom-price');

function setActivePlan(card) {
    if (!card) return;
    planCards.forEach((item) => item.classList.toggle('active', item === card));
    const plan = card.dataset.plan;
    const price = Number(card.dataset.price);
    const description = card.dataset.description;

    if (selectedPlanEl) {
        selectedPlanEl.textContent = plan;
    }

    if (selectedPriceEl) {
        selectedPriceEl.textContent = `₦${price.toLocaleString('en-NG')}`;
    }

    if (selectedDescEl) {
        selectedDescEl.textContent = description;
    }

    if (priceSlider) {
        priceSlider.value = price;
    }

    if (customPriceEl) {
        customPriceEl.textContent = price.toLocaleString('en-NG');
    }
}

function getClosestPlan(price) {
    if (price >= 28000) return planCards[2];
    if (price >= 15000) return planCards[1];
    return planCards[0];
}

if (planCards.length) {
    planCards.forEach((card) => {
        card.addEventListener('click', () => setActivePlan(card));
    });
    setActivePlan(planCards[0]);
}

if (priceSlider && customPriceEl) {
    priceSlider.addEventListener('input', () => {
        const selectedValue = Number(priceSlider.value);
        customPriceEl.textContent = selectedValue.toLocaleString('en-NG');
        const matchedPlan = getClosestPlan(selectedValue);
        if (matchedPlan) {
            setActivePlan(matchedPlan);
        }
    });
}

function updateSlide(index) {
    slides.forEach((slide, slideIndex) => {
        slide.classList.toggle('active', slideIndex === index);
    });

    if (sliderTrack && slides[index]) {
        const slide = slides[index];
        const offset = slide.offsetLeft - (sliderTrack.clientWidth - slide.offsetWidth) / 2;
        sliderTrack.scrollTo({ left: offset, behavior: 'smooth' });
    }
}

function showNext() {
    activeSlide = (activeSlide + 1) % slides.length;
    updateSlide(activeSlide);
}

function showPrev() {
    activeSlide = (activeSlide - 1 + slides.length) % slides.length;
    updateSlide(activeSlide);
}

if (nextButton) {
    nextButton.addEventListener('click', showNext);
}

if (prevButton) {
    prevButton.addEventListener('click', showPrev);
}

// Optional small autoplay for the slider
let sliderTimer = setInterval(showNext, 6000);

const sliderSection = document.querySelector('.slider');
if (sliderSection) {
    sliderSection.addEventListener('mouseenter', () => clearInterval(sliderTimer));
    sliderSection.addEventListener('mouseleave', () => {
        sliderTimer = setInterval(showNext, 6000);
    });
}
