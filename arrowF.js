/*const add=(a,b)=>(a+b);
    console.log(add(9,10));*/
    

const bp=()=>{
    console.log("i am arrow function");
}
bp();

const mul=x=>x*x;
console.log(mul(22));

const mulvalue=(x,y,z=30)=>{
console.log(x+" "+y+" "+z);

}
mulvalue(55,88);

const name=(x,y)=>[x,y];
console.log(name(5,3));


const add=(a,b)=>(a+b);
console.log(add(5,7));

const a=(()=>{
console.log("hee hee hee");
});