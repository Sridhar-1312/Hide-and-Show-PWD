let password = document.getElementById("password");
let eyeicon = document.getElementById("eyeIcon");


eyeicon.onclick = function () {
    if (password.type == "password") {
        password.type = Text;
        eyeicon.src = "images/eye-solid-full.svg"
    } else {
        password.type = "password";
        eyeicon.src = "images/eye-slash-solid-full.svg"



    }

}