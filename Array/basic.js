
/*const arr=[99,100,10,20,30,40,50];
console.log(arr);

const brr=new Array(10,20,30,40,50,60,80,90);
console.log(brr);

arr.sort();
console.log(arr);

arr.sort((a,b)=>a-b);
console.log(arr);*/


/*for(let i=0;i<=10;i++){
    console.log(i);
}*/


/*let arr=[1,2,5,8,8,4];
    
arr.forEach((n=n*2)=>{
    console.log(n);

})
let a=arr.map((n=>n*2));
console.log(a);

let odd=arr.filter(n=>n%2 !=0 );
console.log("odd number in the array"+odd);

let someone=arr.find(a=>a>5);
console.log(someone);

let index=arr.findIndex(a=>a===5);
console.log(index);

arr.push("Nidhi");
console.log(arr);
arr.unshift("prince");
console.log(arr);

arr.pop();
arr.shift();
console.log(arr);*/

/*let a=[1,2,3,4,5];
console.log(a.slice(1,3));
console.log(a);
*/
const colors = ["red", "yellow", "blue"];
colors[5] = "purple";
colors.forEach((item, index) => {
  console.log(`${index}: ${item}`);
});

    const sentence = "Hello world from JavaScript";
    const words = sentence.split(" -");
    console.log(words); // Output: ["Hello", "world", "from", "JavaScript"]

