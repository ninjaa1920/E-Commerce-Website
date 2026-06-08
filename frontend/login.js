async function loginUser() {

  const email =
    document.getElementById("email").value;

  const password =
    document.getElementById("password").value;

  const response = await fetch(

    "http://localhost:5000/api/auth/login",

    {

      method: "POST",

      headers: {

        "Content-Type":
          "application/json"

      },

      body: JSON.stringify({

        email,
        password

      })

    }

  );

  const data =
    await response.json();

  console.log(data);

  // CHECK LOGIN FAILED
  if (!data.token) {

    alert(data.message);

    return;

  }

  // STORE REAL TOKEN
  localStorage.setItem(
    "token",
    data.token
  );

  window.location.href =
    "index.html";

}