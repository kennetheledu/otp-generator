// Random Number Generator

let randomNum = Math.floor(Math.random() * 10) + 1;
/* math.random() generates a random number between 0 and 1
    the * x tells it to generate a random number between 0 and x, in this case 10
    the math.floor() rounds down the number to the nearest whole number, so we get a random integer between 0 and 9
    the + 1 is added to shift the range from 0-9 to 1-10
*/
console.log(randomNum);

/* the max and min values for the random OTP generator */
const max = 99999;
const min = 11111;

/* math.random() generates a random number between 0 and 1
    the * (max - min) tells it to generate a random number between 0 and (max - min)
    the math.floor() rounds down the number to the nearest whole number
    the + min is added to shift the range from 0-(max - min) to min-max
*/
let randomOtp = Math.floor(Math.random() * (max - min)) + min;
// console.log(randomOtp);

const otpCode = document.getElementById("otp");
const genBtn = document.getElementById("generateBtn");
const copy = document.getElementById("copy");
let dText = document.getElementById("dText");

genBtn.onclick = function () {
  let Otp = Math.floor(Math.random() * (max - min)) + min;
  otpCode.textContent = Otp;
  dText.style.display = "none";
  copy.style.display= "flex";
  copy.textContent = "📋Copy";
};

copy.onclick = function() {
    copy.textContent = "✅ Copied";
}