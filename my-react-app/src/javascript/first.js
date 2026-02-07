// name="tony kakkar";
// age=24;
// price=150.50;
// x=null;
// y=undefined;
// isfollow=true;
// name="neha kakkar";
// console.log(name);

// fullname="shruti singh";
// FULLNAME="mayank singh";
// _fullname="shruti singh";
// $fullname="shruti singh";
// fullname123="shruti singh";
 
// console.log(fullname);
// console.log(FULLNAME);

// {
//     let a=5;
//     console.log(a);
// }
// {
//     let a=10;
//     console.log(10);
// }
// let name="tony stark";
// let age=24;
// let price=100;
// let isfollow=false;
// let x=null;
// const student={
//     name:"shruti singh",
//     rollno:32,
//     age:19,
//     cgpa:8.3,
//     ispass:true,
// };
// student["name"]="tony stark"
// console.log(student["name"]);
// const product={
//     name:"ball pen",
//     color:"black",
//     rating:4,
//     price:270,
//     off:5,
// }
// console.log(product);
// const profile={
//     username:"shradha khapra",
//     post:195,
//     followers:569,
//     following:4,
//     isfollow:true,
//     detail:"apna college",
// }
// console.log(profile);

//airthmatic operators
// let a=5;
// let b=2;
// console.log("a=",a ,"b=",b);
// console.log("a+b=",a+b);
// console.log("a-b=",a-b);
// console.log("a*b=",a*b);
// console.log("a/b=",a/b);
// console.log("a%b=",a%b);
// console.log("a**b=",a**b);

// unary operator
// let a=5;
// let b=2;

// a=a+1;
// console.log("a=",a);
// b=b+1;
// console.log("b=",b);

// a++;
// console.log("a=",a++);
// b++;
// console.log("b=",b);

// console.log("a++=",a++);
// console.log("a=",a);
// console.log("a--=",a--);
// console.log("a=",a);

// console.log("++a=",++a);
// console.log("a=",a);
// console.log("--a=",--a);
// console.log("a=",a)

//assignment operator
// let a=5;
// let b=2;

// a**=4;//a=a**4
// console.log("a=",a);

//comparasion operator
// let a=6;
// let b=5;

// console.log("6>=5",a>=b);

//logical operator
// let a=5;
// let b=2;

// console.log("!(5<2)=",a!==2);

//conditional statement(if statement)
// let age=20;

// if(age>=18){
// console.log("you can vote");
// }
// if(age<18){
// console.log("you cannot vote");
// }

// let mode="light";
// let color;

// if(mode==="dark"){
// color="black";
// }
// if(mode==="light"){
//     color="white";
// }
// console.log(color);

//conditional statement(if-else statement)
// let age=15;
// if(age>=18){
//     console.log("vote");
// }
// else{
//     console.log("not vote");
// }

// let mode="light";
// let color;
// if(mode==="dark"){
//     color="black";
// }
// else{
//     color="white";
// }
// console.log(color);

// let num=13;
// if(num%2===0){
//     console.log(num,"is even");
// }
// else{
//     console.log(num,"is odd");
// }

//conditional statement(else-if statement)
// let age=50;
// if(age<18){
//     console.log("junior");
// }
// else if(age>60){
//     console.log("senior")
// }
// else{
//     console.log("middle");
// }

// let mode="golden"
// let color;
// if(mode==="dark"){
//     color="black";
// }
// else if(mode==="blue"){
//     color="blue";
// }
// else if(mode==="pink"){
//     color="pink";
// }
// else{
//     color="white";
// }
// console.log(color);

//ternary operator
//let age=35;
// let result=age>=18?"adult":"not adult";
// console.log(result);

//pq 1
//  let num = prompt("enter a number");

//  if (num%5===0)   {
//     console.log(num, "is multiple of 5");
//  }
//  else{
//     console.log(num, "is not a multiple of 5");
//  }

//pq 2
// let score = prompt("enter your score (0-100)");
// let grade;

// if(score>=90 && score<=100){
//     grade="A"
// }
// else if(score>=70 && score<=89){
//     grade="B"
// }
// else if (score>=60 && score<69){
//     grade="c"
// }
// else if (score>=50 && score<=59){
//     grade="D"
// }
// else if (score>=0 && score<=49){
//     grade="f"
// }
// console.log(grade);

//loop and string 
//loop
//print 1 to 5
// for (i=1;i<=5;i++){
// console.log("apna college");
// }
// console.log("loop hass ended");

//print sum of 1 to 5
// let sum=0;
// for(let i=1;i<=5;i++){
//     sum=sum+i;
// }
// console.log("sum=",sum);

//print sum of 1 to n
// let sum =0; 
// let n=100;
// for (i=1;i<=n;i++){
//     sum=sum+i;
// }
// console.log("sum=",sum);

//print 1 to 5]
// for(let i=1;i<=5;i++){
//     console.log("i=",i);
// }

//while loop
// let i=1;
// while(i<=5){
//     console.log("i=",i);
//     i++;
// }

//do while loop
// let i=1;
// do{
//     console.log("i=",i);
//     i++;
// }while(i<=5);

//for-of loop
// let str="javascript";
// let size=0;
// for(let i of str){
//     console.log("i=",i);
//     size++;
// }
//    console.log("string size=",size);

//for-in loop
// let student={
//     name:"shruti",
//     age:19,
//     cgpa:7.5,
//     ispass:true,
// };
// for(let key in student){
//     console.log("key=",key ,"value=", student[key]) ;
// }

//pq 1
// for(num=0;num<=100;num++){
//     if(num%2!==0){
//         console.log("num=",num);
//     }
// }

//pq2
// let gamenum=40;
// let usernum = prompt("guess the game number");

// while(usernum != gamenum){
//     usernum = prompt("you enterned wrong number,guess again");
// }
//     console.log("congratulations, you entered the right number");

//string
// let str="javascript";
// console.log(str[5]); 
 
//template literals
// let specialstring = `this is a template literal ${1+2+3}`;
// console.log( specialstring);

// let obj={
//     item :"pen",
//     price : 10,
// };
// let output=`the cost of ${obj.item} is ${obj.price} rupees`;
// console.log(output);

// console.log("the cost of", obj.item, "is", obj.price ,"rupees");

// console.log("apna\ncollege");
// let str= "apna\tcollege";
// console.log(str.length);
 
//string methods
// let str="javascript";
// str= str.toUpperCase();
// console.log(str);

// let str="javascript";
// str= str.toLowerCase();
// console.log(str);

// let str="  apna college  js  ";
// console.log(str.trim());

// let str="javascript";
// console.log(str.slice(2,7));

// let str1 ="java";
// let str2 = "script";

// let result = str1.concat(str2);
// console.log(result);

// let str = "hello";
// console.log(str.replace("lo","p"));

// let str = "javascript";
// console.log(str.charAt(3));

//pq
// let fullname = prompt("enter your fullname");
// let username="@"+fullname+fullname.length;
// console.log(username);

//arrays
// let marks = [65,67,90,46,89];
// console.log(marks);

//let heroes=["ironman","hulk","thor","spiderman","batman","krish"];
// for(let i=0;i<heroes.length;i++){
//     console.log(heroes[i]);
// }
// for(let hero of heroes){
//     console.log(hero.toUpperCase());
// }
//pq1
// let marks=[85,97,44,37,76,60];
// let sum=0;
// for(let val of marks){
//     sum=sum+val;
// }
// let avg=sum/marks.length;
// console.log(`average marks of the class = ${avg}`);

//pq2
// let items=[250,645,300,900,50];
// for(let i=0;i<items.length;i++){
//     let offer=items[i]/10;
//     items[i]=items[i]+offer;
// }
// console.log(items);

//string methods
// let arr=[1,2,3,4,5,6,7];
// arr.splice(2,2,101,102);
//add 
// arr.splice(3,0,99);
//delete
//arr.splice(3,1);
//replace
// arr.splice(4,1,45);

//pq
// let companies=["bloomberg","microsoft","uber","google","ibm","netflix"];
// companies.splice(0,1);
// companies.splice(2,1,"ola");
// companies.push("amazon");

//function
// function sum(x,y){
//     s=x+y;
//    return s;
//     }
// let val=sum(3,4);
// console.log(val);

//arrowfunction
// const arrowsum=(a,b)=>{
//     console.log(a+b);
// }
// const arrowmul=(a,b)=>{
//     console.log(a*b);
// }
// let arrowfunction=(a,b)=>{
//     return(a+b);
// } 

//pq1
// function countvowels(str){
//    let count=0;
//     for(const char of str){
//         if(char === "a" || char ==="i" || char === "o" || char === "e" || char === "u"){
//             count++;
//         }
//     }
//     console.log(count);
// }
// const arrowvol=(str)=>{
//     let count=0;
//     for(const char of str){
//         if(char === "a" || char ==="i" || char === "o" || char === "e" || char === "u"){
//             count++;
//         }
//     }
//     console.log(count);
// }

//foreachloop
// let arr=["mumbai","pune","delhi","goa","jabalpur"];
//     arr.forEach((val,idx,arr)=>{
//         console.log(val,idx,arr);
//     });
//pq
// let num=[45,78,94,39];
// arr.forEach((val)=>{
//     console.log(val*val);
// });
// let arr=[1,2,3,4,5];
// let newArr=arr.map((val)=>{
// return val;
// });
// console.log(newArr);

// let arr=[1,2,3,4,5,6];
// let newArr=arr.filter((val)=>{
// return val%2==0;
// });
// console.log(newArr);

// let arr=[1,2,3,4,5];
// const newArr=arr.reduce((res,curr)=>{
//     return res<curr ? res : curr;
// });
// console.log(newArr);

//pq1
// let arr=[45,67,97,89,99];
// let newArr=arr.filter((val)=>{
// return val>90;
// });
// console.log(newArr);

// let n = prompt("enter a number");

// let arr=[];
// for( let i=1; i<=n; i++){
//     arr[i-1]=i;
// }
// console.log(arr);

// let newArr=arr.reduce((res,curr)=>{
//     return res+curr;
// });
// console.log(newArr);

// let newArr=arr.reduce((res,curr)=>{
// return res*curr;
// });
// console.log(newArr);



