

//   fetch('https://fakestoreapi.com/carts')
//   .then(response=>response.json())
//   .then(data=>console.log(data) )
//   .catch(err=>console.log(err));




// async function fetchData(){
//  let res= await fetch('https://fakestoreapi.com/carts')
//  const data=await res.json();
//  console.log(data);

// }

// fetchData();

// async function fetchData(){
//     const res= await fetch('https://fakestoreapi.com/carts')
//     const data=await res.json();
//     console.log(data);
// }

// fetchData();


async function fetchData(){
    let res= await fetch('https://jsonplaceholder.typicode.com/posts');
    let data=  await res.json();
    for(let i=0;i<5;i++){
        console.log(`post ${i+1} title :${data[i].title}`)

    }
    
}
fetchData();
