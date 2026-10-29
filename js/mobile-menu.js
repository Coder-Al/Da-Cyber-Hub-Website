// dom access points
const menuBtn = document.querySelector('.site-header__menu-toggle');

const nav = document.querySelector('.site-header__nav');

const backdrop = document.querySelector('.site-header__backdrop'); 

const navLinks = nav.querySelectorAll('.site-header__link');

const firstLink = navLinks[0];

const lastLink = navLinks[navLinks.length - 1];
console.log(navLinks.length);

const desktopQuery = window.matchMedia('(min-width: 900px)');

console.log(desktopQuery.matches);

// menu control function
function toggleMenu() {
  nav.classList.toggle('is-open');

  const isOpen = nav.classList.contains('is-open');

  menuBtn.setAttribute('aria-expanded',isOpen);
  
  // displays and hides backdrop
  backdrop.hidden = !isOpen;
  menuBtn.classList.toggle('is-open');

  nav.inert =!isOpen;

  if(isOpen === true) {
    firstNavLink.focus();
  } else {
    menuBtn.focus();
  }
}

// opens and closes menu when clicked
menuBtn.addEventListener('click', toggleMenu);

//closes the menu when it's clicked off screen

backdrop.addEventListener('click',toggleMenu);

// checks for event keydown 
function handleKeydown(event) {
  if (event.key === 'Escape' && nav.classList.contains('is-open')) {
  toggleMenu();
  }
// This applies when the tab key is being used
if (event.key === 'Tab'&& nav.classList.contains('is-open')) {
  const focusedElement = document.activeElement;
  if (focusedElement === lastLink && !event.shiftKey) {
    event.preventDefault();
    menuBtn.focus();
  }

 // Handle Shift + Tab from the X button
  if (focusedElement === firstLink && event.shiftKey) {
    event.preventDefault();
    menuBtn.focus();
}
// Handle Tab from the X button
  if (focusedElement === menuBtn && event.shiftKey) {
    event.preventDefault();
    lastLink.focus();
  }
  if (focusedElement === menuBtn && !event.shiftKey) {
    event.preventDefault();
    firstLink.focus();
  }
}
}

// handles keyboard commands 
document.addEventListener('keydown', handleKeydown);

// keyboard focus state 
const firstNavLink = document.querySelector('.site-header__link');

function syncNavigation () {
  if (desktopQuery.matches) {
    nav.inert = false;
    nav.classList.remove('is-open')
    menuBtn.classList.remove('is-open');
    backdrop.hidden = true;
    menuBtn.setAttribute('aria-expanded', 'false');
  } else {
    const isOpen = nav.classList.contains('is-open');
    nav.inert =!isOpen;
  }
}
syncNavigation();
desktopQuery.addEventListener('change', syncNavigation);
