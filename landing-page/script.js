const mainImage = document.querySelector('.main-image');
const thumbnails = document.querySelectorAll('.gallery img');

function initGallery() {
    if (!thumbnails.length) return;

    thumbnails[0].classList.add('active');
    mainImage.src = thumbnails[0].src;

    thumbnails.forEach(thumbnail => {
        thumbnail.addEventListener('click', () => {
            changeMainImage(thumbnail);
        });
    });
}

function changeMainImage(thumbnail) {
    mainImage.src = thumbnail.src;

    thumbnails.forEach(img => img.classList.remove('active'));
    thumbnail.classList.add('active');
}

initGallery();



const hamburger = document.querySelector('.hamburger');
const mobileMenu = document.querySelector('.mobile-menu');
const mobileLinks = document.querySelectorAll('.mobile-menu ul li');

function openMenu() {
    mobileMenu.classList.add('show');
    hamburger.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeMenu() {
    mobileMenu.classList.remove('show');
    hamburger.classList.remove('active');
    document.body.style.overflow = '';
}

function toggleMenu() {
    mobileMenu.classList.contains('show') ? closeMenu() : openMenu();
}

hamburger.addEventListener('click', toggleMenu);



mobileLinks.forEach(link => {
    link.addEventListener('click', closeMenu);
});


document.addEventListener('click', (e) => {
    const clickedOutside =
        mobileMenu.classList.contains('show') &&
        !mobileMenu.contains(e.target) &&
        !hamburger.contains(e.target);

    if (clickedOutside) {
        closeMenu();
    }
});

const faqItems = document.querySelectorAll('.faq-item');

faqItems.forEach(item => {
    const question = item.querySelector('.faq-question');

    question.addEventListener('click', () => {
        // Fecha os outros
        faqItems.forEach(i => {
            if (i !== item) i.classList.remove('active');
        });

        // Abre/fecha o atual
        item.classList.toggle('active');
    });
});

const animatedElements = document.querySelectorAll('[data-animate]');

const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('show');
            observer.unobserve(entry.target); // anima só uma vez
        }
    });
}, {
    threshold: 0.2
});

animatedElements.forEach(el => observer.observe(el));

