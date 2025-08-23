const validPin = 12345;

document.getElementById('add-money').addEventListener('click', function (event) {
  event.preventDefault();
  const bank = document.getElementById('account-number').value;
  
  console.log(bank);
  const amount = parseInt(document.getElementById('add-amount').value);
  console.log(amount);
  const avaiableBalance = parseInt(document.getElementById('availabe-balance').innerText);
  console.log(avaiableBalance);
  const mobilePin = parseInt(document.getElementById('add-pin').value);
  console.log(mobilePin);
  if (bank.length < 11) {
    alert("plese provide your valid account number");
    return;
  }
  if (mobilePin != validPin) {
    alert("provide valid pin number")
    return;
    al
  }
  
  
  const newAmount = amount + avaiableBalance;
  const totalnewavaiableBalance = document.getElementById('availabe-balance').innerText = newAmount;
  
  
  
  
  
  
  
})