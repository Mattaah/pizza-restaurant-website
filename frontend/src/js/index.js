function toggleNavBar()
{
    const navLinks = document.querySelector('.nav-links');
    let hasAtb = navLinks.hasAttribute('id', 'display-nav');
    if (hasAtb)
    { navLinks.removeAttribute('id', 'display-nav'); }
    else
    { navLinks.setAttribute('id', 'display-nav'); }
}

function listenNavToggle()
{
    const navMenuIcon = document.getElementById('hamburger-icon');
    navMenuIcon.addEventListener('click', (e) => {
        e.preventDefault();
        toggleNavBar();
    });
}

function duplicateScroll()
{
    const scrollerBox = document.querySelectorAll('.scroller-inner');
    scrollerBox.forEach((scroller) => {
        const cards = Array.from(scroller.children);
        cards.forEach((card) => {
            let dup = card.cloneNode(true);
            dup.setAttribute('aria-hidden', true);
            scroller.appendChild(dup);
        });
    });
}

function createScrollAnimation()
{
    const scrollerOuter = document.querySelectorAll('.scroller');
    scrollerOuter.forEach((scroller) => {
        scroller.setAttribute('data-animated', true);
    });

    duplicateScroll();
}

function init()
{
    listenNavToggle();
    
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches)
    { createScrollAnimation(); }
}

init();
