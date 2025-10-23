

/*let arr=[20,55,88,25,88,23,88,66,20];

let duplicate=[...new Set(arr)];

console.log(duplicate);
 let sl=duplicate.sort((a,b)=>(b-a));
 console.log(sl[0]);
 console.log(sl[2]);*/

 // remove duplicate

 let a=[20,55,45,88,55,66,44,44,77];
 a.sort((a,b)=>(a-b));
 let b=[];
 let j=0;
 for(let i=0;i<a.length;i++){
    if(a[i]!=a[i+1]){
      b.push(a[i]);
    }

 }
 for(let i=0;i<b.length;i++){
    console.log(b[i]);
 }

 // target sum

 let arr=[99,1,50,50,55,88,7,66,44];
 let target=100;
 let ans=[]

 for(let i=0;i<arr.length;i++){
    for(let j=i;j<arr.length;j++){
        if(arr[i]+arr[j]==target){
            ans.push([arr[i],arr[j]]);
            
        }
    }
 }
 console.log(ans);
 l//et arr=[]
