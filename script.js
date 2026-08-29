let date = document.getElementById('Date');


function appendValue(value) {
    date.value += value;
}


// Clear karne ke liye

function clearDate(){
    date.value = "";

}

// Last character delet karne ke liye

function deletValue(){
    date.value = date.value.slice(0, -1)
}

// Square Root ke liye
function calculateSroot(){

    if(date.value === ""){
        alert("Please enter a number");
        return;
    }

    let num = Number(date.value);

    if(num <0){
        alert("Square root of negative number is not possible");
        return;
    }

    date.value = Math.sqrt(num);
}


// Equal Ke liye


    function calculate(){

    if(date.value === ""){
        alert("Please enter a value")
        return;
    }

    try{
        date.value =  eval(date.value);
    }
    
    catch (error){
        alert("Invalid Expression");
    }
}