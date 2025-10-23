// 1
async function sayHello(){
    return "hello";

}

async function main(){
    let message=await sayHello();
    console.log("Hello");
}
main();

//2 setTimeout


function wait(ms){
    return new Promise((res=> setTimeout(res,ms)));
}
async function demo(){
    console.log("start");
    await wait(2000);
    console.log('after two second');

}
demo();

//3

async function sum(a,b){
    return a+b;
}
async function cal(){
    const result=await sum(55,100);
    console.log(result);
}
cal();
