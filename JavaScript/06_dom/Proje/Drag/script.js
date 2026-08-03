let draggableItems=document.querySelectorAll(".draggables");
let containers=document.querySelectorAll(".containers");
// containers.forEach((container)=>{
    
// })
containers.forEach((container)=>{
    container.addEventListener('dragover',(e)=>{
        e.preventDefault();

        let draggableItem=document.querySelector('.dragging');
        container.appendChild(draggableItem);
        
    });
});

draggableItems.forEach((item)=>{
    item.addEventListener('dragstart',(e)=>{
        item.classList.add('dragging');
        console.log('dragstarts');
    });
    item.addEventListener('dragend',(e)=>{
        item.classList.remove('dragging');
        console.log('dragend');
        
    });
});