
// From an array of numbers [12, 5, 8, 130, 44], 
// return only the numbers greater than 10.  
// From an array of words ["cat", "elephant", "dog", "tiger"],
//  filter out words shorter than 4 letters.

const { clearScreenDown } = require("readline");
const { CLIENT_RENEG_LIMIT } = require("tls");

// let arr=[12,5,8,130,44,10];
// let filter=arr.filter(x=>x>=10);
// console.log(filter);

// let s=["cat", "elephant", "dog", "tiger"];
// let string=s.filter(x=>x.length<4);
// console.log(string);

// Given [1, 2, 3, 4], create a new array with the
//  squares of each number.  
// Convert an array of names ["alice", "bob", "charlie"] 
// into uppercase.

// const arr=[1,2,3,4];
// const a=arr.map(x=>x*x);
// console.log(a);
// const s=["alice", "bob", "charlie"];
// let ans=s.map(x=>x.toUpperCase());
// console.log(ans);

// ### reduce
// Find the sum of numbers in [3, 7, 2, 9].  
// Find the product of all numbers in [2, 3, 4].  
// Count how many times each word appears in
//  ["apple", "banana", "apple", "orange", "banana", "apple"].

// let arr=[3,7,2,9];
// let sum=arr.reduce((acc,curr)=>acc+curr,0);
// console.log(sum);

// let s=["apple", "banana", "apple", "orange", "banana", "apple"];

// let word=s.reduce((acc,curr)=>{
//      acc[curr]=(acc[curr]||0)+1;
// return acc;
// }
//  ,{});
//  console.log(word);

/*## slice
From [1,2,3,4,5,6], extract numbers from index 2 to 4.  
Copy the last 3 elements of an array without modifying 
the original.

// ### splice
// From [10,20,30,40,50], remove the element at index 2.  
// Insert "hello" and "world" at index 1 of [1,2,3].*/
 
// // let arr=[1,2,3,4,5,6];
// // let extract=arr.slice(3);
// // console.log(extract);

// let arr=[10,20,30,40,50];
// let c=arr.splice(2,1);
// console.log(arr);
// console.log(c);

// Sort [40, 100, 1, 5, 25, 10] in ascending order.  
// Sort ["banana", "apple", "cherry"] alphabetically.

// let arr=[40,100,1,5,25,10];
// let sort=arr.sort((a,b)=>(a-b));
// console.log(sort);

// let c=["banana", "apple", "cherry"];
// let s=c.sort()

