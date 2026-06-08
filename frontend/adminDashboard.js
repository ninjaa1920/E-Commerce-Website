let editProductId = null;
async function getProducts() {

  const response = await fetch(
    "http://localhost:5000/api/products"
  );

  const products = await response.json();

  const productsDiv =
    document.getElementById("products");

  productsDiv.innerHTML = "";

  products.forEach((product) => {

    productsDiv.innerHTML += `

      <div class="admin-card">

        <img
          src="${product.image}"
          width="150"
        >

        <h2>${product.name}</h2>

        <p>₹${product.price}</p>

        <button onclick="
          editProduct(
            '${product._id}',
            '${product.name}',
            '${product.price}',
            '${product.image}',
            '${product.description||""}'
          )
        ">
          Edit
        </button>

        <button onclick="
          deleteProduct('${product._id}')
        ">
          Delete
        </button>

      </div>

      <hr>

    `;

  });

}

getProducts();
const form =
  document.getElementById("productForm");

form.addEventListener(
  "submit",
  async (e) => {

    e.preventDefault();

    const name =
      document.getElementById("name").value;

    const price =
      document.getElementById("price").value;

    const image =
      document.getElementById("image").value;

    const description =document.getElementById("description").value;

    const token =
      localStorage.getItem("token");
    if (editProductId) {

      await fetch(

        `http://localhost:5000/api/products/${editProductId}`,

        {

          method: "PUT",

          headers: {

            "Content-Type":
              "application/json",

            Authorization:
              `Bearer ${token}`

          },

          body: JSON.stringify({

            name,
            price,
            image,
            description

          })

        }

      );

      editProductId = null;

    }
    else {

      await fetch(

        "http://localhost:5000/api/products",

        {

          method: "POST",

          headers: {

            "Content-Type":
              "application/json",

            Authorization:
              `Bearer ${token}`

          },

          body: JSON.stringify({

            name,
            price,
            image,
            description

          })

        }

      );

    }

    form.reset();

    getProducts();

  }
);
async function deleteProduct(id) {

  const token =
    localStorage.getItem("token");

  await fetch(

    `http://localhost:5000/api/products/${id}`,

    {

      method: "DELETE",

      headers: {

        Authorization:
          `Bearer ${token}`

      }

    }

  );

  getProducts();

}
function editProduct(
  id,
  name,
  price,
  image
) {

  document.getElementById("name").value =
    name;

  document.getElementById("price").value =
    price;

  document.getElementById("image").value =
    image;

  editProductId = id;

}
function logoutAdmin() {

  localStorage.removeItem("token");

  window.location.href = "home.html";

}