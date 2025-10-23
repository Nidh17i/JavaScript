
const arr=[1,2,3,4];
const [a,b,c,d]=arr;
console.log(a);
console.log(b);
console.log(c);

const [x=1,y=2]=[];
console.log(x,y);

const [p,,q]=[1,2,3];
console.log(q);

// object

const obj={name:"Nidhi",age:25};
const {name,age}=obj;
console.log(name);
console.log(age);

const {name:username}=obj;
console.log(username);

const {city="delhi"}=obj;
console.log(city);

// spread


let g=[10,2,30,20,50];
let f=[...g,56,88,41];
console.log(f);

const [first,...rest]=[10,20,30,40];
console.log(first);
console.log(rest);

function sum(...number){
    return number.reduce((a,b)=>(a+b));
}
console.log(sum(55,55,55));


function greet(name="Guest"){
    console.log(`Hello ${name} my website`);
}
greet();
greet("nidhi");
let nn=((a=0,b=5)=>{
console.log(`sum of the a and b is ${a+b}`);
})
nn();
nn(100,2);


