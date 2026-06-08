function placeOrder() {

  alert("Order Placed Successfully!");

  window.location.href =
    "success.html";

}
const token = localStorage.getItem("token");

async function loadOrderSummary() {

    const response = await fetch(
        "http://localhost:5000/api/cart",
        {
            headers: {
                Authorization: `Bearer ${token}`
            }
        }
    );

    const cartItems = await response.json();

    const orderItems =
        document.getElementById("orderItems");

    let total = 0;

    orderItems.innerHTML = "";

    cartItems.forEach(item => {

        total +=
        item.product.price *
        item.quantity;

        orderItems.innerHTML += `

        <div class="order-item">

            <img
            src="${item.product.image}">

            <div>

                <h4>
                    ${item.product.name}
                </h4>

                <p>
                    Qty: ${item.quantity}
                </p>

            </div>

            <span>
                ₹${item.product.price}
            </span>

        </div>

        `;
    });

    document.getElementById(
        "checkoutTotal"
    ).innerText =
    `₹${total}`;
}

loadOrderSummary();