
const person={
    fname:"teena",
    lname:"ray",
    age:23,
    m:function(){
        console.log(`${this.fname} lname is ${this.lname}`);
    }
}
const person2={
    fname:"naina",
    lname:"pardhi"

}
const person1={
    age:20

}

/// assign method =>(target,source)=>target copy proprties form  source

console.log(Object.assign(person,person2,person1));


// entries method return the data in key value pair
console.log(Object.entries(person));

// fromEntrires like a map method

const entries = [
  ['name', 'Alice'],
  ['age', 25],
  ['city', 'London']
];

//  show the person value
console.log(Object.values(person));

const obj = Object.fromEntries(entries);
console.log(obj);