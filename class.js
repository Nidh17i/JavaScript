
/*class Person{
    constructor(name,age){
        this.name=name;
        this.age=age;
    }
    g(){
        console.log(`My name is ${this.name} and i am ${this.age} year old `);
    }
}
let p1=new Person("Nidhi",25);
p1.g();

class area{
    constructor(h,w){
        this.h=h;
        this.w=w;
    }
    p(){
        console.log(`area of this height ${this.h} and  width ${this.w} is ${this.h*this.w}`);
    }
}
const obj=new area(15,25);
obj.p();

// Inheritance in class

class car{
    constructor(model,name,year){
        this.model=model;
        this.name=name;
        this.year=year;
    }
    d(){
        console.log(`Name of car ${this.name} and model is ${this.model} and year is ${this.year}`);
    }
}

class Thar extends car{
    
    constructor(model,name,year,power){
        super(model,name,year)
        this.power=power;
    }
    g(){
        console.log(`power is active in the ${this.power} hours`);
    }
}
const l=new Thar("ModelS","Thar",2025,24);
l.d();
l.g();*/



class person{
    constructor(name,age){
        this.name=name;
        this.age=age;
    }
    g(){
        console.log(`my name is ${this.name} and my age is ${this.age}`);
    }
}
let p1= new person("Nidhi",25);
//p1.g();

class student extends person{
    
    constructor(name,age,c){
    super(name,age)
    this.c=c;
    }
    h(){
        console.log(`my name is ${this.name} and class is ${this.c} and my age is ${this.age}`);
    }
}
let s1=new student("naina",44,8);
s1.h();
s1.g();


