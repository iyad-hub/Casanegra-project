const toggle = document.getElementById('filterToggle');
  const cards = document.querySelectorAll('.card');
  const shopAllHim = document.getElementById('shopAllHim');
  const shopAllHer = document.getElementById('shopAllHer');
  const duration = 400;

  function filterProducts(gender) {
    cards.forEach(card => {
      const cardGender = card.getAttribute('data-gender');
      if (cardGender === gender) {
        card.style.display = 'flex';
        card.classList.remove('fade-out');
        void card.offsetWidth; // force reflow
        card.classList.add('fade-in');
      } else {
        card.classList.remove('fade-in');
        card.classList.add('fade-out');
        setTimeout(() => {
          card.style.display = 'none';
        }, duration);
      }
    });

    shopAllHim.style.display = gender === 'him' ? 'block' : 'none';
    shopAllHer.style.display = gender === 'her' ? 'block' : 'none';
  }

  toggle.addEventListener('change', () => {
    const gender = toggle.checked ? 'her' : 'him';
    filterProducts(gender);
  });

  window.addEventListener('DOMContentLoaded', () => {
    toggle.checked = false;
    filterProducts('him');
  });

const productCards = document.querySelectorAll('.card');
productCards.forEach(card => {
  card.addEventListener('click', () => {
    card.classList.add('show-added');

    setTimeout(() => {
      card.classList.remove('show-added');
    }, 2000);
  });
});
