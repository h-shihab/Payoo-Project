 const btn = document.getElementById("login-btn");

 btn.addEventListener("click", function(){
    const number = document.getElementById("input-number");
    const numberInput = number.value;
    console.log(numberInput);

    const pin = document.getElementById("input-pin");
    const inputPin = pin.value;
    console.log(inputPin);

    if(numberInput == "12345678901" && inputPin == "1234"){
        alert('login succes');
        window.location.assign("./home.html")
    }
    else{
        alert("login Failed");
        return;
    }
 })