// list all prodcuts f
var products = [
  { id: "sourdough", name: "Sourdough Loaf" },
  { id: "wheat", name: "Whole Wheat Bread" },
  { id: "baguette", name: "Baguette" },
  { id: "focaccia", name: "Focaccia" },
  { id: "croissant", name: "Croissant" },
  { id: "danish", name: "Danish" },
  { id: "cinnamon", name: "Cinnamon Roll" },
  { id: "tart", name: "Fruit Tart" },
  { id: "cake-small", name: "Small Cake" },
  { id: "cake-medium", name: "Medium Cake" },
  { id: "cake-large", name: "Large Cake" }
];

// this array holds the ids of the favorites
var favorites = [];

// definin functions for favs

function loadFavorites() {
  var saved = localStorage.getItem("northStarFavorites");
  if (saved) {
    favorites = JSON.parse(saved);
  }
}

function saveFavorites() {
  localStorage.setItem("northStarFavorites", JSON.stringify(favorites));
}

function renderFavorites() {
  var list = document.getElementById("favorites-list");
  var empty = document.getElementById("favorites-empty");
  if (!list) {
    return;
  }
  list.innerHTML = "";
  if (favorites.length === 0) {
    if (empty) {
      empty.style.display = "block";
    }
    return;
  }
  if (empty) {
    empty.style.display = "none";
  }
  for (var i = 0; i < favorites.length; i++) {
    var product = findProduct(favorites[i]);
    if (product) {
      var item = document.createElement("li");
      item.textContent = product.name;
      list.appendChild(item);
    }
  }
}

function findProduct(id) {
  for (var i = 0; i < products.length; i++) {
    if (products[i].id === id) {
      return products[i];
    }
  }
  return null;
}

function toggleFavorite(id, checked) {
  if (checked) {
    if (favorites.indexOf(id) === -1) {
      favorites.push(id);
    }
  } else {
    var index = favorites.indexOf(id);
    if (index !== -1) {
      favorites.splice(index, 1);
    }
  }
  saveFavorites();
  renderFavorites();
}

function setupFavoriteCheckboxes() {
  var boxes = document.querySelectorAll(".favorite-checkbox");
  for (var i = 0; i < boxes.length; i++) {
    var box = boxes[i];
    var id = box.getAttribute("data-id");
    if (favorites.indexOf(id) !== -1) {
      box.checked = true;
    }
    box.addEventListener("change", function () {
      var boxId = this.getAttribute("data-id");
      toggleFavorite(boxId, this.checked);
    });
  }
}