

/*let Isnumber= new Promise((res , rej)=>{
    let number=11;
    if(number%2==0){
        res("number is even");

    }
    else{
    rej("number is odd");
    }

})
Isnumber
.then((message)=> console.lovar number=g(message))
.catch((error)=>console.log(error));
    */

const { log } = require("console");
const { CLIENT_RENEG_LIMIT } = require("tls");

   
let pro=new Promise((res,rej)=>{
 let age=18;
 if(age>=18){
    res("is vaild");
 }else{
    rej("Not vaild");
 }
})
pro
.then((message)=>console.log(message))
.catch((error)=> console.log(error));

let promise=new Promise((res,rej)=>{
    let number=20;
    if(number%2==0){
        res("Number is Odd");
    }
    else{
        rej('Number is even');
    }
})
promise
.then((result)=>console.log(result))
.catch((error)=>console.log(error))
.finally(()=>console.log("code run"));


let y="hello";
let index=0
console.log(y[0]);
index++; 

// placeholder
// starvation in main thread
// parameter vs argument in javascript

// Parameters: are part of the function's definition (the blueprint).
// Arguments: are part of the function's call
