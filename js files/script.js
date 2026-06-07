let display = document.getElementById("display");

function addValue(value){

    if(display.innerText == "0"){
        display.innerText = value;
    }
    else{
        display.innerText = display.innerText + value;
    }

}

function clearDisplay(){
    display.innerText = "0";
}

function deleteLast(){

    let text = display.innerText;

    if(text.length == 1){
        display.innerText = "0";
    }
    else{
        display.innerText = text.slice(0, -1);
    }

}

function calculate(){

    try{
        display.innerText = eval(display.innerText);
    }
    catch{
        display.innerText = "Error";
    }

}