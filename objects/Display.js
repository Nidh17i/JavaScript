
let obj={
    n:'pop',
    m:'push'
}
let h=obj;
console.log(h);
console.log(obj);

for(key in obj){
    console.log(`key:${key} value:${obj[key]}`);
}
console.log("/****** */");

// values return in array
let arr=Object.values(obj);
console.log(arr);

// value return in key and value 
let a=Object.entries(obj);
console.log(a);

for(let [key,value] of Object.entries(obj)){
    console.log(`${key},${value}`);
}

// return a object as string
console.log(JSON.stringify(obj));