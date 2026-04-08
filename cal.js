let one=document.getElementById("one");
let two=document.getElementById("two");
let three=document.getElementById("three");
let four=document.getElementById("four");
let five=document.getElementById("five");
let six=document.getElementById("six");
let seven=document.getElementById("seven");
let eight=document.getElementById("eight");
let nine=document.getElementById("nine");
let c=document.getElementById("c");
let ac=document.getElementById("ac");
let mod=document.getElementById("mod");
let div=document.getElementById("div");
let mul=document.getElementById("mul");
let sub=document.getElementById("sub");
let add=document.getElementById("add");
let zero=document.getElementById("zero");
let dozero=document.getElementById("dozero");
let dol=document.getElementById("dol");
let equal=document.getElementById("equal");
let input=document.getElementsByTagName("input")[0];

// console.log(input)
one.addEventListener("click",()=>{
    input.value+=1;
})
two.addEventListener("click",()=>{
    input.value+=2;
})
three.addEventListener("click",()=>{
    input.value+=3;
})
four.addEventListener("click",()=>{
    input.value+=4;
})
five.addEventListener("click",()=>{
    input.value+=5;
})
six.addEventListener("click",()=>{
    input.value+=6;
})
seven.addEventListener("click",()=>{
    input.value+=7;
})
eight.addEventListener("click",()=>{
    input.value+=8;
})
nine.addEventListener("click",()=>{
    input.value+=9;
})
zero.addEventListener("click",()=>{
    input.value+=0;
})
dozero.addEventListener("click",()=>{
    input.value+="00";
})
dol.addEventListener("click",()=>{
    input.value+=".";
})
c.addEventListener("click",()=>{
    input.value=input.value.slice(0,-1);
})
ac.addEventListener("click",()=>{
    input.value="";
})
add.addEventListener("click",()=>{
    input.value+="+";
})
sub.addEventListener("click",()=>{
    input.value+="-";
})
mul.addEventListener("click",()=>{
    input.value+="*";
})
div.addEventListener("click",()=>{
    input.value+="/";
})
equal.addEventListener("click",()=>{
    input.value=eval(input.value)
})