let connect = document.getElementById("connect");

connect.addEventListener("click",function(){

    let name = document.getElementById("name");
    let email = document.getElementById("email");
    let password = document.getElementById("pass");

    if(name.value == ""|| email.value == "" || password.value == "" ){
        alert("please enter details")
    }

    else{
        alert("connect successfully")
    }
});
