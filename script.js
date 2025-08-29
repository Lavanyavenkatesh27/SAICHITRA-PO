// Mobile nav toggle + small UI niceties
const navToggle = document.querySelector('.nav-toggle')
const nav = document.getElementById('site-nav')

if (navToggle && nav){
  navToggle.addEventListener('click', () => {
    const open = nav.style.display === 'flex'
    nav.style.display = open ? 'none' : 'flex'
    navToggle.setAttribute('aria-expanded', String(!open))
  })
}

// Update copyright year
document.getElementById('year').textContent = new Date().getFullYear()
