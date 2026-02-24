const numero = document.getElementById("numero");
const btn = document.getElementById("btn1");
const emoji = ['🥴', '🤣', '❤️', '🌚', '😍'];

numero.style.fontSize = "100px"

btn.addEventListener("click", ()=>{
    numero.textContent = emoji[Math.floor(Math.random()*5)];
    clearInterval(auto);
});

const auto = setInterval(()=>{
    numero.textContent = emoji[Math.floor(Math.random()*5)];
}, 50);

const jogos = ['Minecraft', 'Roblox', 'Fortnite', 'Pou', 'Pokemon'];
document.getElementById("texto").style.fontSize = "20px";
document.getElementById("texto").textContent = jogos[2];