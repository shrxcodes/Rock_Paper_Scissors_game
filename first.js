let buttons=document.querySelector("#mode");
let currentmode="light";
let change=document.querySelector("body");
buttons.addEventListener("click",() =>{
    if(currentmode=="light"){
        change.classList.add("dark");
        change.classList.remove("light");
        currentmode="dark";
    }
    else{
        currentmode="light";
        change.classList.add("light");
        change.classList.remove("dark");
    }
    console.log(currentmode);
});

// let buttons=document.querySelector("#mode");
// let currentmode="light";
// let change=document.querySelector("body");
// buttons.addEventListener("click",() =>{
//     if(currentmode=="light"){
//         change.style.backgroundColor="black";
//       //  change.style.backgroundColor("black");
//         currentmode="dark";
//     }
//     else{
//         currentmode="light";
//         change.style.backgroundColor="white";
//     }
//     console.log(currentmode);
// });