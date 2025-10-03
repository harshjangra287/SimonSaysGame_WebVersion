let gameSeq=[];
let userSeq=[];

let level=0;
let started=false;
let btns =["red","yellow","green","purple"];

let h2=document.querySelector('h2');

document.addEventListener("keypress",function(){
    if(started == false){
        console.log("game started");
        started=true;

        levelUp();
    }
})

function gameflash(btn){
    btn.classList.add("gameflash");
    setTimeout(() => {
        btn.classList.remove("gameflash");
    }, 200);

}
function userflash(btn){
    btn.classList.add("userflash");
    setTimeout(() => {
        btn.classList.remove("userflash");
    }, 200);

}

function levelUp(){
    userSeq=[];

    level++;
    h2.innerText=`Level ${level}`;

    let randomIndex=Math.floor(Math.random()*3);
    let randonColor=btns[randomIndex];
    let randomBtn=document.querySelector(`.${randonColor}`);
    console.log(randomIndex);
    console.log(randomBtn);
    console.log(randonColor);

    gameSeq.push(randonColor);
   // console.log(randonColor);
    //random button flash
    gameflash(randomBtn);
}

function checkAns(indx){
    // let indx=level-1;
    if(userSeq[indx] === gameSeq[indx]){
        if(userSeq.length==gameSeq.length){
            setTimeout(levelUp,800);
        }
    }else{
        h2.innerHTML=`Game Over! Your Score was <b>${level}.<br> Press ANY KEY to start again...`;
        document.querySelector("body").style.backgroundColor="red";
        setTimeout(() => {
            document.querySelector("body").style.backgroundColor="red";
        }, 800);
        reSet();
    }
    console.log(`Curr level :${level}`);
}

function btnPress(){
    console.log(this);
    let btn = this;
    userflash(btn);

    let userColor=btn.getAttribute("id");
    userSeq.push(userColor);
    console.log(userColor);
    console.log("btn was pressed");

    checkAns(userSeq.length-1);
}

let allBtns = document.querySelectorAll(".btn");
for(allBtn of allBtns){
    allBtn.addEventListener("click",btnPress);
}

function reSet(){
    started=false;
    gameSeq=[];
    userSeq=[];
    level=0;
}