let userscore=0;
let computerscore=0;
const msg=document.querySelector("#msg");
const choices=document.querySelectorAll(".choice");
const userscoretodisplay=document.querySelector("#userscore");
const computerscoretodisplay=document.querySelector("#computerscore");
const gencomputerchoice=()=> {
    // rock,paper,choice
    const options=["rock","paper","scissors"];
    const randidx=Math.floor(Math.random()*3);
    return options[randidx];
}

const draw=(Cmpchoice)=>{
    console.log("game is draw");
    msg.innerText=`game is draw,both choose ${Cmpchoice}`;
    userscore++;
    computerscore++;
    userscoretodisplay.innerText=userscore;
    computerscoretodisplay.innerText=computerscore;
    msg.style.backgroundColor="#081b31";
}

const userwin= (Cmpchoice) =>{
    userscore++;
    console.log("You WIN");
    msg.innerText=`You WIN, computer choose ${Cmpchoice}`;
    msg.style.backgroundColor="green";
    userscoretodisplay.innerText=userscore;
    computerscoretodisplay.innerText=computerscore;
}


const compwin= (Cmpchoice) =>{
    computerscore++;
    console.log("You LOST ");
    msg.innerText=`You LOST , computer choose ${Cmpchoice}`;
    msg.style.backgroundColor="red";
    userscoretodisplay.innerText=userscore;
    computerscoretodisplay.innerText=computerscore;
}


const playGame=( userchoice)=>{
    console.log("user choice = ",userchoice);
    // GENERATE COMPUTER CHOICE
    const Cmpchoice=gencomputerchoice();
    console.log("Computer choice = " ,Cmpchoice);

    if(userchoice=="rock" && Cmpchoice=="scissors")
    {
        userwin(Cmpchoice);
    }
    if(userchoice=="rock" && Cmpchoice=="paper")
    {

        compwin(Cmpchoice);
    }
    if(userchoice=="rock" && Cmpchoice=="rock")
    {
        draw(Cmpchoice);
    }
    // user selected paper
    
    if(userchoice=="paper" && Cmpchoice=="scissors")
    {
        compwin(Cmpchoice);
    }
    if(userchoice=="paper" && Cmpchoice=="paper")
    {
        draw(Cmpchoice);
    }
    if(userchoice=="paper" && Cmpchoice=="rock")
    {
        userwin(Cmpchoice);
    }

    // user slected scissor

    
    if(userchoice=="scissors" && Cmpchoice=="scissors")
    {
        draw(Cmpchoice);
    }
    if(userchoice=="scissors" && Cmpchoice=="paper")
    {
        userwin(Cmpchoice);
    }
    if(userchoice=="scissors" && Cmpchoice=="rock")
    {
        compwin(Cmpchoice);
    }
}
choices.forEach((choice) =>{
    console.log(choice);

    choice.addEventListener("click",() => {
        const userchoice=choice.getAttribute("id");
        playGame(userchoice);
    })
})