
// 1-masala
// class Person{
//     constructor(name,age){
//         this.name = name
//         this.age = age 
//     }
//     greet(){
//         return { 
//         name:this.name,
//         age:this.age
//         };
//     }
// }
// let info = new Person("Muxlisa",20)
// console.log(info.greet());








//3-misol

// class Rectangle{
//     constructor(width,height){
//         this.width = width
//         this.height = height

//     }
//     area(){
//         let yuza = this.width * this.height
//         return yuza;
//     }
//     perimeter(){
//         let per = 2*(this.width + this.height)
//         return per;
//     }
// }
// const rectangle1 = new Rectangle(3,4)
// console.log(rectangle1.area());


//4-misol

// class Student{
//     constructor(name,id,grades){
//         this.name = name 
//         this.id = id
//         this.grades = grades
//     }
// calculateAverange(){
//     let sum = this.grades.reduce((a, b) => a + b);
//     return sum / this.grades.length;
//     }
// }

// const student1 = new Student ("MUXLISA",400,[4,5,5,4]);
// console.log(student1.calculateAverange());


//5-misol

// class Clock {
//     displayTime() {
//       const now = new Date();
//       return now.toLocaleTimeString();
//     }
//   }
  
//   let clock = new Clock();
  
//   setInterval(() => {
//     console.log(clock.displayTime());
//   }, 1000);
  
  


//6-misol

// class Employee{
//     constructor(name,position,salary){
//         this.name = name
//         this.position = position
//         this.salary = salary
//     }
//     giveRaise(pul){
//     this.salary += pul;
//     return this.salary
//     }
// }
// let employee1 = new Employee("MUXLISA","dasturchi",3000)
// employee1.giveRaise(100)
// console.log(employee1.salary);

//7-misol

// class Order{
//    constructor(h=[]) {
//     this.items = h
//    }
//    addItems(name,price){
//    this.items.push([name,price])
//    }
//    removeItems(name){
//     for (let i = 0; i < this.items.length; i++) {
//      if (this.items[i][0] === name) {
//     this.items.splice(i, 1);
//             break; 
//  }
//  }
// }
//    print() {
//     for (let i of this.items) {
//       console.log(i[0] + " - " + i[1]);
//     }
//   }
//    calculatorTotal() {
//     let total = 0;
//     for (let i of this.items) {
//       total += i[1];
//     }
//     return total;
//   }

// }
// const order1 = new Order();
// order1.addItems("durdona",10)
// order1.addItems("muxlisa",11)
// // order1.print()
// order1.removeItems("durdona")
// order1.print()
// console.log(order1.calculatorTotal());





//8-misol

// class Calculator{
//     constructor(a,b){
//         this.a = a
//         this.b = b
//     }
//     add(){
//     let q = this.a + this.b
//     return q;
//     }
//     subtract(){
//     let k = this.a - this.b
//     return k;  
//     }
//     multiply(){
//     let m = this.a * this.b
//     return m;
//     }
//     divide(){
//     let d = this.a / this.b
//     return d;
//     }

// }
// let calculator1 = new Calculator(6,4)
// console.log(calculator1.multiply());


//9-misol

// class Stack{
//     constructor(y = []){
//         this.items = y
//     }
//     push(m){
//         this.items.push(m);
//     }
//     pop(){
//         return this.items.pop();
//     }
//     isEmpty(){
//        return this.items.length === 0;
//     }
//     print(){
//         console.log(this.items);
        
//     }
     
// }
// let stack1 = new Stack([6,5,3])
// stack1.push(8)
// stack1.print()
// console.log(stack1.isEmpty());





//10-misol

// class Vehicle{
//    constructor(speed,comfort){
//     this.speed = speed
//     this.comfort = comfort
//    }
// }
// class Car extends Vehicle{
//     constructor(speed,comfort,build){
//         super(speed,comfort)
//         this.build = build
//     }
// }
// let newCar = new Car(400,"bagaj","gaz")
// console.log(newCar);
