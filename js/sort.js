
const auto = setInterval(()=>{

    const obj = document.createElement("div");

    obj.style.width = Math.random()*100 + "px";
    obj.style.height = obj.style.width;
    obj.style.backgroundColor = "lightBlue";
    obj.style.position = "absolute";
    obj.style.borderRadius = "50%";

    let x = Math.random()*window.innerWidth - 50;
    let y = Math.random()*window.innerHeight - 50;

    obj.style.left = x + "px";
    obj.style.top = y + "px";

    document.body.appendChild(obj);

    setInterval(() => {
        obj.remove();
    }, 5000);
    
}, 10);