let userscore=0;
let compscore=0;

const choices=document.querySelectorAll(".choice");
const msg=document.querySelector("#msg");
const user_score=document.querySelector("#user-score");
const comp_score=document.querySelector("#comp-score");

//computer choice generation function
const gencompchoice =()=>{
    const options=["Rock","Paper","Scissors"];
    const randidx=Math.floor(Math.random() * 3);
    return options[randidx];
};


//draw game function
const drawgame=() =>{
console.log("Game was Draw");
    msg.innerText="Game Draw";
    msg.style.backgroundColor="rgb(4, 11, 19)";

};


//show the winner
const showwinner=(userwin,userchoice,compchoice) =>{
    if(userwin){
        userscore++;
        console.log("You Win!");
        msg.innerText=`You Win! 🎉 ${userchoice} beats ${compchoice}`;
        msg.style.backgroundColor="green";
        user_score.innerText=userscore;
    }
    else{
        compscore++;
        comp_score.innerText=compscore;
        console.log("You Lose!");
        msg.innerText=`You Lose! 😢 ${compchoice} beats ${userchoice}`;
        msg.style.backgroundColor="red";
    }
};


//game
const playgame=(userchoice) =>{
console.log("user choice: "+userchoice);
//generate computer choice
const compchoice=gencompchoice();
console.log("computer choice: "+compchoice);
if(userchoice === compchoice){
    //draw game 
    drawgame();
}
else{
    let userwin=true;
    if(userchoice==="Rock"){
        //comp can give either paper or scissors cause draw condition is already written
       userwin=compchoice==="Paper"?false:true;
    }
    else if(userchoice==="Paper"){
                //comp can give either rock or scissors cause draw condition is already written
        userwin=compchoice==="Rock"?true:false;
    }
    else{
        userwin=compchoice==="Rock"?false:true;
    }
    showwinner(userwin,userchoice,compchoice);
}
};



choices.forEach((choice)=>{
choice.addEventListener("click",() => {
const userchoice=choice.getAttribute("id");
playgame(userchoice);
});
});