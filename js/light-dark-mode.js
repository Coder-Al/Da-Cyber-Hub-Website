// gets our toggle button from the DOM
const themeButton = document.querySelector('.site-header__theme-toggle');

// links to html
const htmlElement = document.documentElement;

// changes mode
function changeTheme() {

  // gets current theme
const currentTheme = htmlElement.getAttribute('data-theme');

  if (currentTheme === 'dark') {
    htmlElement.setAttribute('data-theme','light');
    themeButton.setAttribute('aria-label', 'switch to light mode');
  } else {
    htmlElement.setAttribute('data-theme','dark');
    themeButton.setAttribute('aria-label', 'Switch to light mode');
  }
}

themeButton.addEventListener('click', changeTheme);