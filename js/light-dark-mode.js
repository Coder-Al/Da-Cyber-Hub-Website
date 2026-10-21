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
  } else {
    htmlElement.setAttribute('data-theme','dark');
  }
}

themeButton.addEventListener('click', changeTheme);