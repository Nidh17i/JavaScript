function person(name,age,h){
    this.name=name;
    this.age=age;
    this.h=h;
    this.member="yes";

}
let mother=new person('amma',55,5);
console.log(mother);
let teacher=new person('priya',25,5.5,'no');
console.log(teacher);