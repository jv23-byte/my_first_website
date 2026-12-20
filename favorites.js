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

// error display

function showError(fieldId, message) {
  var error = document.getElementById(fieldId + "-error");
  if (error) {
    error.textContent = message;
    error.style.display = "block";
  }
}

function clearError(fieldId) {
  var error = document.getElementById(fieldId + "-error");
  if (error) {
    error.textContent = "";
    error.style.display = "none";
  }
}

// form validat

function validateForm(event) {
  var name = document.getElementById("name");
  var email = document.getElementById("email");
  var details = document.getElementById("item-details");
  var valid = true;

  clearError("name");
  clearError("email");
  clearError("item-details");

  if (name.value.trim() === "") {
    showError("name", "Please enter your name.");
    valid = false;
  }

  if (email.value.trim() === "") {
    showError("email", "Please enter your email.");
    valid = false;
  } else if (email.value.indexOf("@") === -1 || email.value.indexOf(".") === -1) {
    showError("email", "Please enter a valid email address.");
    valid = false;
  }

  if (details.value.trim().length < 10) {
    showError("item-details", "Please write at least 10 characters.");
    valid = false;
  }

  if (!valid) {
    event.preventDefault();
  }
}

function loadFormData() {
  var savedName = localStorage.getItem("northStarName");
  var savedEmail = localStorage.getItem("northStarEmail");
  var name = document.getElementById("name");
  var email = document.getElementById("email");
  if (name && savedName) {
    name.value = savedName;
  }
  if (email && savedEmail) {
    email.value = savedEmail;
  }
}

function saveFormData() {
  var name = document.getElementById("name");
  var email = document.getElementById("email");
  if (name) {
    localStorage.setItem("northStarName", name.value);
  }
  if (email) {
    localStorage.setItem("northStarEmail", email.value);
  }
}

// entry
function start() {
  loadFavorites();
  setupFavoriteCheckboxes();
  renderFavorites();

  var form = document.getElementById("contact-form");
  if (form) {
    loadFormData();
    form.addEventListener("submit", validateForm);
    var name = document.getElementById("name");
    var email = document.getElementById("email");
    if (name) {
      name.addEventListener("blur", saveFormData);
    }
    if (email) {
      email.addEventListener("blur", saveFormData);
    }
  }
}

document.addEventListener("DOMContentLoaded", start);