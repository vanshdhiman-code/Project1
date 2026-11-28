function validation() {
  let name = document.getElementById("Name");
  if (name.value === "") {
    alert("Please enter your name");
    return false;
  }
  let course = document.getElementById("course");
  if (course.value === "-select-") {
    alert("please select a course");
    return false;
  }
  // let mob = document.getElementById("phoneno.");
  // console.log(mob.value);
  // if (Number(mob.value) === NaN || mob.length != 10) {
  //   alert("Please Enter a Valid Number");
  //   return false;
  // }
  let email = document.getElementById("email");
  if (email.value === "") {
    alert("please enter your email");
    return false;
  }
  let pass = document.getElementById("Password");
  if (pass.value.length < 8) {
    alert("password must have more the 7 letters");
    return false;
  }
  alert("Registration Successfull");
  return true;
}


