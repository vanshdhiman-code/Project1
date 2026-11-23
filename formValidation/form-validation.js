let name = document.getElementById("Name");
let course = document.getElementById("course");
let mob = document.querySelector(".mobile").value;
let email = document.getElementById("email");
let pass = document.getElementById("Password").value;
let userData = {};
function validation() {
  userData = {
    name: name.value,
    course: course.value,
    mob: mob.value,
    email: email.value,
    pass: pass.value
  };
  if (name.value === "") {
    alert("Please enter your name");
    return false;
  }
  if (course.value === "-select-") {
    alert("please select a course");
    return false;
  }
  if (Number(mob) === NaN || mob.length != 10) {
    alert("Please Enter a Valid Number");
    return false;
  }
  if (email.value === "") {
    alert("please enter your email");
    return false;
  }
  if (pass.length < 8) {
    alert("password must have more the 7 letters");
    return false;
  }
  alert("Registration Successfull");
  return true;
}
localStorage.setItem("userdata" , JSON.stringify(userData));

