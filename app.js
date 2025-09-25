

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
  
       if('a') {
        return 'True'
       }else {
       

        return 'False'

       }
  }
  console.log('Exercise 3 Result:', isCharAVowel("a"));


  const generateEmail = (firstname, domain) => {
     
    return `${firstname}.${domain}` 

  }
  console.log('Exercise 4 Result:', generateEmail("johnsmith", "example.com"));

const greetUser = (name, timeOfDay) => {
   return `Good ${timeOfDay}, ${name}` 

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
    return 10


  }
  console.log('Exercise 7 Result:', calculateTip(50, 20));

  const convertTemperature = ()



  console.log('Exercise 8 Result:', convertTemperature(32, "C")); 

  const basicCalculator = () => {


  }
  console.log('Exercise 9 Result:', basicCalculator(10, 5, "subtract"));

  function createUsername(firstName, lastName){
     return {
      firstName.substring(0, 3) +
      lastName.substring(0, 3) +
      (firstName.lenght + lastName.lenght)    
    
    }

  }
  console.log("Exercise 11 Result:", createUsername("Samantha", "Green"));