function validation(){
    if(document.getElementById("Name").value ===""){
        alert("Please enter your name");
        return false;
    }
    if(document.getElementById("email").value ===""){
        alert("please enter your email");
        return false;
    }
    let pass = document.getElementById("Password").value;
    if(pass.length < 8){
        alert("password must have more the 7 letters")
        return false;
    }
    if(document.getElementById("course").value === "-select-"){
        alert("please select a course");
        return false;
    }
    alert("Registration Successfull");
    return true;
}
