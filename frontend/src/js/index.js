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

listenNavToggle();
