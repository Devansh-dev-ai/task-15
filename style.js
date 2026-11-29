function CompoundInterest(){
    let A; let P= 10000; let r= 0.05; let n=4;let t=2;
//    Formula
    A = P*(1+ (r/n))**(n*t)
    return A;
}

let result = CompoundInterest()
console.log("Compound Interest is :", result);