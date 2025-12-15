document.querySelectorAll('.rg-faq__question').forEach(q=>{
    q.addEventListener('click',()=>{
        const item=q.parentElement
        item.classList.toggle('active')
        const a=item.querySelector('.rg-faq__answer')
        a.style.maxHeight=item.classList.contains('active')?a.scrollHeight+'px':0
    })
})

// ---------------------------
document.addEventListener('DOMContentLoaded', () => {
    const box = document.getElementById('consentBox')
    if (!box) return

    if (localStorage.getItem('cookieConsent')) {
        box.classList.add('hidden')
        return
    }

    const accept = document.getElementById('consentAccept')
    const reject = document.getElementById('consentReject')

    const close = (value) => {
        localStorage.setItem('cookieConsent', value)
        box.classList.add('hidden')
    }

    accept.addEventListener('click', () => close('accepted'))
    reject.addEventListener('click', () => close('rejected'))
})

// ----------------------------
const burger = document.querySelector('.rg-burger');
const mobileMenu = document.querySelector('.rg-mobile');
const mobileLinks = document.querySelectorAll('.rg-mobile__nav a');

burger.addEventListener('click', () => {
    burger.classList.toggle('active');
    mobileMenu.classList.toggle('active');
    document.body.classList.toggle('rg-lock');
});

mobileMenu.addEventListener('click', (e) => {
    if (e.target === mobileMenu) {
        closeMenu();
    }
});

mobileLinks.forEach(link => {
    link.addEventListener('click', closeMenu);
});

function closeMenu() {
    burger.classList.remove('active');
    mobileMenu.classList.remove('active');
    document.body.classList.remove('rg-lock');
}
