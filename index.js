var value=document.querySelector(".cart-value");
var initial_value=0;
var cart=document.querySelector("h6");

function increment(){
initial_value +=1;
value.innerHTML=initial_value;
}
function decrement(){
    initial_value -=1;
    value.innerHTML=initial_value;
    }
    function show() {
        cart.innerHTML="Added";
    }