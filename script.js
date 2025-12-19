function strToArr(expresion){
    var char ="";
    var numericStr ="";
    var symbolStr ="";
    var newArr = [];
    var position = 0;
        
    for(let i=0; i<displayData.length; i++){

        char = expresion[i];
        if(char == '0' || char == '1' || char == '2' || char == '3' || char == '4' ||
           char == '5' || char == '6' || char == '7' || char == '8'|| char == '9' ||
            char =='.'){
            if(symbolStr != ''){
                if(newArr[position] = symbolStr)position++; //if array insert value then position increased by one
                symbolStr="";
            }
            numericStr += char;
            
        }
        else if(char =='+' || char =='-' || char =='*' || char =='÷' || char =='%') {
            if(numericStr != ''){
                if(newArr[position] = numericStr)position++; //if array insert value then position increased by one
                numericStr = "";
            } 
            symbolStr += char;
            
        }
            
    }

    if(numericStr !=''){
        newArr.push(numericStr);
    }
    if(symbolStr != ''){
        newArr.push(symbolStr);
    }
            
    return newArr;
}

function calculation(arr){
    var newArr = [];
    
    //highPrecidence
    for(let i=0; i<arr.length; i++){
        if(arr[i] == '*' || arr[i] == '÷' || arr[i] == '%'){
            var previous = Number(newArr.pop());
            var next = Number(arr[i+1]);

            let result;
            if(arr[i] == '*')result = previous*next;
            else if(arr[i] == '÷')result = previous/next;                
            else result = previous%next;
            
            newArr.push(result.toString());
            i++;
        }
        else{
            newArr.push(arr[i]);
        }    
    }

    //low Precidence
    let result=0;
    for(let i=0; i<newArr.length; i++){
        let char = newArr[i];
        if(char == '+'){ 
            result +=Number(newArr[i+1]);
            i++;
        }  
                  
        else if(char == '-') {
            result -=Number(newArr[i+1]);
            i++;   
        }     
        else {
            result +=Number(char);
        }
        
    }
    //result
    return result.toString();
}

//button event(mouse event)
var buttons = document.querySelectorAll('button');
var display = document.querySelector('.calc-display');
var displayData ="";

buttons.forEach(button=>{
    button.addEventListener('click',()=>{
        var value = button.innerText;
        if(value == 'C'){
            displayData = '';
            display.value=displayData;
        }
        else if(value == 'DEL'){
            displayData = displayData.slice(0, -1);
            display.value = displayData;
        }
        else if(value == '='){
            var newArr = strToArr(displayData);
            displayData = calculation(newArr);
            display.value = displayData;

        }else{
            displayData += value;
            display.value = displayData;
        }
    });
});

//keyboard press event
document.addEventListener('keydown',(event)=>{
    console.log(event);
    let value = event.key;
    if(!isNaN(value)){
        displayData += value;
        
    }
    else if(value =='+' ||value =='-' ||value =='*' ||value =='/' ||value =='%' ){
        displayData += value =="/"?"÷":value;
        

        // if(value == '/'){
        //     value = '÷';
        // }
        // displayData += value;
        // display.value = displayData;
    }
    else if(value == 'Backspace'){
        displayData = displayData.slice(0, -1);
      
    }
    else if(value == 'Enter'){
        var newArr = strToArr(displayData);
        displayData = calculation(newArr);
       

    }else if(value == "Escape"){
        displayData ="";
       
        
    }
    else if (key === ".") {
        displayData += ".";
    }
    display.value = displayData;
});

