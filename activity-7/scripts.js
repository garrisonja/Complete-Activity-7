
var products = [
  {
    id: 1,
    name: "Wireless Noise-Cancelling Headphones",
    description: "Premium over-ear headphones with 30-hour battery life, active noise cancellation, and studio-quality sound.",
    price: 149.99,
    category: "electronics",
    image: null,
    emoji: "🎧"
  },
  {
    id: 2,
    name: "Merino Wool Crewneck",
    description: "Sustainably sourced merino wool sweater. Naturally temperature-regulating, itch-free, and built to last.",
    price: 89.00,
    category: "clothing",
    image: null,
    emoji: "🧥"
  },
  {
    id: 3,
    name: "JavaScript: The Good Parts",
    description: "Douglas Crockford's essential guide to the most elegant and reliable features of JavaScript. A must-read.",
    price: 34.95,
    category: "books",
    image: null,
    emoji: "📗"
  },
  {
    id: 4,
    name: "4K Portable Monitor",
    description: "15.6\" USB-C 4K display weighing just 800g. Plug-and-play with any laptop or phone. Perfect for travel.",
    price: 299.00,
    category: "electronics",
    image: null,
    emoji: "🖥️"
  },
  {
    id: 5,
    name: "Trail Running Jacket",
    description: "Ultralight waterproof shell jacket with taped seams and packable hood. Ready for any weather on the trail.",
    price: 129.00,
    category: "clothing",
    image: null,
    emoji: "🏃"
  },
  {
    id: 6,
    name: "Mechanical Keyboard",
    description: "Compact TKL layout with Cherry MX switches, RGB backlighting, and aircraft-grade aluminium chassis.",
    price: 119.00,
    category: "electronics",
    image: null,
    emoji: "⌨️"
  },
  {
    id: 7,
    name: "You Don't Know JS",
    description: "Kyle Simpson's deep-dive series into the core mechanisms of JavaScript. Six books covering scope, closures, async, and more.",
    price: 49.95,
    category: "books",
    image: null,
    emoji: "📘"
  },
  {
    id: 8,
    name: "Slim Chino Trousers",
    description: "Classic straight-leg chinos in stretch cotton twill. Versatile enough for the office or the weekend.",
    price: 65.00,
    category: "clothing",
    image: null,
    emoji: "👖"
  }
];

var state = {
  searchQuery: "",
  activeCategory: "all"
};

/**
 * Generates an HTML string for a single product card.
 * @param {Object} product
 * @returns {string}
 */
function createProductCardHTML(product) {
  var formattedPrice = "$" + product.price.toFixed(2);

  var imageHTML = product.image
    ? '<img class="card-image" src="' + product.image + '" alt="' + product.name + '" />'
    : '<div class="card-image-placeholder">' + product.emoji + '</div>';

  return (
    '<article class="product-card" data-id="' + product.id + '">' +
      imageHTML +
      '<div class="card-body">' +
        '<span class="card-category">' + product.category + '</span>' +
        '<h2 class="card-name">' + product.name + '</h2>' +
        '<p class="card-description">' + product.description + '</p>' +
        '<div class="card-footer">' +
          '<span class="card-price">' + formattedPrice + '</span>' +
          '<button class="card-btn">View Details</button>' +
        '</div>' +
      '</div>' +
    '</article>'
  );
}

/**
 * Displays the full catalog (or filtered subset) in the grid.
 * @param {Object[]} productsToShow
 */
function displayCatalog(productsToShow) {
  var grid = document.getElementById("product-grid");
  var emptyState = document.getElementById("emptyState");
  var resultsCount = document.getElementById("resultsCount");

  grid.innerHTML = "";

  if (productsToShow.length === 0) {
    emptyState.classList.remove("hidden");
    resultsCount.textContent = "No products found";
  } else {
    emptyState.classList.add("hidden");

    productsToShow.forEach(function (product) {
      grid.innerHTML += createProductCardHTML(product);
    });

    var total = products.length;
    var showing = productsToShow.length;
    resultsCount.textContent = showing === total
      ? "Showing all " + total + " products"
      : "Showing " + showing + " of " + total + " products";
  }
}

function updateClearFiltersBtn() {
  var btn = document.getElementById("clearFiltersBtn");
  var hasFilter = state.searchQuery !== "" || state.activeCategory !== "all";
  btn.classList.toggle("hidden", !hasFilter);
}

/**
 * Returns products filtered by the current search query and category.
 * Uses filter() for both criteria.
 * @returns {Object[]}
 */
function getFilteredProducts() {
  var query = state.searchQuery.toLowerCase();
  var category = state.activeCategory;

  return products.filter(function (product) {
    var matchesSearch = query === "" ||
      product.name.toLowerCase().indexOf(query) !== -1 ||
      product.description.toLowerCase().indexOf(query) !== -1;

    var matchesCategory = category === "all" || product.category === category;

    return matchesSearch && matchesCategory;
  });
}


function applyFilters() {
  var filtered = getFilteredProducts();
  displayCatalog(filtered);
  updateClearFiltersBtn();
}


function resetFilters() {
  state.searchQuery = "";
  state.activeCategory = "all";

  document.getElementById("searchInput").value = "";
  document.getElementById("clearSearchBtn").classList.add("hidden");

  document.querySelectorAll(".cat-btn").forEach(function (btn) {
    btn.classList.toggle("active", btn.dataset.category === "all");
  });

  applyFilters();
}


var searchInput = document.getElementById("searchInput");
var clearSearchBtn = document.getElementById("clearSearchBtn");

searchInput.addEventListener("input", function () {
  state.searchQuery = searchInput.value;
  clearSearchBtn.classList.toggle("hidden", searchInput.value === "");
  applyFilters();
});

clearSearchBtn.addEventListener("click", function () {
  searchInput.value = "";
  state.searchQuery = "";
  clearSearchBtn.classList.add("hidden");
  searchInput.focus();
  applyFilters();
});

// Category filter buttons
document.querySelector(".category-buttons").addEventListener("click", function (e) {
  if (!e.target.classList.contains("cat-btn")) return;

  document.querySelectorAll(".cat-btn").forEach(function (btn) {
    btn.classList.remove("active");
  });
  e.target.classList.add("active");

  state.activeCategory = e.target.dataset.category;
  applyFilters();
});

// Clear all filters button
document.getElementById("clearFiltersBtn").addEventListener("click", resetFilters);

document.getElementById("resetBtn").addEventListener("click", resetFilters);


applyFilters();

console.log("=== scripts.js initialised — " + products.length + " products loaded ===");