const letters = [
    "A","B","C","D","E","F","G","H","I","J","K","L","M",
    "N","O","P","Q","R","S","T","U","V","W","X","Y","Z",
    "a","b","c","d","e","f","g","h","i","j","k","l","m",
    "n","o","p","q","r","s","t","u","v","w","x","y","z"
]
const numbers = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9"]
const symbols = [
    "~","`","!","@","#","$","%","^","&","*","(",")","_",
    "-","+","=","{","[","}","]",",","|",":",";","<",">",".","?","/"
]

let passoneEl = document.getElementById("passone-el")
let passtwoEl = document.getElementById("passtwo-el")
let checkNumbersEl = document.getElementById("checkNumbers-el")
let checkSymbolsEl = document.getElementById("checkSymbols-el")

let passwordLength = 15

function generatePassword() {
    let customLengthValue = Number(document.getElementById("length").value)
    if (customLengthValue > 0) {
        passwordLength = customLengthValue
    }

    let password = ""
    let availableCharacters = [...letters]

    if (checkNumbersEl.checked) {
        availableCharacters = availableCharacters.concat(numbers)
    }
    if (checkSymbolsEl.checked) {
        availableCharacters = availableCharacters.concat(symbols)
    }

    for (let j = 0; j < passwordLength; j++) {
        let randomIndex = Math.floor(Math.random() * availableCharacters.length)
        password += availableCharacters[randomIndex]
    }
    return password
}

function getPasswords() {
    passoneEl.textContent = generatePassword()
    passtwoEl.textContent = generatePassword()
}

function copyPassword(elementId) {
    let element = document.getElementById(elementId)
    let text = element.textContent
    navigator.clipboard.writeText(text)
}