// Check if cart container exists (on cart.html)
const cartContainer = document.getElementById("cart-items");

// DOM loaded
document.addEventListener("DOMContentLoaded", () => {
  // Handle "Add to Cart" buttons
  const buttons = document.querySelectorAll(".add-to-cart");
  buttons.forEach(button => {
    button.addEventListener("click", (e) => {
      e.preventDefault();
      const item = {
        name: button.dataset.name,
        price: parseFloat(button.dataset.price),
        image: button.dataset.image
      };

      let cart = JSON.parse(localStorage.getItem("cart")) || [];
      cart.push(item);
      localStorage.setItem("cart", JSON.stringify(cart));
      alert(`${item.name} added to cart!`);
    });
  });

  // Load cart if on cart page
  if (cartContainer) {
    loadCart();
  }
});

// Load cart contents
function loadCart() {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  cartContainer.innerHTML = "";
  let total = 0;

  cart.forEach((item, index) => {
    total += item.price;
    const itemDiv = document.createElement("div");
    itemDiv.className = "col-lg-3 col-md-4 mb-1";
    itemDiv.innerHTML = `
      <div class="card">
        <img src="${item.image}" class="card-img-top" alt="${item.name}">
        <div class="card-body">
          <h5 class="card-title">${item.name}</h5>
          <p class="card-text">$${item.price.toFixed(2)}</p>
          <button class="btn btn-danger" onclick="removeItem(${index})">Remove</button>
        </div>
      </div>
    `;
    cartContainer.appendChild(itemDiv);
  });

  document.getElementById("total").textContent = `Total: $${total.toFixed(2)}`;
}


function removeItem(index) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  cart.splice(index, 1);
  localStorage.setItem("cart", JSON.stringify(cart));
  loadCart(); 
}
