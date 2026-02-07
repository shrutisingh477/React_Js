const Base_URL="";

const dropdown = document.querySelectorAll(".dropdown select");
const button=document.querySelector("form button");
const fromcurr=document.querySelector(".from select");
const tocurr=document.querySelector(".to select");
const msg=document.querySelector("message");

for(let select of dropdown){
    for (currcode in countrylist){
        let newoption = document.createElement("option");
        newoption.innerText = currcode;
        newoption.value = currcode;
       if(select.name==="from"&& currcode==="USD"){
        newoption.selected="selected";
       }
        else if(select.name==="to"&& currcode==="INR"){
        newoption.selected="selected";
        }
        select.append(newoption);
    }

select.addEventListener("change",(evt)=>{
    updateflag(evt.target);
})
}
const updateflag=(element)=>{
    let currcode=element.value;
    let countrycode=countrylist[currcode];
    let newsrc=`https://flagsapi.com/${countrycode}/flat/64.png`;
    let img=element.parentElement.querySelector("img");
    img.src=newsrc;
}
button.addEventListener("click",async(evt)=>{
evt.preventDefault();
let amount=document.querySelector(".amount input");
let amtval=amount.value;
if( amtval===""|| amtval<1){
amtval=1;
amount.value="1";
}
const URL=`${Base_URL}/${fromcurr.value.toLowerCase()}/${tocurr.value.toLowerCase()}.json`;
let response= await fetch(URL);
console.log(response);
let data = await response.json();
let rate = data[tocurr.value.toLowercase()];
console.log(rate);
let finalamount = amtval * rate;
message.innerText=`${amtval} ${fromcurr.value}=${finalamount} ${tocurr.value}`;
})