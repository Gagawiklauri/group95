const st = document.getElementById("st");
const sts = document.getElementById("sts"); 
const sc = document.getElementById("sc");
const scs = document.getElementById("scs");
const sp = document.getElementById("sp");
const sps = document.getElementById("sps");
const su = document.getElementById("su");
const sus = document.getElementById("sus");
const ss = document.getElementById("ss");
const sss = document.getElementById("sss");
const team = document.getElementById("team");
const GB = document.getElementById("GB");
const password = document.getElementById("password");
const subscription = document.getElementById("subscription");
const support = document.getElementById("support");
let count = 0;

team.addEventListener("click", () => {
    count++;
    console.log(count);
    if(count % 2 === 1){
        sts.style.display = "block";
    } else {
        sts.style.display = "none";
    }
    
})

GB.addEventListener("click", () => {
    count++;
    console.log(count);
    if(count % 2 === 1){
        scs.style.display = "block";
    } else {
        scs.style.display = "none";
    }
    
})




password.addEventListener("click", () => {
    count++;
    console.log(count);
    if(count % 2 === 1){
        sps.style.display = "block";
    } else {
        sps.style.display = "none";
    }
    
})



subscription.addEventListener("click", () => {
    count++;
    console.log(count);
    if(count % 2 === 1){
        sus.style.display = "block";
    } else {
        sus.style.display = "none";
    }
    
})



support.addEventListener("click", () => {
    count++;
    console.log(count);
    if(count % 2 === 1){
        sss.style.display = "block";
    } else {
        sss.style.display = "none";
    }
    
})
