document.getElementById('loginButton').addEventListener('click', function (event) {
  
  event.preventDefault()
  const mobileNumber = 01781461266
  const pinNumber = 1234
  const mobileNumberValue = document.getElementById

  ('mobile-number').value;
const mobileNumbervalueConverted = parseInt(mobileNumberValue);
  const pinnumberValue = document.getElementById('pin-number').value;
const pinnumbervalueConverter = parseInt(pinnumberValue);
  console.log(mobileNumbervalueConverted, pinnumbervalueConverter);
  if (mobileNumber === mobileNumbervalueConverted && pinNumber === pinnumbervalueConverter) {
    window.location.href= "./second.html"
    
  }
  else {
    console.log('invalid credentials ');
    
  }
  
})

