const box=document.getElementById("anim
document.addEventListener("mousemove",(e)=>{
    box.style.left=`${e.clientX - box.offsetWidth/ 2}px`;
    box.style.top='${e.clientY - box.offsetHeight / 2}px';

});