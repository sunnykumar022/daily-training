let c=0;
let ci=0;
let cd=0;
const count=document.getElementById("count");
const incount=document.getElementById("incCount");
const deccount=document.getElementById("decCount");
function inc(){
    c++;
    ci=(ci>=10)? 0 : ci+1;
    update();
}
function dec(){
    c=c>0?c-1: 0;
    cd=(cd>=10) ? 0 : cd+1;
    update();
}

function update(){
    count.textContent=c;
    incount.textContent=ci;
    deccount.textContent=cd;
}