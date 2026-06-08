const params =
  new URLSearchParams(
    window.location.search
  );

const productId =
  params.get("id");

async function getProduct() {

  const response = await fetch(

    `http://localhost:5000/api/products`

  );

  const products =
    await response.json();

  const product =
    products.find(
      (p) => p._id === productId
    );

  const div =
    document.getElementById(
      "productDetails"
    );

  div.innerHTML = `

    <div class="details-card">

      <div class="image-wrapper">

      <div class="glow-ring"></div>

      <img
      src="${product.image}">

      </div>
      <div>

        <h1>
          ${product.name}
        </h1>

        <p class="price">
          ₹${product.price}
        </p>
        <div class="product-meta">

        <p class="rating">
          ⭐⭐⭐⭐⭐
        </p>

        <span class="r">
          4.8 Rating
        </span>

        </div>

        <div class="gold-line"></div>

        <h3 class="desc-title">
          PRODUCT DETAILS
        </h3>

        <p class="product-desc">
          ${product.description}
        </p>

        <button onclick="
          addToCart('${product._id}')
        ">
          🛒 Add To Cart
        </button>

      </div>

    </div>

  `;

}

getProduct();

async function addToCart(productId) {

  const token =
    localStorage.getItem("token");

  const response = await fetch(
    "http://localhost:5000/api/cart",
    {
      method: "POST",

      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`
      },

      body: JSON.stringify({
        productId
      })
    }
  );

  console.log("STATUS:", response.status);

  const data =
    await response.json();

  console.log("DATA:", data);

  alert("Added To Cart");
}