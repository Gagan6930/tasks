let f_name=document.getElementsByClassName("input")[0]
let l_name=document.getElementsByClassName("input")[1]
let Email=document.getElementsByClassName("input")[2]
let number=document.getElementsByClassName("input")[3]
let submit=document.getElementsByClassName("input")[4]
// let img=document.getElementsByTagName("img")[0]
// console.log(img)
console.log(f_name)
console.log(submit)
let cards=document.getElementsByClassName("cards")[0]
console.log(cards)

submit.addEventListener("click",()=>{
     let com=confirm("Do you want to submit:")
    if(com=true){
    if(f_name.value.length<1 || l_name.value.length<1 || Email.value.length<1 || isNaN(number.value) || number.value.length<10){
        alert("Enter the proper input")
    }
 else{
            
            cards.innerHTML+=`
            <div class="card">
            <h1>Name:<span class="n">${f_name.value.concat(l_name.value)}</span></h1>
            <h1>Email:<span class="e">${Email.value}</span></h1>
            <h1>Contact:<span class="e1">${number.value}</span></h1>
            </div>
            `
        }
    }
    else{
        alert("its ok")
    }

    f_name.value=""
    l_name.value=""
    Email.value=""
    number.value=""


})