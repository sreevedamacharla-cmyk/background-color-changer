const body=document.querySelector("body");
let bgbutton=document.querySelector(".button");


bgbutton.addEventListener("click",()=>{
    console.log("button is clicked");
    let colors=["#86BBBD","#EDAFB8","#B0C4B1","#B8E2C8","#B0A1BA","#BAAB68","#FCD0A1","#B1B695","#E2CFEA","#CBAC88","#669BBC","#9E768F"];
    let index=Math.floor(Math.random()*colors.length);
    document.body.style.backgroundColor=colors[index];
    console.log(colors[index]);

    
})


