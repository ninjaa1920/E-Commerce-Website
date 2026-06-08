const token=localStorage.getItem("token");
if(!token){
  window.location.href="login.html";
}
async function getCart() {

  const token = localStorage.getItem("token");

  const response = await fetch(
    "http://localhost:5000/api/cart",
    {

      headers: {

        Authorization: `Bearer ${token}`

      }

    }
  );

  const cartItems = await response.json();

  const cartDiv = document.getElementById("cartItems");
  let total=0;

  cartDiv.innerHTML = "";

cartItems.forEach((item) => {

  if (!item.product) return;

  total += item.product.price * item.quantity;

cartDiv.innerHTML += `

<div class="cart-card">

    <img src="${item.product.image}">

    <div class="cart-info">

        <h2>${item.product.name}</h2>

        <p class="cart-price">
            ₹${item.product.price}
        </p>

        <p class="cart-qty">
            Quantity : ${item.quantity}
        </p>

        <button
        class="remove-btn"
        onclick="removeFromCart('${item._id}')">

            Remove

        </button>

    </div>

</div>
`;

  });
  document.getElementById("totalPrice").innerText =
  `Total: ₹${total}`;

}
async function removeFromCart(cartId) {

  const token = localStorage.getItem("token");

  await fetch(
    `http://localhost:5000/api/cart/${cartId}`,
    {

      method: "DELETE",

      headers: {

        Authorization: `Bearer ${token}`

      }

    }
  );

  // refresh cart
  getCart();

}
function logout() {

localStorage.removeItem("token");

window.location.href = "login.html";

}

getCart();
