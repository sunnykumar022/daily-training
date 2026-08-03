//Immediately Invoked Function Expression(IIFE)
(function chai(){
    console.log(`DB Connected`);
    
})();//semicolon neccesry to end the function              

( () => {
    console.log(`DB Connencted Two`);
    
})();