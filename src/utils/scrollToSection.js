export function scrollToSection(event, id) {
  event.preventDefault();
  const scroll = () => {
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else if (id === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  if (window.location.hash && window.location.hash !== '#/') {
    window.location.hash = '#/';
    window.setTimeout(scroll, 80);
  } else {
    scroll();
  }
}
