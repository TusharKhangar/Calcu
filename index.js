const display = document.querySelector(".Text_Area");
const button_click = document.querySelectorAll(".buttons button")

const txt = document.createElement('p');
// txt.innerHTML = "1+2"; 
txt.style.color = "white"
txt.textContent = "0";
display.appendChild(txt)


// three variables for the values
let num1 = "";
let num2 = ""; 
let operator = "";

// const buttons = document.querySelectorAll('button');

let result = 0;
let firstdecimal = false;
let lastdecimal = false;
function updateDisplay(content) {
    display.textContent = content;
}
button_click.forEach(btn  => {
    btn.addEventListener('click', () => {
        let value = btn.textContent;
        // console.log(num1 + "=num1" +   " num2= " + num2  +" expression " + expression)
        if(Number.isInteger(Number(value)) || value === "."){
            if(num1 === "" || operator === ""){
                num1 += value;
                updateDisplay(num1);
            }else {
                num2 += value;
                updateDisplay(num2);
            }
        }
        else if(["+","-","/","*"].includes(value)){
            if(num1 === ""){
                alert("Invalid value");
                return;
            }
            if(num2 !== ""){
                result = operate(operator,num1,num2);
                num1 = result+"";
                num2 = "";
                updateDisplay(num1);
            }
            operator = value;
        }
        else if(value === "="){
            result = operate(operator,num1,num2);
            updateDisplay(result);
        }
        else if(value === "AC"){
            reset();
        }
         console.log(num1 + "=num1" +   " num2= " + num2  +" operator " + operator)
    })
})

function reset (){
    num1 = "";
    num2 = "";
    result = 0;
    operator = "";
}

const operate = (operator, num1, num2) => {
    if(operator === "+"){
        console.log(result + " result ")
       result = add(num1,num2);
    }else if(operator === "-"){
        result =subtract(num1,num2);
    }else if(operator === "/"){
        result =divide(num1,num2);
    }else if(operator === "*"){
        result =multiply(num1,num2);
    }
    console.log(result + " result ");
    return result;
}
const add = (a,b) => {
    return (Number(a)+Number(b));
}
const subtract = (a,b) => {
    return (Number(a)-Number(b));
}
const multiply = (a,b) => {
    return (Number(a)*Number(b));
}
const divide = (a,b) => {
    return (Number(a)/Number(b));
}






