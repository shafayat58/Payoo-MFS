const validPin = 12345;
// add money features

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

  // Validate account number length
  if (bank.length < 11) {
    alert("Please provide your valid account number");
    return;
  }

  // Validate pin number
  if (mobilePin !== validPin) {
    alert("Please provide a valid pin number");
    return;
  }

  // Calculate new balance and update it
  const newAmount = amount + avaiableBalance;
  document.getElementById('availabe-balance').innerText = newAmount;
});

// Toggle features
document.getElementById('add-btn').addEventListener('click', function () {
  document.getElementById('cashout-parent').style.display = 'none';
  document.getElementById('add-money-parent').style.display = 'block';
});

document.getElementById('cashout-btn').addEventListener('click', function () {
  document.getElementById('add-money-parent').style.display = 'none';
  document.getElementById('cashout-parent').style.display = 'block';
});

// cash out money dom
const validPin1 = 12345;

document.getElementById('Withdraw-money').addEventListener('click', function (event) {
  event.preventDefault();

  const bank = document.getElementById('account-number1').value;
  console.log(bank);

  const amount = parseInt(document.getElementById('amount1').value);
  console.log(amount);

  const avaiableBalance = parseInt(document.getElementById('availabe-balance').innerText);
  console.log(avaiableBalance);

  const mobilePin = parseInt(document.getElementById('add-pin1').value);
  console.log(mobilePin);

  // Validate account number length
  if (bank.length < 11) {
    alert("Please provide your valid account number");
    return;
  }

  // Validate pin number
  if (mobilePin !== validPin1) {
    alert("Please provide a valid pin number");
    return;
  }

  // Calculate new balance and update it
  const newAmount = avaiableBalance - amount;
  document.getElementById('availabe-balance').innerText = newAmount;
});
