function SumOfFirstNumber(num){
    let number = num;
    let sum = 0
    for (let i =1;i<=number;i++){
        sum +=i
    }
    return sum
}

function TableOfNumber(num){
    let tableNumber = num
    for (let i = 1; i<=10;i++){
        console.log(tableNumber+ " X "+ i + " = ", tableNumber*i)
    }
}

function IsPrime(primeNumber){
    let i = 2
    for (i;i<primeNumber;i++){
        if (primeNumber % i === 0){
            return "No"
        }
    }
    return "Yes"
}

function Factorize(num){
    console.log("factors:")
    for (let i = 1; i <= num; i++){
        if (num % i == 0){
            console.log(i)
        }
    }
}

function SumOfDigits(num) {
    let sum = 0;
    while (num > 0) {
        let digit = num % 10;
        sum = sum + digit;
        num = Math.floor(num / 10);
    }

    return sum;
}

function CheckArmstrong(num) {
    let originalNum = num;
    let sum = 0;
    let digits = num.toString().length;
    while (num > 0) {
        let digit = num % 10;
        sum = sum + digit ** digits;
        num = Math.floor(num / 10);
    }
    if (sum === originalNum) {
        return "Armstrong Number";
    } else {
        return "Not an Armstrong Number";
    }
}


let num = 5
console.log("The sum of first of ",num," is",SumOfFirstNumber(num))

let tableNumber = 5
console.log("Table of :", tableNumber)
TableOfNumber(num)

let isPrime = 34
console.log("Is it a prime number?", IsPrime(isPrime))
console.log("Is it an Armstrong number?",IsPrime(isPrime))

Factorize(153)
console.log("Sum of digits:", SumOfDigits(139));
