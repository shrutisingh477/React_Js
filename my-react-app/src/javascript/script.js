// console.log("hello");
// alert("hello");

// document.body.childNodes[3].innerText="abcd";

// let button=document.getElementById("myid");
// console.dir(button);

// let headings=document.getElementsByClassName("myclass");
// console.dir(headings);

// let paragraph=document.getElementsByTagName("p")
// console.dir(paragraph);

// let firstelement=document.querySelector("#myid");
// console.dir(firstelement);

// let allelement=document.querySelectorAll(".myclass");
// console.dir(allelement);

// let heading=document.querySelector("h2");
// console.dir(heading.innerText);
// heading.innerText="apna college";

//let divs=document.querySelectorAll(".box");
//console.dir(divs.innerText);
// divs[0].innerText="new unique value 1";
// divs[1].innerText="new unique value 2";
// divs[2].innerText="new unique value 3";

// let div=document.querySelector("div");
// console.log(div);
// let id=div.getAttribute("id");
// console.log(id);

// let para=document.querySelector("p");
// console.log(para.getAttribute("class"));

// let div=document.querySelector("div");
// console.log(div.getAttribute("id"));

// let para=document.querySelector("p");
// console.log(para.setAttribute("class","newclass"));

//  let div=document.querySelector("div");
// console.log(div.setAttribute("id","newid"));

// let div=document.querySelector("div");
// div.innerText="shruti singh";
// div.style.backgroundColor="purple";
// div.style.fontSize="20px";

// let heading=document.createElement("h1");
// heading.innerHTML="<i>this is a heading</i>";
// console.log(heading);

// let div=document.querySelector("div");
// div.before(heading);

// let para=document.querySelector("p");
// para.remove(para);

// let newbtn=document.createElement("button");
// newbtn.innerText="click me";
// newbtn.style.backgroundColor="red";
// newbtn.style.color="white";

// document.querySelector("body").prepend(newbtn);

// let para=document.querySelector("p");

// let btn1=document.querySelector("#btn1");
// btn1.onclick=(e)=>{
//      console.log(e);
//      console.log(e.type);
//      console.log(e.target);
//     console.log(e.clientX,e.clientY);
// }
// let btn1=document.querySelector("#btn1");
// btn1.addEventListener("click",()=>{
//     console.log("button1 was clicked-handler1 ");
//     })
// btn1.addEventListener("click",()=>{
//     console.log("button1 was clicked-handler2");
// })
// const handler3=()=>{
// console.log("button1 was clicked-handler3");
// btn1.addEventListener("click",handler3);
// }

// btn1.addEventListener("click",()=>{
//     console.log("button1 was clicked-handler4");
// })

// btn1.removeEventListener("click",handler)

// light mode or dark mode
// let modebtn= document.querySelector("#mode");

//  let currmode="light"//dark 
// modebtn.addEventListener("click",()=>{
    
//     if(currmode==="light"){
//         currmode="dark";
//         document.querySelector("body").style.backgroundColor = "black";
//     }
//   else{
//         currmode="light";
//         document.querySelector("body").style.backgroundColor = "white";
//     }
//     console.log(currmode);
// })

//class and object
// const student={
//     fullname: "shruti singh",
//     marks: 78,
//     printmarks: function(){
//         console.log("marks=", this.marks);
//     }
//     }
// const employee={
//     caltax(){
//         console.log("tax rate is 10%");
//     },
    
// }
// const karanArjun={
//     salary:50000,
// };
// const karanArjun2={
//     salary:50000,
// };
// const karanArjun3={
//     salary:50000,
// };
// karanArjun.__proto__=employee;
// karanArjun2.__proto__=employee;
// karanArjun3.__proto__=employee;

// class car{
//     constructor(brand,mileage){
       
//         this.brand= brand;
//         this.mileage= mileage;
//     }
//     start(){
//         console.log("start");
//     }
//     stop(){
//         console.log("stop");
//     }
//     setbrand(brand){
//         this.brandname= brand;
//     }
//      }
//      let fortuner= new car("fortuner",10);
//      let farrari= new car("farrari",19); 

// class parent{
//     hello(){
//         console.log("hello");
//     }
// }
// class child extends parent{

// }
// let obj=new child()

// class person{
//     constructor(species,name){
       
//         this.species= species
//         this.name= name
//     }
//     eat(){
//         console.log("eat");
//     }
//     sleep(){
//         console.log("sleep");
//     }
   
// }
// class engineer extends person{
//     constructor(species,name){
       
//         super(species,name);
       
       
//     }
//     work(){
//         super.eat();
//     console.log("solve problems,build something");
//     }
//    }
//   let engobj= new engineer("homo sapiens","shruti");
//pq1

// class user{
//     constructor(name,email){
//         this.name= name;
//         this.email= email;
//     }
//     viewdata(){
//         console.log("view website data");
//     }
//     }
//     class admin extends user{
//         editdata(){
//             console.log("edit website data");
//         }
//     }
// let student1= new user("shruti","abc@gamil.com");
// let student2= new user("shraddha","xyz@gmail.com");
// let admin1= new admin("admin","admin@gmail.com");

// let a=15;
// let b=20;
// console.log("a=",a);
// console.log("b=",b);
// console.log("a+b=",a+b);
// try{
// console.log("a+b=",a+c);//error
// }catch(err){
//     console.log("error");
// }
// console.log("a+b=",a+b);
// console.log("a+b=",a+b);
// console.log("a+b=",a+b);
// console.log("a+b=",a+b);

//syncronous,syncronous
// console.log("one");
// console.log("two");
// function hello(){
//     console.log("hello")
// }
// setTimeout(hello,2000);
// console.log("three");
// console.log("four");

//callback
// function sum(a,b){
//     console.log(a+b);
// }
// function calculator(a,b,sum){
// sum(a,b);
// }
// calculator(1,2,sum);
   
// function hello(){
//     console.log("hello");
// }
// setTimeout(hello,3000);

//nesting
// let age=19;
// if(age>=18){
// if(age>=60){
// console.log("senior")
// }else{
//     console.log("middle");
// }
// }else{
//     console.log("child");
// }


// function async1(){
//    return new Promise((resolve,reject)=>{
//       setTimeout(()=>{
//        console.log("some data1");
//        resolve("success1");
//       },4000)
//    })
// }
// function async2(){
//    return new Promise((resolve,reject)=>{
//       setTimeout(()=>{
//        console.log("some data2");
//        resolve("success2");
//       },6000)
//    })
// }
// console.log("fetching data1...");
// async1().then((res)=>{
// console.log("fetching data2...");
// async2().then((res)=>{
//  })
// })
// const getpromise=()=>{
// return  new Promise((resolve,reject)=>{
//   console.log("i am a promise");
//   resolve("success");
//      reject("error")
// })
// }
// let promise=getpromise();
// promise.then(()=>{
//     console.log("promise fulfilled");
// })
// promise.catch(()=>{
//     console.log("promise rejected");
// })

// async function hello(){
//    console.log("hello");
// }

// function api(){
//    return new Promise((resolve,reject)=>{
//       setTimeout(()=>{
//       console.log("check wheather data");
//       resolve("success");
//       },2000);
//    })
// }
//  async function getweatherdata(){
//    await api();
//     await api();
     //  }

// function getdata(dataid,getnextdata){
//    return new Promise((resolve,reject)=>{
//     setTimeout(()=>{
//           console.log("data",dataid);
//          resolve("success");
//         // reject("error");
//           if(getnextdata){
//              getnextdata();
//           }
//          },3000);
//    });
//     }
   //async-await
   // async function getalldata(){
   //    console.log("getting data 1...")
   //    await getdata(1);
   //    console.log("getting data 2...")
   //    await getdata(2);
   //    console.log("getting data 3...")
   //    await getdata(3);
   //}
    //IIFE
   // (async function(){
   //    console.log("getting data 1...")
   //    await getdata(1);
   //    console.log("getting data 2...")
   //    await getdata(2);
   //    console.log("getting data 3...")
   //    await getdata(3);
   // })();

//promise chain
//    console.log("getting data1...");
//   getdata(1)
//   .then((res)=>{
//    console.log("getting data2...");
//    return getdata(2);
//   })
//    .then((res)=>{
//       console.log("getting data3...");
//       return getdata(3);
//    })
//       .then((res)=>{
//         console.log(res);
//       })
   
//callback hell
//   getdata(1,()=>{
//     console.log("getting data 2...");
//     getdata(2,()=>{
//         console.log("getting data 3...");
//         getdata(3,()=>{
//             console.log("getting data 4...");
//             getdata(4);
//         });
//     });
//   });

//fetch api
const URL = "https://official-joke-api.appspot.com/random_joke";

const para = document.querySelector("#para");
const btn = document.querySelector("#btn");

async function facts(){
   let promise =  await fetch(URL);
console.log(promise);
let data = await promise.json();

para.innerText = data.setup;
}
btn.addEventListener("click",facts);

