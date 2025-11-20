//hoisitng normal or arrow anything is fine

// console.log(game)
// var game="GTA"
// let game1="GTA"
// console.log(hello())

//closure normal or arrow anything is fine
// function outer(){ 
//     let x=10; 
//     return ()=>{ 
//         console.log(x); 
//     }
// }
// let fn = outer(); 
// fn();

// for(let i=1;i<=3;i++){
//   setTimeout(() => console.log(i), 2000);
// }
// for (var i = 1; i <= 3; i++) {
//   setTimeout(function() {
//     console.log(i);
//   }, 2000);
// }


// function makeAdder(x) {
//   return function(y) {
//     return x + y;
//   }
// }

// const add5 = makeAdder(5);
// console.log(add5(10));

// function create() {
//   let x = 0;
//   return () => console.log(++x);
// }

// const a = create();
// const b = create();

// a();
// a();
// b();
// a();

// function delayed() {
//   var msg = "Hello";
//   setTimeout(function() { console.log(msg), 500});
// }
// delayed();

//this
// const obj = {
//   name: "Rakesh",
//   getName() {
//     console.log(this.name);
//   }
// };
// obj.getName();

// const obj = {
//   name: "Rakesh",
//   getName: () => {
//     console.log(this.name);
//   }
// };
// obj.getName();

// function test() {
//   console.log(this);
// }
// test();

// const obj = {
//   x: 10,
//   show() {
//     setTimeout(function() {
//       console.log(this.x);
//     }, 500);
//   }
// };
// obj.show();

// const obj = {
//   x: 10,
//   show() {
//     setTimeout(() => {
//       console.log(this.x);
//     }, 500);
//   }
// };
// obj.show();

//   let obj = { x: 50 };
// function show(a,b) {
//   console.log(this.x + a - b);
// }

// const bindeed=show.bind(obj, 10,10);
// bindeed()

// const obj = {
//   name: "Rakesh",
//   getName() {
//     console.log(this.name);
//   }
// };

// obj.getName()

// const obj = {
//   x: 10,
//   show: ()=> {
//     console.log(this.x);
//   }
// };

// obj.show();

// const obj = { x: 100 };

// const fn = () => console.log(this.x);

// fn.call(obj);

// const show = () => {
//     console.log(arguments);
//   }
  
//   show(1, 2, 3);

// 1️⃣ Normal code  
// 2️⃣ async/await (after await)  
// 3️⃣ Promise.then  
// 4️⃣ queueMicrotask  
// 5️⃣ setTimeout  
// 6️⃣ setInterval  
// 7️⃣ setImmediate  
// 8️⃣ fetch → then()  

//promise. async function will return promise, await unwraps promise
// Promise.resolve(3)
//     .then(x=>x+33)
//     .then(x=>console.log(x))
// Promise.reject('error')
//     .catch(console.log)
// Promise.resolve(100)
//   .finally(() => console.log("done"))
//   .then(console.log);
  
  // Promise.all([
//   Promise.resolve(10),
//   Promise.resolve(20)
// ]).then(console.log);

//   async function test() {
//   return 5;
// }
// console.log(test());

// async function test() {
//   const val = await Promise.resolve(20);
//   console.log(val);
// }
// test();

// async function fun() {
//   await new Promise(res => setTimeout(res, 1000));
//   console.log("done");
// }
// fun();

// async function loop() {
//   for(let i=1;i<=3;i++){
//     await new Promise(res => setTimeout(res, 500));
//     console.log(i);
//   }
// }
// loop();

// Comparing objects/arrays checks memory reference —
// same reference → true
// different reference → false
// console.log(typeof null);
// console.log([] == []);

//  let x = [1, 2]; 
// let y = x; 
// y.push(3); 
// console.log(x);

// console.log('5' - 2);
// What happens if you call a function before its declaration using var, let, and function?
// console.log(true == '0')
// console.log(typeof NaN)

//  for (var i = 0; i < 3; i++) { setTimeout(() => console.log(i), 0); }
// What happens if you use let instead of var in the above code?
// Explain how closures retain variables after function execution.
// What is the difference between lexical scope and block scope?
// How do you fix closure inside a loop?

// const obj = { 
//     name: 'Rakesh', 
//     getName() { 
//     console.log(this.name); 
// } 
// };
// const f = obj.getName;
// f();

// 1. second largest
// Input:  [7, 4, 9, 1, 3]
// Output: 7
// const arr=[7,4,9,1,3]
// const largest=arr.sort((a,b)=>b-a)[1]
// console.log(largest)

// 2. first repeating element
// Input:  [2, 5, 1, 2, 3, 5]
// Output: 2
// const arr2=[2, 5, 1, 2, 3, 5]
// const repeat=arr2.find((num,index)=>arr2.indexOf(num) !==index)
// console.log(repeat)

// 3. remove duplicates from array
// Input:  [1, 2, 2, 3, 4, 4, 5]
// Output: [1, 2, 3, 4, 5]
// const arr3=[1, 2, 2, 3, 4, 4, 5]
// const duplic=[...new Set(arr3)]
// console.log(duplic)

//4. find missing number from sequence 
// Input:  [1,3,2,5]
// Output: 4
// const arr4=[1,2,3,5]
// const sorted=arr4.sort((a,b)=>a-b)
// const missing=sorted.find((num,index)=>num!==index+1)-1
// console.log(missing)


