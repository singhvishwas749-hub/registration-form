let myForm = document.querySelector("#myForm");
let username = document.querySelector("#username");
let email = document.querySelector("#email");
let password = document.querySelector("#password");
let submitBtn = document.querySelector("#submitBtn");
let errorshow = document.querySelector("#errorshow");
let emailerrorshow = document.querySelector("#emailerrorshow");
let passworderrorshow = document.querySelector("#passworderrorshow")

window.onload = function () {
  let users = localStorage.getItem("users");
  if (users) {
    users = JSON.parse(users); // string → array
    let lastUser = users[users.length - 1]; // last user
    username.value = lastUser.name;
    email.value = lastUser.email;
    password.value = lastUser.password;
    console.log("Saved Users:", users);
  }

  
};
myForm.addEventListener("submit",(e)=>{
  e.preventDefault();

  if(

       username.value.trim()==""||
       email.value.trim()==""||
       password.value.trim()==""){
        alert("Please Fill all details")
        return;
       }

  


  let namePattern = /^[a-zA-Z]{3,}$/;
  if(!namePattern.test(username.value)){
   errorshow .innerHTML = "Name must be atleast 3 letter";
    return;
  }
  
  let  emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if(!emailPattern.test(email.value)){
    emailerrorshow.innerHTML = "Please enter valid email";
    return;
  }
  
  let passwordPattern = /^(?=.*[#\$*]).{7,}$/;
  if(!passwordPattern.test(password.value)){
    passworderrorshow.innerHTML = "Please enter Correct Password";
    return;

  }

  let users = localStorage.getItem("users");
  if(users){
    users = JSON.parse(users);
  }
  else {
    users = [];
  }

  
  let userData = {
    name: username.value,
    email: email.value,
    password: password.value
   
  };
   users.push(userData);

  localStorage.setItem("users", JSON.stringify(users));
  

  alert("Form Submitted & Saved Successfully");
  myForm.reset();
});















