# Check if a Number is Even or Odd

## 📌 Project Description
This project is a simple JavaScript program that checks whether a given number is even or odd. It uses a function and the modulus (`%`) operator to determine whether a number is completely divisible by 2.

The program demonstrates basic JavaScript concepts such as functions, conditional statements (`if-else`), return values, and console output.

## 🚀 Features
- Checks whether a number is even or odd.
- Uses a reusable JavaScript function.
- Implements the modulus (`%`) operator.
- Uses strict equality (`===`) for comparison.
- Displays results in the browser console.

## 🛠️ Technologies Used
- HTML5
- JavaScript

## 📂 Project Structure

```text
Even-Odd-Checker/
│
├── index.html
├── style.js
└── README.md
```

## 💻 How It Works

The program defines a function named `CalculateOddOrEven(num)`.

- If the remainder after dividing a number by 2 is `0`, the function returns `"Even"`.
- Otherwise, it returns `"Odd"`.

### JavaScript Code

```javascript
function CalculateOddOrEven(num) {
    if (num % 2 === 0) {
        return "Even";
    } else {
        return "Odd";
    }
}

console.log("2 is ", CalculateOddOrEven(2));
console.log("3 is ", CalculateOddOrEven(3));
console.log("4 is ", CalculateOddOrEven(4));
console.log("5 is ", CalculateOddOrEven(5));
```

## 📤 Expected Output

```text
2 is Even
3 is Odd
4 is Even
5 is Odd
```

## ▶️ How to Run the Project

1. Download or clone this repository.
2. Open the project folder in VS Code.
3. Open `index.html` in your browser.
4. Open Developer Tools by pressing `F12`.
5. Navigate to the Console tab to view the output.

## 🎯 Learning Outcomes
Through this project, I learned:
- How to define and call JavaScript functions.
- How to use conditional statements.
- How the modulus operator works.
- How to return values from functions.
- How to display output using `console.log()`.

---

**Project:** Check if a Number is Even or Odd  
**Language:** JavaScript
