document.addEventListener('DOMContentLoaded', () => {
  const hearts = document.querySelectorAll('.heart');
  const cartButtons = document.querySelectorAll('.shopBtn');


  cartButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      const card = e.target.closest('.card');
      const cardTitle = card.querySelector('.cardTitle').textContent;
      const cardPrice = card.querySelector('.cardPrice').textContent;
      const cardImg = card.querySelector('img').src;

      let cart = JSON.parse(localStorage.getItem('cart')) || [];

      
      if (!cart.some(item => item.title === cardTitle)) {
        cart.push({ title: cardTitle, price: cardPrice, img: cardImg });
        localStorage.setItem('cart', JSON.stringify(cart));
        alert(`${cardTitle} səbətə əlavə olundu!`);
      }
    });
  });
 

  // Navbar 
  const cartIcon = document.getElementById('cart');
  const favIcon = document.getElementById('favorites');

  cartIcon.addEventListener('click', () => {
    window.location.href = 'cart.html'; 
  });

  favIcon.addEventListener('click', () => {
    window.location.href = 'favorites.html'; 
  });
});
