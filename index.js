const calculatorContainer = document.getElementById("calculator-container");
const displayArea = document.getElementById("display-area");


calculatorContainer.addEventListener("click",e=>{
if(e.target.nodeName = "BUTTON"){
    switch(e.target.textContent){
        case"C":;
        clear();
        break;
         case"CE":;
        clearEntry();
        break;
          case"=":;
        evaluate();
        default:
            addToDisplayArea(e.target.textContent);
    }
    }
}

)
function clear(){
    displayArea.textContent="";
}
function clearEntry(){
if(currentInput.length>1){
    currentInput = currentInput.Slice(0,-1);
}
else{
    currentInput="0";
}
updateDisplay();
}
function addToDisplayArea(value){
    displayArea.textContent = displayArea.textContent + value;
}
function evaluate(){
    try{
    let calculation = math.evaluate(displayArea.textContent);
    displayArea.textContent = calculation;}
    catch(error){
        displayArea.textContent ="invalid operation";
        console,error(error);
    }
}