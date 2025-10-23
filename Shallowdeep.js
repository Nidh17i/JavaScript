let obj = {
    name:"bestpeers",
    age:32,
    NOofEmp:54,
    
    address : {
        line : "EC",
        pin :34434
    }
}

let obj2 = obj // same refernece
let obj3 = {...obj2 } //shallow copy
let obj4 = JSON.parse(JSON.stringify(obj))//deep copy


obj.name = "CIS"
console.log(obj2)


obj2.age = 43
obj2.address.pin = 43
obj2.address.pin = 23323



// console.log(obj)
// console.log(obj3)
// console.log(obj4))

