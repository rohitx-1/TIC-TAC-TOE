let boxes=document.querySelectorAll(".box");
let restBtn=document.querySelector("#rest-btn");
let newBtn=document.querySelector("#new-btn");
let msgContainer=document.querySelector(".msg-container");
let msg=document.querySelector("#msg")

let turn0=true;

const winParttens=[
    [0,1,2],
    [0,3,6],
    [0,4,8],
    [1,4,7],
    [2,5,8],
    [2,4,6],
    [3,4,5],
    [6,7,8] ,
];

const restGame =() =>{
    turn0 = true;
    enableBoxes();
    msgContainer.classList.add("hide");
    };

boxes.forEach ((box) => {
box.addEventListener("click", () => {
    if(turn0){
        box.innerText = "0";
        turn0 = false;
    }else{
        box.innerText = "x";
        turn0 = true;
    }
    box.disabled = true; 

    checkWinner();
});
});

const disableBoxes = () => {
    for(let box of boxes) {
    box.disabled = true;
}
};
const enableBoxes = () => {
    for(let box of boxes) {
    box.disabled = false;
    box.innerText = "";
}
};
   
const showWinner =(winner)=>{
    msg.innerText=`congratulation, winner is ${winner}`;
    msgContainer.classList.remove("hide");
    disableBoxes();
   
};


  const checkWinner = () =>{
    for(let partten of winParttens){
               let pos1Val = boxes[partten[0]].innerText;
               let pos2Val = boxes[partten[1]].innerText;
               let pos3Val = boxes[partten[2]].innerText;
               
               
        if(pos1Val != "" && pos2Val != "" && pos3Val != ""){     
        if(pos1Val === pos2Val && pos2Val === pos3Val){
       showWinner(pos1Val);
        }       
    }
}
  };
  
  newBtn.addEventListener("click", restGame);
  restBtn.addEventListener("click", restGame);
