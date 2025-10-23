
// 1
let promise=new Promise((res,req)=>{
    let value=10;
     res(value);

})
promise
.then((value)=>{
    return value*10;
})
.then ((value)=>{
    return value*10;
})
.then((value)=>{
    console.log(value);
})
.catch((error)=> console.log(error));

//2 

let promise2=new Promise((res,rej)=>{
    res(2);
})
promise2
.then((num)=>{
    console.log(`first num : ${num}`)
    return num*2;
})
.then((num)=>{
    console.log(`second number : ${num}`)
    return num+10;
    
})
.then((num)=>{
    console.log(`third number : ${num}`)
})
.catch((err)=>{
    console.log(err);
})
.finally(()=>{
    console.log('finallyyyyy');
})
