const menuBtn = document.getElementById('mobile-menu');
const nav = document.getElementById('nav-menu');

menuBtn.addEventListener('click', () => {
    nav.classList.toggle('active');
    nav.style.display = nav.style.display === 'flex' ? 'none' : 'flex';
    nav.style.flexDirection = 'column';
    nav.style.position = 'absolute';
    nav.style.top = '60px';
    nav.style.width = '100%';
    nav.style.background = '#0F172A';
});

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});


