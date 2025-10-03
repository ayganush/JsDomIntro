document.addEventListener('DOMContentLoaded', () => {
  // Favorilər
const hearts = document.querySelectorAll('.heart');
  hearts.forEach(heartDiv => {
    heartDiv.addEventListener('click', (e) => {
      const card = e.target.closest('.card');
      const heartIcon = card.querySelector('.heart i');
      const cardData = {
        title: card.querySelector('.cardTitle').textContent,
        price: card.querySelector('.cardPrice').textContent,
        img: card.querySelector('img').src
      };

      let favorites = JSON.parse(localStorage.getItem('favorites')) || [];

      if (!heartIcon.classList.contains('fa-solid')) {
        heartIcon.classList.remove('fa-regular');
        heartIcon.classList.add('fa-solid', 'text-danger');
        favorites.push(cardData);
      } else {
        heartIcon.classList.remove('fa-solid', 'text-danger');
        heartIcon.classList.add('fa-regular');
        favorites = favorites.filter(fav => fav.title !== cardData.title);
      }

      localStorage.setItem('favorites', JSON.stringify(favorites));
    });
  });

  // Səbət
  const cartButtons = document.querySelectorAll('.shopBtn');
  cartButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      const card = e.target.closest('.card');
      const cardData = {
        title: card.querySelector('.cardTitle').textContent,
        price: card.querySelector('.cardPrice').textContent,
        img: card.querySelector('img').src
      };

      let cart = JSON.parse(localStorage.getItem('cart')) || [];

      if (!cart.some(item => item.title === cardData.title)) {
        cart.push(cardData);
        localStorage.setItem('cart', JSON.stringify(cart));
        alert(`${cardData.title} səbətə əlavə olundu!`);
      } else {
        alert(`${cardData.title} artıq səbətdədir!`);
      }
    });
  });

  // Navbar klikləri
  const cartIcon = document.getElementById('cart');
  const favIcon = document.getElementById('favorites');

  cartIcon.addEventListener('click', () => {
    window.location.href = 'cart.html';
  });

  favIcon.addEventListener('click', () => {
    window.location.href = 'favorites.html';
  });
});
