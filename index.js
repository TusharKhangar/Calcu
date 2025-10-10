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
let expression =  "";

let result = 0;

let prev = ""
button_click.forEach(btn  => {
    btn.addEventListener('click', () => {
        let value = btn.textContent;
        // console.log(num1 + "=num1" +   " num2= " + num2  +" expression " + expression)
        if(Number.isInteger(Number(value)) && expression === ""){
               num1  += value + "";
               display.textContent = num1;
               
        }
        else if(value === "AC"){
            num1 =""
            num2 = ""
            result = 0;
            operator=""
            display.textContent = "0"
        }else if( value === "="){
            operate(expression,num1,num2)
            display.textContent = result;
            num1 = result;
            num2 = ""
            result =0;
            expression="";
        }else if(!expression == ""){
            num2 += value + "";
            display.textContent = num2 ;
        }
        
        else{ 
            expression = value;
            display.textContent = expression;
            if(num1 == "" 
            ){
            alert("invalid initial input");
            expression = ""
            display.textContent = 0;
            return;
            } 
            operate(expression,num1,num2);
        }

         console.log(num1 + "=num1" +   " num2= " + num2  +" expression " + expression)
    })
})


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






