// console.log('This is a Java Script File');

// let name ='Deepu';
// const city='Bengaluru';

// let age =21;
// if(age>=18){
//     console.log('Adult')
//     }else{
//         console.log('Minor')
//     }
// console.log(name,city);

//       function add( a,b){
//          return a+b;
//        }
//  console.log(add(5,5));
// //  Function Expression
// const multiply = function(x,y){
//     return x*y;

// }
// console.log(multiply(6,6));
// // Arrow Functions
// const greet =(name) => {
//     return 'Welcome' + name;
// };
// console.log(greet('Deepu'));



// Counter Application
let count=0;
//Function Decleration
function increase(){
    count++;
    document.getElementById('count').innerText=count;
}
function decrease(){
    count--;
    document.querySelector('#count').innerText=count;
}
function changebg(){
    let r=Math.trunc(Math.random()*256);
    let g=Math.trunc(Math.random()*256);
    let b=Math.trunc(Math.random()*256);
    const bodybg= document.querySelector('body');
    bodybg.style.cssText=`background-color:rgb(${r} ${g} ${b})`;

    const h2_bg=document.querySelector('#rgb');
    h2_bg.innerHTML=`RGB:(${r} ${g} ${b})`
}
let page = document.getElementById("page");

let savedTheme = localStorage.getItem("theme");

if(savedTheme === "dark"){
    page.style.backgroundColor = "black";
    page.style.color = "white";
}

function toggleTheme(){

    if(page.style.backgroundColor === "black"){

        page.style.backgroundColor = "white";
        page.style.color = "black";
        localStorage.setItem("theme","light");

    }
    else{

        page.style.backgroundColor = "black";
        page.style.color = "white";
        localStorage.setItem("theme","dark");

    }

}
function toggleSubscribe() {
    let btn = document.getElementById("subscribeBtn");

    if (btn.innerText === "Subscribe") {
        btn.innerText = "Unsubscribe";
        alert("You are Subscribed");
    } else {
        btn.innerText = "Subscribe";
        alert("You are Unsubscribed");
    }
}