const token = localStorage.getItem("token");

if (!token) {

  window.location.href = "login.html";

}
const images = [

  "https://images.unsplash.com/photo-1523275335684-37898b6baf30",

  "https://images.unsplash.com/photo-1491553895911-0055eca6402d",

  "https://images.unsplash.com/photo-1505740420928-5e560c06d30e",

  "https://images.unsplash.com/photo-1512436991641-6745cdb1723d"

];

let currentIndex = 0;

const slideImage =
  document.getElementById("slideImage");

setInterval(() => {

  currentIndex++;

  if (currentIndex >= images.length) {

    currentIndex = 0;

  }

slideImage.style.opacity = 0;

setTimeout(() => {

  slideImage.src =
    images[currentIndex];

  slideImage.style.opacity = 1;

}, 500);

}, 3000);

// GET PRODUCTS
async function getProducts() {

  const response = await fetch(
    "http://localhost:5000/api/products"
  );

  const products = await response.json();

  const productsDiv =
    document.getElementById("products");

  const search =
    document
      .getElementById("search")
      .value
      .toLowerCase();

  productsDiv.innerHTML = "";

  products
    .filter((product) =>
      product.name
        .toLowerCase()
        .includes(search)
    )

    .forEach((product) => {

      productsDiv.innerHTML += `

        <div   class="card" onclick="window.location.href='product.html?id=${product._id}'" >

          <img
          src="${product.image}"
          width="200"
          

</a>

          <h2>${product.name}</h2>

          <p>₹${product.price}</p>
          <p class="rating">
            ⭐⭐⭐⭐⭐
          </p>

          <button onclick="event.stopPropagation();
          addToCart('${product._id}')">
            🛒 Add To Cart
          </button>

        </div>

      `;

    });

}

getProducts();

// SEARCH
document
  .getElementById("search")
  .addEventListener("input", getProducts);

// ADD TO CART
async function addToCart(productId) {

  const token =
    localStorage.getItem("token");

  const response = await fetch(

    "http://localhost:5000/api/cart",

    {

      method: "POST",

      headers: {

        "Content-Type":
          "application/json",

        Authorization:
          `Bearer ${token}`

      },

      body: JSON.stringify({

        productId

      })

    }

  );

  const data = await response.json();

  console.log(data);
  showToast();

}

// LOGOUT
function logout() {

  localStorage.removeItem("token");

  window.location.href =
    "login.html";

}
function showToast() {

  const toast =
    document.getElementById("toast");

  toast.classList.add("show");

  setTimeout(() => {

    toast.classList.remove("show");

  }, 2000);

}
function toggleDarkMode() {

  document.body.classList.toggle(
    "dark"
  );

}
