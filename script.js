const navMenu   = document.querySelector('.nav__menu')
const navToggle = document.querySelector('.nav__toggle')

// Toggle menu (open / close)
navToggle.addEventListener('click', (e) => {
    e.stopPropagation() // чтобы клик не дошёл до document
    navMenu.classList.toggle('show-menu')
})

// Close menu when clicking outside
document.addEventListener('click', (e) => {
    if (
        navMenu.classList.contains('show-menu') &&
        !navMenu.contains(e.target)
    ) {
        navMenu.classList.remove('show-menu')
    }
})

// Close menu on link click
document.querySelectorAll('.nav__link').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('show-menu')
    })
})


document.querySelector('.btn-apple').addEventListener("click",function() {
    document.querySelector('.apple-content').classList.remove('hidden');
    document.querySelector('.banana-content').classList.add('hidden');
    document.querySelector('.mango-content').classList.add('hidden');
});

document.querySelector('.btn-banana').addEventListener("click",function() {
    document.querySelector('.apple-content').classList.add('hidden');
    document.querySelector('.banana-content').classList.remove('hidden');
    document.querySelector('.mango-content').classList.add('hidden');
});

document.querySelector('.btn-mango').addEventListener("click",function() {
    document.querySelector('.apple-content').classList.add('hidden');
    document.querySelector('.banana-content').classList.add('hidden');
    document.querySelector('.mango-content').classList.remove('hidden');
});

// BG
document.querySelector('.btn-apple').addEventListener("click",function() {
    document.querySelector('.bg-apple').classList.remove('hidden');
    document.querySelector('.bg-banana').classList.add('hidden');
    document.querySelector('.bg-mango').classList.add('hidden');
});

document.querySelector('.btn-banana').addEventListener("click",function() {
    document.querySelector('.bg-apple').classList.add('hidden');
    document.querySelector('.bg-banana').classList.remove('hidden');
    document.querySelector('.bg-mango').classList.add('hidden');
});

document.querySelector('.btn-mango').addEventListener("click",function() {
    document.querySelector('.bg-apple').classList.add('hidden');
    document.querySelector('.bg-banana').classList.add('hidden');
    document.querySelector('.bg-mango').classList.remove('hidden');
});



// ACTIVE
document.querySelector('.btn-apple').addEventListener("click",function() {
    document.querySelector('.btn-apple').classList.add('active');
    document.querySelector('.btn-banana').classList.remove('active');
    document.querySelector('.btn-mango').classList.remove('active');
});

document.querySelector('.btn-banana').addEventListener("click",function() {
    document.querySelector('.btn-apple').classList.remove('active');
    document.querySelector('.btn-banana').classList.add('active');
    document.querySelector('.btn-mango').classList.remove('active');
});

document.querySelector('.btn-mango').addEventListener("click",function() {
    document.querySelector('.btn-apple').classList.remove('active');
    document.querySelector('.btn-banana').classList.remove('active');
    document.querySelector('.btn-mango').classList.add('active');
});


