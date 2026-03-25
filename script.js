const show_button = document.getElementById("show_btn");
show_button.style.display = "none";

// show pass toggle btn when there is input in password box, hide if none
const Pw_form = document.getElementById("password");

Pw_form.addEventListener("input", function () {
  const show_button = document.getElementById("show_btn");
  if (Pw_form.value) {
    show_button.style.display = "block";
  } else {
    show_button.style.display = "none";
  }
});

// toggle button in show password
function togglePassword(button) {
  const input = document.getElementById("password");

  if (input.type === "password") {
    input.type = "text";
    button.innerText = "Hide";
  } else {
    input.type = "password";
    button.innerText = "Show";
  }
}

  // Click log in function
window.addEventListener("pageshow", function () {
  const logIn = document.getElementById("logIn_btn");

  logIn.addEventListener("click", function () {
    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;
    let Alert = document.getElementById("inc-alert");

    const UserName = "LSTHS301894";
    const PassWord = "12345678";

    if (username === UserName && password === PassWord) {
      Alert.style.display = "none";
      logIn.innerHTML = "Logging In...";
    } else {
      Alert.style.display = "block";
    }
  });
});
