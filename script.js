const roller=document.getElementById("roller")
roller.onclick=function(){
    let randnum1 = Math.floor(Math.random() * 6) + 1
    let randnum2 = Math.floor(Math.random() * 6) + 1
    let randnum3 = Math.floor(Math.random() * 6) + 1
    document.getElementById("dice1").textContent=randnum1
    document.getElementById("dice2").textContent =randnum2
    document.getElementById("dice3").textContent =randnum3
    
}