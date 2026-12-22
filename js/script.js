const header = document.querySelector('.pc-header');

window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});

const ham = document.querySelector('.hamburger');
const menu = document.querySelector('.sp-nav');

ham.addEventListener('click', () => {
    ham.classList.toggle('active');
    menu.classList.toggle('open');
});

const side = document.querySelector('.profile-side');
const hero = document.querySelector('.hero');

window.addEventListener('scroll', () => {
    const heroRect = hero.getBoundingClientRect();

    if (heroRect.top < window.innerHeight && heroRect.bottom > 0) {
        side.classList.add('white');
    } else {
        side.classList.remove('white');
    }
});