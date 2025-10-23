
//1 
function greet(name,callback){
    console.log(`Hello I am ${name} and `);
    callback();

}
function prof(){
    console.log('i am Developer');
}
greet('Alice',prof);

//2 
function sum(a,b){
    return a+b;
}
function cal(a,b,callback){
   console.log(`sum of ${a} and ${b} : ${callback(a,b)}`);
}
cal(5,6,sum);