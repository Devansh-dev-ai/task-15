function MaxNumber(num){
    let number = num[0]
    for (i=0;i< num.length;i++){
        if (number < num[i]){
            number = num[i]
        }
    }
    return number
}

let SumOfNumber = function (){
    let num = [4, 8, 2, 11, 6, 7, 10]
    let sumNum = 0
    for (let i=0;i<num.length;i++){
        sumNum = sumNum + num[i]
    }
    return sumNum
}

let CountOdd= (num) => {
    let count = 0
    for (let i = 0; i< num.length; i++){
        if (num[i] % 2 !=0){
            count +=1
        }
    }
    return count
}


let arrNum = [4, 8, 2, 11, 6, 7, 10]
console.log("Maximum number:",MaxNumber(arrNum))

console.log("Sum of all elements:", SumOfNumber())

console.log("Count of odd numbers:", CountOdd(arrNum))
