let cart = [];
let wishlist = [];

const cartCount = document.getElementById("cartCount");
const wishlistCount = document.getElementById("wishlistCount");
const cartDrawer = document.getElementById("cartDrawer");
const cartOverlay = document.getElementById("cartOverlay");
const cartItems = document.getElementById("cartItems");
const cartTotal = document.getElementById("cartTotal");
const searchInput = document.getElementById("searchInput");
const productGrid = document.getElementById("productGrid");
const sortProducts = document.getElementById("sortProducts");
const mobileMenu = document.getElementById("mobileMenu");


/* =========================
   BUTTON GLOW
========================= */

document.addEventListener("click", function(event) {

  const button = event.target.closest("button");

  if (!button) return;

  button.classList.remove("glow-active");

  void button.offsetWidth;

  button.classList.add("glow-active");

});


/* =========================
   MOBILE MENU
========================= */

const menuButton = document.getElementById("menuButton");

if (menuButton) {

  menuButton.addEventListener("click", function() {

    mobileMenu.classList.toggle("show");

  });

}


document.querySelectorAll(".mobile-menu a").forEach(function(link) {

  link.addEventListener("click", function() {

    mobileMenu.classList.remove("show");

  });

});


/* =========================
   CART
========================= */

const cartButton = document.getElementById("cartButton");

if (cartButton) {

  cartButton.addEventListener("click", function() {

    cartDrawer.classList.add("open");

    cartOverlay.classList.add("show");

  });

}


document.getElementById("closeCart").addEventListener(
  "click",
  closeCart
);


cartOverlay.addEventListener("click", closeCart);


function closeCart() {

  cartDrawer.classList.remove("open");

  cartOverlay.classList.remove("show");

}


/* =========================
   ADD TO CART
========================= */

document.querySelectorAll(".add-cart").forEach(function(button) {

  button.addEventListener("click", function() {

    const card = button.closest(".product-card");

    const product = {

      name: button.dataset.name,

      price: Number(button.dataset.price),

      image: card.querySelector("img").src

    };


    cart.push(product);

    updateCart();


    button.textContent = "Added ✓";


    setTimeout(function() {

      button.textContent = "Add to Bag";

    }, 1000);

  });

});


/* =========================
   UPDATE CART
========================= */

function updateCart() {

  cartCount.textContent = cart.length;


  if (cart.length === 0) {

    cartItems.innerHTML =
      '<p class="empty-cart">Your bag is empty.</p>';

    cartTotal.textContent = "₦0";

    return;

  }


  cartItems.innerHTML = "";

  let total = 0;


  cart.forEach(function(item, index) {

    total += item.price;


    const cartItem =
      document.createElement("div");

    cartItem.className = "cart-item";


    cartItem.innerHTML = `

      <img
        src="${item.image}"
        alt="${item.name}"
      >

      <div class="cart-item-info">

        <h4>
          ${item.name}
        </h4>

        <p>
          ₦${item.price.toLocaleString()}
        </p>

      </div>

      <button
        class="remove-item"
        data-index="${index}"
      >
        ×
      </button>

    `;


    cartItems.appendChild(cartItem);

  });


  cartTotal.textContent =
    "₦" + total.toLocaleString();


  document.querySelectorAll(".remove-item")
    .forEach(function(button) {

      button.addEventListener("click", function() {

        const index =
          Number(button.dataset.index);

        cart.splice(index, 1);

        updateCart();

      });

    });

}


/* =========================
   WISHLIST
========================= */

document.querySelectorAll(".wishlist")
  .forEach(function(button) {

    button.addEventListener("click", function() {

      const card =
        button.closest(".product-card");

      const name =
        card.querySelector("h3").textContent;


      button.classList.toggle("liked");


      if (button.classList.contains("liked")) {

        button.textContent = "♥";

        wishlist.push(name);

      } else {

        button.textContent = "♡";

        wishlist =
          wishlist.filter(function(item) {

            return item !== name;

          });

      }


      wishlistCount.textContent =
        wishlist.length;

    });

  });


/* =========================
   CATEGORY FILTER
========================= */

document.querySelectorAll(".category")
  .forEach(function(button) {

    button.addEventListener("click", function() {

      document.querySelectorAll(".category")
        .forEach(function(item) {

          item.classList.remove("active");

        });


      button.classList.add("active");


      const category =
        button.dataset.category;


      document.querySelectorAll(".product-card")
        .forEach(function(card) {

          if (
            category === "all" ||
            card.dataset.category === category
          ) {

            card.style.display = "";

          } else {

            card.style.display = "none";

          }

        });

    });

  });


/* =========================
   SEARCH
========================= */

searchInput.addEventListener("input", function() {

  const searchTerm =
    searchInput.value.toLowerCase().trim();


  document.querySelectorAll(".product-card")
    .forEach(function(card) {

      const productName =
        card.querySelector("h3")
          .textContent
          .toLowerCase();


      const category =
        card.dataset.category.toLowerCase();


      if (
        productName.includes(searchTerm) ||
        category.includes(searchTerm)
      ) {

        card.style.display = "";

      } else {

        card.style.display = "none";

      }

    });

});


/* =========================
   SORT
========================= */

sortProducts.addEventListener("change", function() {

  const cards =
    Array.from(
      document.querySelectorAll(".product-card")
    );


  if (sortProducts.value === "low") {

    cards.sort(function(a, b) {

      return Number(a.dataset.price) -
             Number(b.dataset.price);

    });

  }


  if (sortProducts.value === "high") {

    cards.sort(function(a, b) {

      return Number(b.dataset.price) -
             Number(a.dataset.price);

    });

  }


  cards.forEach(function(card) {

    productGrid.appendChild(card);

  });

});


/* =========================
   SHOP BUTTON
========================= */

const shopButton =
  document.querySelector(".shop-button");


if (shopButton) {

  shopButton.addEventListener("click", function() {

    document.getElementById("shop")
      .scrollIntoView({
        behavior: "smooth"
      });

  });

}


/* =========================
   CHECKOUT
========================= */

const checkoutButton =
  document.querySelector(".checkout-button");


if (checkoutButton) {

  checkoutButton.addEventListener("click", function() {

    if (cart.length === 0) {

      alert("Your shopping bag is empty.");

      return;

    }


    alert(
      "Thank you for shopping with Velora! " +
      "Your checkout is ready."
    );

  });

}


/* =========================
   WISHLIST BUTTON
========================= */

const wishlistButton =
  document.getElementById("wishlistButton");


if (wishlistButton) {

  wishlistButton.addEventListener(
    "click",
    function() {

      if (wishlist.length === 0) {

        alert("Your wishlist is empty.");

      } else {

        alert(
          "You have " +
          wishlist.length +
          " item(s) in your wishlist."
        );

      }

    }
  );

}