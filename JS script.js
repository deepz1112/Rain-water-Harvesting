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
let count = 0;
// Function Declaration
function increase(){
    count ++;
    document.getElementById('count').innerText=count;
}
function decrease(){
    count--; 
    document.querySelector('#count').innerText=count;
}
function changebg(){
    let r =Math.trunc(Math.random()*256);
    let g =Math.trunc(Math.random()*256);
    let b =Math.trunc(Math.random()*256);
    const bodybg = document.querySelector('body');
    bodybg.style.cssText =`background-color:rgb(${r} ${g} ${b})`;

    const h2_bg=document.querySelector('#rgb');
    h2_bg.innerHTML=`RGB: (${r} ${g} ${b})`;
}


