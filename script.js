document.getElementById("contactForm").addEventListener("submit", function(e) {
  e.preventDefault();

  // Values
  let name = document.getElementById("name").value.trim();
  let dob = document.getElementById("dob").value.trim();
  let email = document.getElementById("email").value.trim();
  let phone = document.getElementById("phone").value.trim();
  let address = document.getElementById("address").value.trim();
  let message = document.getElementById("message").value.trim();
  let gender = document.querySelector('input[name="gender"]:checked');

  // Errors
  let nameError = document.getElementById("nameError");
  let dobError = document.getElementById("dobError");
  let emailError = document.getElementById("emailError");
  let phoneError = document.getElementById("phoneError");
  let addressError = document.getElementById("addressError");
  let messageError = document.getElementById("messageError");
  let genderError = document.getElementById("genderError");
  let successMsg = document.getElementById("successMsg");

  // Reset
  nameError.textContent = "";
  dobError.textContent = "";
  emailError.textContent = "";
  phoneError.textContent = "";
  addressError.textContent = "";
  messageError.textContent = "";
  genderError.textContent = "";
  successMsg.textContent = "";

  let isValid = true;

  // Validate Name
  if (name === "") {
    nameError.textContent = "Name is required";
    isValid = false;
  }

  // Validate DOB
  if (dob === "") {
    dobError.textContent = "Date of Birth is required";
    isValid = false;
  }

  // Validate Email
  let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (email === "") {
    emailError.textContent = "Email is required";
    isValid = false;
  } else if (!emailPattern.test(email)) {
    emailError.textContent = "Invalid email format";
    isValid = false;
  }

  // Validate Phone
  let phonePattern = /^[0-9]{10}$/; // 10 digits only
  if (phone === "") {
    phoneError.textContent = "Phone number is required";
    isValid = false;
  } else if (!phonePattern.test(phone)) {
    phoneError.textContent = "Enter a valid 10-digit phone number";
    isValid = false;
  }

  // Validate Address
  if (address === "") {
    addressError.textContent = "Address is required";
    isValid = false;
  }

  // Validate Message
  if (message === "") {
    messageError.textContent = "Message cannot be empty";
    isValid = false;
  }

  // Validate Gender
  if (!gender) {
    genderError.textContent = "Please select a gender";
    isValid = false;
  }

  // Success
  if (isValid) {
    successMsg.textContent = "Form submitted successfully! ✅";
    document.getElementById("contactForm").reset();
  }
});
