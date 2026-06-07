let box=document.querySelectorAll(".box");
let resetBtn=document.querySelector("#reset-btn");
let newgameBtn=document.querySelector("#newgame-btn");
let msgContainer=document.querySelector(".msg-container");
let msg=document.querySelector("#msg");

let turn0=true;

const winPatterns=[
    [0,1,2],
    [0,3,6],
    [0,4,8],
    [1,4,7],
    [2,5,8],
    [2,4,6],
    [3,4,5],
    [6,7,8],   
];

const resetGame=()=>{
    turn0=true;
    enableBoxes();
    msgContainer.classList.add("hide");
}

box.forEach((box)=>{
    box.addEventListener("click", ()=>{
        console.log("clicked");
        if(turn0){
        box.innerText="O";
        box.style.color = "green";
        turn0=false;
    }else{
        box.innerText="X";
        box.style.color = "red";
        turn0=true;
    }
    box.disabled=true;
    checkWinner();
    });
});

const disableBoxes=()=>{
    for(let btn of box){
        btn.disabled=true;
    }
}

const enableBoxes=()=>{
    for(let btn of box){
        btn.disabled=false;
        btn.innerText="";
    }
}

const showWinner=(winner)=>{
    msg.innerText=`Congratulations! winner is ${winner}.`;
    msgContainer.classList.remove("hide");
    disableBoxes();
}

const checkWinner=()=>{
    for(let pattern of winPatterns){
        let posval1=box[pattern[0]].innerText;
        let posval2=box[pattern[1]].innerText;
        let posval3=box[pattern[2]].innerText;
        if(posval1!="" && posval1==posval2 && posval2==posval3){
            if(posval1===posval2&& posval2===posval3){
                console.log("winner",posval1);
                showWinner(posval1);
            }
        }
    }
};
newgameBtn.addEventListener("click", resetGame);
resetBtn.addEventListener("click", resetGame);