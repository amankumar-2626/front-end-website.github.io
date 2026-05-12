let cloths = document.getElementById("Clothes");
let blogs = document.getElementById("blogs");
let reviews = document.getElementById("reviews");
let contacts = document.getElementById("contacts");

Clothes.addEventListener("click", function () {
  Clothes.style.color = "red";
  blogs.style.color = "white";
  reviews.style.color = "white";
  contacts.style.color = "white";
});
blogs.addEventListener("click", function () {
  blogs.style.color = "red";
  cloths.style.color = "white";
  reviews.style.color = "white";
  contacts.style.color = "white";
});
reviews.addEventListener("click", function () {
  reviews.style.color = "red";
  cloths.style.color = "white";
  blogs.style.color = "white";
  contacts.style.color = "white";
});
contacts.addEventListener("click", function () {
  contacts.style.color = "red";
  cloths.style.color = "white";
  blogs.style.color = "white";
  reviews.style.color = "white";
});

// let login = document.getElementById("login");
// login.addEventListener("click", function () {
//   document.querySelector(".loginPage").style.display = "block";
// });

// let loged = document.getElementById("loged");

// loged.addEventListener("click", function () {
//   let email = document.getElementById("email");
//   let password = document.getElementById("password");

//   if (email.value == "" || password.value == "") {
//     alert("Please Enter Email or Password");
//   } else {
//     alert("You are Logined");
//     document.querySelector(".contactPage").style.display = "none";
//   }
// });
login.addEventListener("click", function () {
  document.querySelector(".loginPage").style.display = "block";
});

let loged = document.getElementById("loged");

loged.addEventListener("click", function () {
  let email = document.getElementById("email");
  let password = document.getElementById("password");

  if (email.value == "" || password.value == "") {
    alert("Please Enter Email or Password");
  } else {
    alert("You are Logged In");

    // hide login page
    document.querySelector(".loginPage").style.display = "none";
  }
});

/*--------------------------contact----------------------------------------- */
let sumbit = document.getElementById("sumbit");
sumbit.addEventListener("click", function () {
  let name = document.getElementById("name");
  let password = document.getElementById("password");
  console.log(name.value);
  if (name.value == "" || password.value == "") {
    alert("Please Enter Name and Password");
  } else {
    alert("Thanks for Connecting");
    document.querySelector(".contactPage").style.display = "none";
  }
});
