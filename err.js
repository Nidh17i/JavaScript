
// // //1
 
// //      let str="I love JavaScript arrays so much";

// // // Remove the first word and last word.
// //  //ans.shift().pop(); // ???// pop is not a function
// //  //console.log(ans);

// //  // pop is not a function error
// //  // ans.shift() return a string and pop() is the array method

// //  //2
// // /*
// // let reduce=arr.reduce((acc,curr)=>curr+acc,0);
// // let average=reduce/2;
// // console.log(average);*/
// //  let arr=[10,50,80,90];
// // let reduce=arr.reduce((acc,curr)=>curr+acc,0);
// // let average=reduce/arr.length;
// // console.log(average);

// // //3

// // // ### has (for Map/Set)
// // /* Map=> store the value in key value pair 
// // Set store the unique value*/

// // //4

// // let b=["banana", "apple", "cherry", "Xee", "Bad"];
// // let sort=b.sort((a,b)=>a.toUpperCase().localeCompare(b.toUpperCase()));
// // console.log(sort);

// // //5

// // // Convert an array of  first names ["alice", "bob", "charlie"] into uppercase.

// // let brr=["alice", "bob", "charlie"];
// // // let u=brr.map(x=>{
// // //     if(x==='alice'){
// // //         return x.toUpperCase();
// // //     }
// // //     return x;
// // // });
// // console.log(brr.map(x=>x.charAt(0).toUpperCase()+x.slice(1)));
// // // console.log(u); "charlie"];
// // // let u=brr.map(x=>{
// // //     if(x==='alice'){
// // //         return x.toUpperCase();
// // //     }
// // //     return x;
// // // });
// // console.log(brr.map(x=>x.charAt(0).toUpperCase()+x.slice(1)));
// // // console.log(u);

// // //6
// // //Count how many times each word appears in ["apple", "banana", "apple", "orange", "banana", "apple"].

// // // for loop
// // let s=["apple", "banana", "apple", "orange", "banana", "apple"];
// //  let count={};
// //  for(let i=0;i<s.length;i++){
// //     let c=s[i];
// //     if(count[c]){
// //         count[c]++;
// //         }
// //     else{
// //         count[c]=1;
// //     }
    
// //  }
// //  console.log(count);

// //  // reduce method


// //  let ans=s.reduce((acc,curr)=>{
// //     acc[curr]=acc[curr]||0+1;
// //     return acc;
// //  },{});
// // console.log(ans);*/


class Counter {
  constructor() {
    this.count = 0;
  }

  increment() {
    this.count++;
    return this.count;
  }

  static reset() {
    this.count = 0;
    return this.count;
  }
}

const c1 = new Counter();
console.log(c1.increment()); 
console.log(c1.count)
console.log(c1.increment()); 

console.log(Counter.reset());
console.log(c1.count)
console.log(c1.count); 
