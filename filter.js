const searchBar = document.getElementById("searchBar");
const checkboxes = document.querySelectorAll(".filters input");
const products = document.querySelectorAll(".product-card");

function filterProducts() {
  const query = searchBar.value.toLowerCase();
  const selectedPrices = Array.from(checkboxes)
    .filter(cb => cb.checked)
    .map(cb => cb.value);

  products.forEach(card => {
    const name = card.dataset.name.toLowerCase();
    const price = parseInt(card.dataset.price);
    let priceMatch = selectedPrices.length === 0;

    if (selectedPrices.includes("low") && price <= 499) priceMatch = true;
    if (selectedPrices.includes("mid") && price >= 500 && price <= 999) priceMatch = true;
    if (selectedPrices.includes("high") && price > 999) priceMatch = true;

    const match = name.includes(query) && priceMatch;
    card.style.display = match ? "block" : "none";
  });
}

searchBar.addEventListener("input", filterProducts);
checkboxes.forEach(cb => cb.addEventListener("change", filterProducts));
