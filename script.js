  const menuIcon = document.querySelector('.menu-icon');
  const links = document.querySelector('.links');
  const head = document.querySelector('.head');
  const contentOne = document.querySelector('.hero-content')
  const cancelBtn = document.getElementById('btn');
  const exploreBtn = document.getElementById('exploreBtn');
  const liBtn = document.querySelectorAll('li')
  const header = document.querySelector('header')
  const aboutSection = document.querySelector('.About-Section')
  const resouceSection = document.querySelector('.resouceSection')
  const contactSection = document.querySelector('.contactSection')
  const navLinks = document.querySelectorAll('.nav-link')

  menuIcon.addEventListener('click', () => {
    links.style.display = 'block';
    menuIcon.style.display = 'none';
    contentOne.style.display = 'none';
    btn.style.display = 'inline-block';
  });

  btn.addEventListener('click', () => {
    links.style.display = 'none';
    menuIcon.style.display = 'inline-block';
    cancelBtn.style.display = 'none';
    contentOne.style.display = 'block';
  });

  // liBtn.forEach((li) => {
  //   li.addEventListener('click', (e) => {
  //     if (e.target.id === "homePage" ) {
        
  //     } else if (e.target === "contactPage") {
  //       aboutSection.style.display = 'flex';
  //       head.classList.remove('head');
  //       header.style.display = 'none';
  //     }
  //   })
  // });

  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      navLinks.forEach(nav => nav.classList.remove('active'));
      link.classList.add('active');
      if (link.parentElement.id === 'homePage') {
        header.style.display = 'flex';
        aboutSection.style.display = 'none';
        resouceSection.style.display = 'none';
        contactSection.style.display = 'none';
        head.classList.add('head');
      } else if (link.parentElement.id === 'aboutPage') {
        aboutSection.style.display = 'flex';
        head.classList.remove('head');
        header.style.display = 'none';
        resouceSection.style.display = 'none';
        contactSection.style.display = 'none';
      } else if (link.parentElement.id === 'resourcePage') {
        aboutSection.style.display = 'none';
        head.classList.remove('head');
        header.style.display = 'none';
        resouceSection.style.display = 'flex';
        contactSection.style.display = 'none';
      } else if (link.parentElement.id === 'contactPage') {
        aboutSection.style.display = 'none';
        head.classList.remove('head');
        header.style.display = 'none';
        resouceSection.style.display = 'none';
        contactSection.style.display = 'flex';
        
      }
    });
  })
  exploreBtn.addEventListener('click', () => {
      navLinks.forEach(nav => nav.classList.remove('active'));
      document.getElementById('resourcePage').classList.add('active');
        aboutSection.style.display = 'none';
        head.classList.remove('head');
        header.style.display = 'none';
        resouceSection.style.display = 'flex';
  });