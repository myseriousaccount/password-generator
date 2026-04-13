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

let passContainerEL = document.querySelector(".passwords-container")

let passoneEl = document.createElement("p")
passoneEl.setAttribute("id", "passone-el")
passoneEl.classList.add("password-text")
passoneEl.textContent = ""
let passtwoEl = document.createElement("p")
passtwoEl.setAttribute("id", "passtwo-el")
passtwoEl.classList.add("password-text")
passtwoEl.textContent = ""

passoneEl.addEventListener("click", function () {
    copyPassword("passone-el")
})
passtwoEl.addEventListener("click", function () {
    copyPassword("passtwo-el")
})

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
    passContainerEL.textContent = ""
    passContainerEL.style="display: flex; gap: 24px; background-color: transparent; align-items: center; font-size: 18px; color:whitesmoke; padding: 12px 0 12px 0;"
    passContainerEL.appendChild(passoneEl)
    passContainerEL.appendChild(passtwoEl)
}

function copyPassword(elementId) {
    let element = document.getElementById(elementId)
    let text = element.textContent
    navigator.clipboard.writeText(text)

    element.textContent = "Copied!"
    setTimeout(function () {
        element.textContent = text
    }, 1000)
}