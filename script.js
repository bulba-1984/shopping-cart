function updateTotal() {
  let total = 0;
  document.querySelectorAll(".cart-item").forEach(item => {
    let price = 
parseInt(item.querySelector(".price").getAttribute("data-price"));
    let quantity = parseInt(item.querySelector(".quantity").innerText);
    total += price * quantity;
    item.querySelector(".price").innerText = (price * quantity) + " €";
  });
  document.getElementById("total").innerText = total;
}

// Bouton +
document.querySelectorAll(".increase").forEach(btn => {
  btn.addEventListener("click", function() {
    let quantitySpan = this.previousElementSibling;
    quantitySpan.innerText = parseInt(quantitySpan.innerText) + 1;
    updateTotal();
  });
});

// Bouton -
document.querySelectorAll(".decrease").forEach(btn => {
  btn.addEventListener("click", function() {
    let quantitySpan = this.nextElementSibling;
    let current = parseInt(quantitySpan.innerText);
    if (current > 1) {
      quantitySpan.innerText = current - 1;
      updateTotal();
    }
  });
});

// Supprimer un article
document.querySelectorAll(".delete").forEach(btn => {
  btn.addEventListener("click", function() {
    this.parentElement.remove();
    updateTotal();
  });
});

// Bouton like ❤️
document.querySelectorAll(".like").forEach(btn => {
  btn.addEventListener("click", function() {
    this.classList.toggle("liked");
    this.innerText = this.classList.contains("liked") ? "❤️" : "♡";
  });
});

// Initialisation
updateTotal();
