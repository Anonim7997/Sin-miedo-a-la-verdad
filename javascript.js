// script.js
function blinkText() {
    const element = document.querySelector('#inicio h1');
    setInterval(() => {
        element.style.visibility = (element.style.visibility === 'hidden' ? 'visible' : 'hidden');
    }, 500);
}

window.onload = blinkText;