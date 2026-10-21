// dom access points
const menuBtn = document.querySelector('.site-header__menu-toggle');

const nav = document.querySelector('.site-header__nav');

const backdrop = document.querySelector('.site-header__backdrop'); 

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

}
// handles keyboard commands 
document.addEventListener('keydown', handleKeydown);

// keyboard focus state 
const firstNavLink = document.querySelector('.site-header__link');
firstNavLink.focus();