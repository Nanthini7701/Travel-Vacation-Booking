
  const minusBtn = document.querySelector('.qty-btn:first-child');
  const plusBtn = document.querySelector('.qty-btn:last-child');
  const qtyDisplay = document.querySelector('.quantity-box span');
  const totalEl = document.getElementById('total');
  const discountEl = document.getElementById('discount');
  const applyBtn = document.getElementById('applyCoupon');
  const couponInput = document.getElementById('couponInput');

  let quantity = 1;
  let price = 25000;
  let discount = 0;

  function updateTotal() {
    let total = (price * quantity) - discount;
    totalEl.textContent = `Rs.${total}`;
  }

  minusBtn.addEventListener('click', () => {
    if (quantity > 1) {
      quantity--;
      qtyDisplay.textContent = quantity;
      updateTotal();
    }
  });

  plusBtn.addEventListener('click', () => {
    quantity++;
    qtyDisplay.textContent = quantity;
    updateTotal();
  });

  applyBtn.addEventListener('click', () => {
    if (couponInput.value.toLowerCase() === 'travel5k') {
      discount = 5000;
      discountEl.textContent = `Rs.${discount}`;
      updateTotal();
      alert('Coupon Applied Successfully!');
    } else {
      alert('Invalid Coupon Code!');
    }
  });

