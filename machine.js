function getValueFromInput(id){
  const input = document.getElementById(id);
  value = input.value;
  return value;
} 

function getBalance(){
  const balanceElement = document.getElementById("balance");
  const newBalance = balanceElement.innerText;
  return Number(newBalance);
}


// machine value > set Balance

function setBalance(value){
  const balanceElement = document.getElementById("balance");
   balanceElement.innerText = value;
}


function showOnly(id){
  const addmoney = document.getElementById("add-money");
  const cashout = document.getElementById("cash-out-money");
  const transaction =document.getElementById("history")

  addmoney.classList.add("hidden");
  cashout.classList.add("hidden");
  transaction.classList.add("hidden")

  const selected =document.getElementById(id);
  selected.classList.remove("hidden");
}

// function showOnly(id){
//   const addmoney = document.getElementById("add-money");
//   const cashout = document.getElementById("cash-out-money");

//   addmoney.classList.add("hidden");
//   cashout.classList.add("hidden");

//   const selected = document.getElementById(id);
//   selected.classList.remove("hidden");
// }