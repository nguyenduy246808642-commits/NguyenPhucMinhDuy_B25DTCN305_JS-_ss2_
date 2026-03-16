let number = document.getElementById("counter");
let plus = document.getElementById("plusBtn");
let minus = document.getElementById("minusBtn");
let reset = document.getElementById("resetBtn");
let value = localStorage.getItem("counterValue");

if(value == null){
    value = 0;
}else{
    value = Number(value);
}
number.textContent = value;

plus.addEventListener("click", function(){

    value++;
    number.textContent = value;
    localStorage.setItem("counterValue", value);

});
minus.addEventListener("click", function(){

    value--;
    number.textContent = value;
    localStorage.setItem("counterValue", value);

});
reset.addEventListener("click", function(){

    value = 0;
    number.textContent = value;
    localStorage.setItem("counterValue", value);

});