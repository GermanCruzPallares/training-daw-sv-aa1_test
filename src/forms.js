const handleFillCountry = _.debounce((ev) => {
  // only show matched events

  const node = ev.target.parentNode.getElementsByClassName("search-box")[0];
  node.style.display = "initial";
  node.innerHTML = "";

  let inputText = ev.target.value.toLowerCase();
  console.log(`search for ${inputText}`);

  for (let country of countryList) {
    let row = document.createElement("div");
    row.innerText = country;
    row.onclick = selectCountry;

    node.appendChild(row);
  }
}, 300);

function validateName(event) {
  const name = event.target.value;
  let validate;

  if (name != null && name.length >= 3) {
    validate = true;
  }
  if (validate == true) {
    showElementWithClassName(event.target, "valid-feedback");
    hideElementWithClassName(event.target, "invalid-feedback");
  } else {
    showElementWithClassName(event.target, "invalid-feedback");
    hideElementWithClassName(event.target, "valid-feedback");
  }

  console.log("validate name: " + name);
  return false;
}

function validatePassword(event) {
  const password = event.target.value;
  let validateMin;
  let validateMax;
  let validatenumber;

  let minusculas = "qwertyuiopasdfghjklñzxcvbnm";
  let mayusculas = "QWERTYUIOPASDFGHJKLÑZXCVBNM";
  let number = "0123456789";
  for (let i = 0; i < password.length; i++) {
    if (minusculas.includes(password[i])) validateMin = true;
    if (mayusculas.includes(password[i])) validateMax = true;
    if (number.includes(password[i])) validatenumber = true;
  }
  if (validateMin == true && validateMax == true && validatenumber == true) {
    showElementWithClassName(event.target, "valid-feedback");
    hideElementWithClassName(event.target, "invalid-feedback");
  } else {
    showElementWithClassName(event.target, "invalid-feedback");
    hideElementWithClassName(event.target, "valid-feedback");
  }

  console.log("validate name: " + password);
  return false;
}

function validateEmail(event) {
  const email = event.target.value;
  let validateCorreo;
  let validateArroba;
  let validateContent;

  if (email.length >= 0 && email.includes("@")) {
    validateCorreo = true;
    validateArroba = true;
    let arrobamail = email.split("@");
    if (arrobamail[0] !== null && arrobamail[1] !== null)
      validateContent = true;
  }

  if (
    validateCorreo == true &&
    validateArroba == true &&
    validateContent == true
  ) {
    showElementWithClassName(event.target, "valid-feedback");
    hideElementWithClassName(event.target, "invalid-feedback");
  } else {
    showElementWithClassName(event.target, "invalid-feedback");
    hideElementWithClassName(event.target, "valid-feedback");
  }

  console.log("validate email: " + email);
  return false;
}

// general register
function register(event) {
  // check if name is fullfiled
  // check if email is fullfiled
  // check if password is fullfiled
  // check if gender is selected
  // check if checkbox with "I confirm that all data are correct" is checked

  // then, send a POST to localhost:3000/register with all the data in the body as a JSON
  fetch("http://localhost:3000/", {
    method: "POST",
    body: JSON.stringify({
      name: "sample",
    }),
    headers: {
      "Content-type": "application/json",
    },
  });
  event.preventDefault();
  return false;
}

// utility functions
function showElementWithClassName(node, className) {
  node.parentNode.getElementsByClassName(className)[0].style.display =
    "initial";
}
function hideElementWithClassName(node, className) {
  node.parentNode.getElementsByClassName(className)[0].style.display = "none";
}
function selectCountry(event) {
  console.log(event);
  document.forms[0].country.value = event.target.innerText;

  const node = document.getElementsByClassName("search-box")[0];
  node.style.display = "none";
  node.innerHTML = "";
}

function init() {
  let items = document.getElementsByClassName("valid-feedback");
  for (const item of items) {
    item.style.display = "none";
  }
  items = document.getElementsByClassName("invalid-feedback");
  for (const item of items) {
    item.style.display = "none";
  }

  document.getElementsByClassName("search-box")[0].style.display = "none";
}

init();
