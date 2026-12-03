// TODO: Create a function called sum. The function will take in a parameter and calculate all the numbers from 0 -> the parameter. You must check if the parameterisan integer first before any calculation is made. If the parameter is not a number, return a message stating, “The value passed is not a number”. You are NOT allowedtouse methods(!Number.isInteger(n)) or regular expressions(.match(/cat/g)). Make sure to test your code effectively. 

function sum(num){
  if (typeof num !=="number"){
    return "The value passed is not a number!"
  }else if (n % 1 !==0)
    return "The value passed is not a number!"

  }  {

      let total = 0;
      for (let i = 0; i <=n; i++){
        total += i; 
      }
      return total;
    }
      console.log(sum(5)); 
      console.log(sum(5.5)); 
      console.log(sum("Hello")); 
      console.log(sum(true));   


// TODO: Create a function called ‘factorial’ that takes in a number as a parameter. The function will print the factorial of the entered number, e.g. factorial(4) ->4*3*2*1 //output 24

function factorial(n){
  if (typeof n !== "number" || n < 0){
    return "Plese eneter a number!";
  }else if (n % 1 !== 0){
    return "Please enter a whole!"
  }else {
    let results = 1;
    for(let i =1; i <= n; i++){
      results *= 1
    }
    return results;
  }

}

console.log(factorial(5));
console.log(factorial(-5));
console.log(factorial("Cars"));
console.log(factorial(5.5));

// TODO: Create a function called funkyMath . If this function is calledwith2arguments the function will subtract the first from the second. If the functionis calledwith 3 arguments it will add all 3 numbers together. If the function is calledwith4arguments it will add together argument 1 and 2 , 3 and 4 separately. Thendividethem accordingly, eg funkyMath(8,2,3,5) -> 8+2 divided by 3+5 -> 10/8 //output 1,25

function funkyMath(){
  if (arguments.length ==2){
    return arguments[1] - argumments[2]
  }else if (arguments.length === 3){
    return arguments[0] + arguments[1] + arguments[2];
  }else if (arguments.length === 4){
    return (arguments[0] + arguments[1] / arguments[2] + arguments[3]);
  }else {
    let total = 0;
    for(let i = 0; i < arguments.length; i++){
      total += arguments[i];
    }
    return total;
  }
}

console.log(funkyMath(1, 5));
console.log(funkyMath(1, 5, 7));
console.log(funkyMath(8, 2, 3, 5));

// TODO: Create a loop that will remove all the odd numbers fromthe array andaddthem to a new array. Use the current array [1, 2 , 33, 45, 6,44]. Bonus: Make sure to arrange them from smallest to biggest.()

const numbers = [1, 2, 33, 45, 6, 44];
const oddNumbers = [];

for (let i = numbers.length - 1; i >= 0; i--){
  if (numbers[i] % 2 !==0){
    oddNumbers.push(numbers.splice(i, 1)[0]);
  }
}

oddNumbers.sort((a,b) => a - b);
console.log(numbers);
console.log(oddNumbers);

// TODO: Create an object called ‘me’ with properties of first name, last name, age, favourite colour, dream car

const me ={
  firstName: "First",
  lastName: "Last",
  age: 20,
  favouriteColor: "Purple",
  dreamCar: "Dream car"
};

console.log(me)

// TODO: Create and add a new property and value of ‘favourite food’ to the object.
me["favourite food"] = "Prawn Pasta";

// TODO: . Now delete the age property from the object.

