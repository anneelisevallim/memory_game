const menu = document.getElementById("menu")
const select = document.getElementById("numCards")
const start = document.getElementById("start")

for(let i = 4; i <= 10; i = i +2){
    let n = i * i

    let op = document.createElement('option')

    op.value = n
    op.innerHTML = n

    select.appendChild(op)

}