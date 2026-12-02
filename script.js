const filterButtons = document.querySelectorAll('[data-filter]');
const products = document.querySelectorAll('.product');
filterButtons.forEach((button) => {
  button.addEventListener('click', () => {
    filterButtons.forEach((item) => item.classList.remove('active'));
    button.classList.add('active');
    const filter = button.dataset.filter;
    products.forEach((product) => {
      product.hidden = filter !== 'all' && product.dataset.type !== filter;
    });
  });
});

document.querySelector('.newsletter form').addEventListener('submit', (event) => {
  event.preventDefault();
  const button = event.currentTarget.querySelector('button');
  button.textContent = 'You’re in ✓';
});

document.querySelector('.menu-toggle').addEventListener('click', () => {
  document.querySelector('.nav-left').classList.toggle('open');
  document.querySelector('.nav-right').classList.toggle('open');
});
