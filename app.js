

const maxOfTwoNumbers = (x, y) => {
    if (x >= y) {
      return x;
    } else {
      return y;
    }
  }
  
  console.log('Exercise 1 Result:', maxOfTwoNumbers(3, 9));
  

  const isAdult = (number) => {

    if(number < 18) {
        return 'Minor'
    
    } else {

        return 'Adult'
    }
  }
  console.log('Exercise 2 Result:', isAdult(21));


  const isCharAVowel = (char) => {
  
       const vowels = ['a', 'e', 'i', 'o', 'u'];
     return vowels.includes(char.toLowerCase());

       
  }
  console.log('Exercise 3 Result:', isCharAVowel("a"));


  const generateEmail = (firstname, domain) => {
     
    return `${firstname}.${domain}`;

  }
  console.log('Exercise 4 Result:', generateEmail("johnsmith", "example.com"));

const greetUser = (name, timeOfDay) => {
   return `Good ${timeOfDay}, ${name}`;

}
  console.log('Exercise 5 Result:', greetUser("Sam", "morning"));


  const maxOfThree = function (num1, num2, num3) {
    if (num1 > num2 && num1 > num3) {

        return num1;
    }else if (num2 > num1 && num2 > num3){ 
         return num2
    }else  {
      return num3 
    }
  }
  console.log('Exercise 6 Result:', maxOfThree(5, 10, 8));

  const calculateTip = (billAmount, tipPercentage) => {
    return (billAmount * tipPercentage) / 100;


  }
  console.log('Exercise 7 Result:', calculateTip(50, 20));

  const convertTemperature = (temperature, scale) => {

  if (scale === 'C') {
    
    return (temperature * 9/5) + 32;
  } else if (scale === 'F') {
    
    return (temperature - 32) * 5/9;
  } else {
    return 'Invalid scale';
  }

  }



  console.log('Exercise 8 Result:', convertTemperature(32, "C")); 



  const basicCalculator = (num1, num2, operation) => {
  if (operation === 'add') {
    return num1 + num2;
  } else if (operation === 'subtract') {
    return num1 - num2;
  } else if (operation === 'multiply') {
    return num1 * num2;
  } else if (operation === 'divide') {
    if (num2 === 0) {
      return 'Error: Cannot divide by zero';
    }
    return num1 / num2;
  } else {
    return 'Invalid operation';
  }
}

console.log('Exercise 9 Result:', basicCalculator(10, 5, "subtract"));


const calculateGrade = (score) => {
  if (score >= 90) {
    return 'A';
  } else if (score >= 80) {
    return 'B';
  } else if (score >= 70) {
    return 'C';
  } else if (score >= 60) {
    return 'D';
  } else {
    return 'F';
  }
}

console.log('Exercise 10 Result:', calculateGrade(85));
