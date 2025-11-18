let items = document.querySelectorAll("#ingredientsList li")
let spellBox = document.getElementById("spellArea")
let gen = document.getElementById("generateButton")
let reset = document.getElementById("resetButton")

function makeColor() {
    let r = Math.floor(Math.random() * 256)
    let g = Math.floor(Math.random() * 256)
    let b = Math.floor(Math.random() * 256)
    return "rgb(" + r + "," + g + "," + b + ")"
}

gen.addEventListener("click", function() {
    let count = 3
    spellBox.innerText = count
    let timer = setInterval(function() {
        count--
        if (count > 0) {
            spellBox.innerText = count
        } else {
            clearInterval(timer)
            let pick = items[Math.floor(Math.random() * items.length)].innerText
            spellBox.innerText = pick
            spellBox.style.backgroundColor = makeColor()
        }
    }, 1000)
})

reset.addEventListener("click", function() {
    spellBox.innerText = ""
    spellBox.style.backgroundColor = ""
})
