var h2 = document.querySelector("h2");
var btn = document.querySelector("button");
var inner = document.querySelector(".inner");
var add= 0;

btn.addEventListener("click", function() {

    btn.style.pointerEvents = "none";

    var num = 50 + Math.floor(Math.random() * 50);

    console.log('Your file will be downloaded in',num/10,'seconds');

    var interval = setInterval(() => {
        add++;
        h2.innerHTML = add + "%";
        inner.style.width = add + "%";
    }, num);
    
    setTimeout(() => {
        clearInterval(interval);
        btn.innerHTML = "Downloaded";
        btn.style.opacity = "0.6";
    }, num * 100)
})