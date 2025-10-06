const lengthEl = document.getElementById("length");
const uppercaseEl = document.getElementById("uppercase");
const numbersEl = document.getElementById("numbers");
const symbolsEl = document.getElementById("symbols");
const resultEl = document.getElementById("result");
const generateBtn = document.getElementById("generate");
const copyBtn = document.getElementById("copy");

const lower = "abcdefghijklmnopqrstuvwxyz";
const upper = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const nums = "0123456789";
const syms = "!@#$%^&*()_+[]{}<>?/";

function generatePassword(){
    let chars = lower;
    if(uppercaseEl.checked) chars += upper;
    if (numbersEl.checked) chars += nums;
    if (symbolsEl.checked) chars += syms;

    let password = "";
    for (let i = 0; i < lengthEl.value; i++){
        password += chars[Math.floor(Math.random() * chars.length)];
    }
    resultEl.value = password;
}

generateBtn.addEventListener("click", generatePassword);

copyBtn.addEventListener("click", () => {
    resultEl.select();
    document.execCommand("copy");
    alert("Password copied!");
});