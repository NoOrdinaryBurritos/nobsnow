// ! SHOW MENU ! //
const showMenu = (toggleId, navId) =>{
    const toggle = document.getElementById(toggleId),
    nav = document.getElementById(navId)
    
    // Validate that variables exist
    if(toggle && nav){
        toggle.addEventListener('click', ()=>{
            // Adds the show-menu class to the div tag
            nav.classList.toggle('show-menu')
        })
    }
}
showMenu('nav-toggle','nav-menu')

// ! REMOVE MENU MOBILE ! //
const navLink = document.querySelectorAll('.nav__link')

function linkAction(){
    const navMenu = document.getElementById('nav-menu')
    // Removes the show-menu class
    navMenu.classList.remove('show-menu')
}
navLink.forEach(n => n.addEventListener('click', linkAction))

// ! SCROLL SECTIONS ACTIVE LINK ! //
const sections = document.querySelectorAll('section[id]')

function scrollActive(){
    const scrollY = window.pageYOffset

    sections.forEach(current =>{
        const sectionHeight = current.offsetHeight
        const sectionTop = current.offsetTop - 50;
        sectionId = current.getAttribute('id')

        if(scrollY > sectionTop && scrollY <= sectionTop + sectionHeight){
            document.querySelector('.nav__menu a[href*=' + sectionId + ']').classList.add('active-link')
        }else{
            document.querySelector('.nav__menu a[href*=' + sectionId + ']').classList.remove('active-link')
        }
    })
}
window.addEventListener('scroll', scrollActive)

// ! CHANGE BACKGROUND HEADER ! // 
function scrollHeader(){
    const nav = document.getElementById('header')
    // When scroll is greater than 200 viewport height, add scroll header
    if(this.scrollY >= 200) nav.classList.add('scroll-header'); else nav.classList.remove('scroll-header')
}
window.addEventListener('scroll', scrollHeader)

// ! SHOW SCROLL TOP ! // 
function scrollTop(){
    const scrollTop = document.getElementById('scroll-top');
    // When scroll is higher than 560 viewport height, show scroll
    if(this.scrollY >= 560) scrollTop.classList.add('show-scroll'); else scrollTop.classList.remove('show-scroll')
}
window.addEventListener('scroll', scrollTop)

function scrollBot(){
    
}

// ! DARK LIGHT THEME ! // 
const themeButton = document.getElementById('theme-button')
const darkTheme = 'dark-theme'
const iconTheme = 'bx-sun'
window.addEventListener('scroll', scrollHeader)
// Previously selected topic (if user selected)
const selectedTheme = localStorage.getItem('selected-theme')
const selectedIcon = localStorage.getItem('selected-icon')

// Gets current theme by checking for dark mode
const getCurrentTheme = () => document.body.classList.contains(darkTheme) ? 'dark' : 'light'
const getCurrentIcon = () => themeButton.classList.contains(iconTheme) ? 'bx-moon' : 'bx-sun'

// Validates if topic is chosen
if (selectedTheme) {
  // Asks what the issue was to know dark mode status
  document.body.classList[selectedTheme === 'dark' ? 'add' : 'remove'](darkTheme)
  themeButton.classList[selectedIcon === 'bx-moon' ? 'add' : 'remove'](iconTheme)
}

// Activate / deactivate the theme manually with the button
themeButton.addEventListener('click', () => {
    // Add or remove the dark / icon theme
    document.body.classList.toggle(darkTheme)
    themeButton.classList.toggle(iconTheme)
    // Saves the theme and the current icon
    localStorage.setItem('selected-theme', getCurrentTheme())
    localStorage.setItem('selected-icon', getCurrentIcon())
})

// ! SCROLL REVEAL ANIMATION ! //
const sr = ScrollReveal({
    origin: 'top',
    distance: '30px',
    duration: 1500,
    reset: true
});

sr.reveal(`.home__data, .home__img,
            .home__carousel,
            .about__data, .about__img,
            .services__content, .menu__content,
            .section-title, .section-subtitle, .section-note,
            .menu__full, #locate-us,
            .app__data, .app__img,
            .contact__data, .contact__button,
            .footer__content`, {
    interval: 100
})

// ! HOME IMAGE CAROUSEL ! //
document.addEventListener('DOMContentLoaded', function() {
    let index = 0;
    const images = document.querySelectorAll('.home__carousel .home__img'); // Selects all images in the carousel

    function changeImage() {
        const currentIndex = index;
        index = (index + 1) % images.length; // Move to the next image
        images[index].classList.add('active'); // Adds active class to image being loaded (style.css 261-263)

        // Remove the active class from the current image after a delay
        // This seems weird, but it prevents a transition overlap
        setTimeout(() => {
            images[currentIndex].classList.remove('active');
        }, 1000); // This should be identical to transition duration (style.css 258)
    }

    // Changes image every 4 seconds
    // THIS is the value you want to change to shorten or lengthen the time a image displays!
    // Check the home__img class in style.css to change the animation length and effect :)
    setInterval(changeImage, 4000);
});

// ! SCROLL DOWN INDICATOR ! //
// TODO: Write this code better to make it easier to scale into other situations. //
// USED FOR index.html (113-117) //
document.addEventListener('DOMContentLoaded', function() {
    const scrollIndicator = document.getElementById('scroll-indicator');
    const aboutSection = document.getElementById('about'); // This is what determines the section to scroll to
    
    // Add click functionality that scrolls to specified section
    scrollIndicator.addEventListener('click', function() {
        aboutSection.scrollIntoView({ behavior: 'smooth' });
    });
    
    // Hides indicator when user starts scrolling
    function checkScrollIndicator() {
        const aboutPosition = aboutSection.offsetTop;
        const scrollPosition = window.scrollY;
        const windowHeight = window.innerHeight;
        
        // Hides indicator when section comes into view
        if (scrollPosition > windowHeight * 0.3) {
            scrollIndicator.classList.add('hidden');
        } else {
            scrollIndicator.classList.remove('hidden');
        }
    }
    
    window.addEventListener('scroll', checkScrollIndicator);
});

