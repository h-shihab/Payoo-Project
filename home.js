
document.getElementById("cashout-btn").addEventListener("click", function(){
// step-1
//get the agent number & validate

const cashoutNumber = getValueFromInput("cashout-number");
console.log(cashoutNumber);
if(cashoutNumber.length != 11){
    alert("invalid number");
    return;
}

// step-2
//get the Amount,validate & convert to number
const cashoutAmount = getValueFromInput("cashout-amount");
console.log(cashoutAmount);

// step-3
//get Current Balance ,validate & convert to number
 const cashAmount = getBalance();
// const cashoutNumberInput = document.getElementById("cashout-number")
// const cashoutNumber = cashoutNumberInput.value;



// const cashoutAmountInput = document.getElementById("cashout-amount");
// const cashoutAmount = cashoutAmountInput.value;
// console.log(cashoutAmount);





// step-4
//Calculate the Balance
 const newBalance = cashAmount - Number(cashoutAmount);

if(newBalance < 0){
    alert("invalid amount");
    return;
}
console.log(newBalance);

const pin = getValueFromInput("cashout-pin");
console.log(pin);
if(pin === "1234"){
    alert("cashout successful");
    setBalance(newBalance);
}
else{
    alert("cashout-failed");
    return;
}
//step-5
//Get the pin and verify

// const cashoutPinInput = document.getElementById("cashout-pin");
// const Pin = cashoutPinInput.value;
//5.1: true:: show an alert > set Balance
// if(Pin === "1234"){
//     alert(" cashout successfully done");
//     balanceElement.innerText = newBalance;
// }

//5.2: false:: show an alert > return
// else{
//     alert("invalid pin")
//     return;
// }
 })

