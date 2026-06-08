async function adminLogin() {

  const email =
    document.getElementById("email").value;

  const password =
    document.getElementById("password").value;

  // frontend admin portal credentials
  if (
    email === "devil@gmail.com" &&
    password === "dev123"
  ) {

    // backend admin account login
    const response = await fetch(
      "http://localhost:5000/api/auth/login",
      {

        method: "POST",

        headers: {

          "Content-Type":
            "application/json"

        },

        body: JSON.stringify({

          email: "deeb@gmail.com",

          password: "123456"

        })

      }
    );

    const data = await response.json();
    console.log(data);

    // store JWT
    localStorage.setItem(
      "token",
      data.token
    );

    // open dashboard
    window.location.href =
      "adminDashboard.html";

  }

  else {

    alert("Invalid admin credentials");

  }

}