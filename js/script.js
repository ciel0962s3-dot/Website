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