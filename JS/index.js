document.getElementById('login-Button').addEventListener('click', function (event) {
  event.preventDefault();

  const mobileNumber = "01781461266";  
  const pin = "1234";  

  
  const mobileNumberValue = document.getElementById('mobile-number').value;
  const pinNumberValue = document.getElementById('pin-number').value;

  
  if (mobileNumberValue === mobileNumber && pinNumberValue === pin) {
    window.location.href = "./second.html";  
  } else {
    alert("Invalid Credentials");  
  }
});
