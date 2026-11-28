// var userName = prompt("enter your name")
// var age = prompt("enter your age")
// console.log(`Hello ${userName} ! You are ${age} years old and you were born around ${2026-age}`);

// -----------------------------------------------------------------------------------------------

// var num = Number(prompt("how much money do you want to exchange ??"))
// console.log(`${num} EGP = $${num/47.22} USD, €${num/54.35} EUR, £${num/61.95} GBP`);

// ------------------------------------------------------------------------------------------------

// var num = Number(prompt("enter your number"))
// if(num % 2 == 0){
//     console.log(`${num} is an even number`);

// }else{
//     console.log(`${num} is an odd number`);

// }

// ------------------------------------------------------------------------------------------------

// var hour = Number(prompt("enter your time"))
// if(hour <= 11){
//     console.log("Good morning!");

// }else if(hour <= 17){
//     console.log(" Good afternoon!");

// }else if(hour <= 23){
//     console.log("Good evening!");

// }else{
//     console.log("enter number in range 0-23")
// }

// ------------------------------------------------------------------------------------------------

// var score1 = Number(prompt("enter your firs score"))
// var score2 = Number(prompt("enter your secound score"))
// var score3 = Number(prompt("enter your third score"))
// var average = (score1+score2+score3)/3
// if(average > 50){
//     console.log(`average : ${average} , status : pass`);

// }else{
//     console.log(`average : ${average} , status : fail`);

// }

// ------------------------------------------------------------------------------------------------

// var num1 = Number(prompt("enter your first num"))
// var num2 = Number(prompt("enter your secound num"))
// var operator = prompt("enter operator (+,-,/,*)")
// var result

// switch (operator) {
//     case "+":
//         result=num1+num2

//         break;

//     case "-":
//         result=num1-num2

//         break;
//     case "/":
//         result=num1/num2

//         break;
//     case "*":
//         result=num1*num2

//         break;

// }
// console.log(`${num1} ${operator} ${num2} = ${result}`);

// ------------------------------------------------------------------------------------------------

// var num = Number(prompt("enter your number"))
// for(i=1 ; i <= 10 ;i++){
//     var result = i*num
//     console.log(result);

// }

// ------------------------------------------------------------------------------------------------

// var num=0
// for(i=1 ; i <= 5 ;i++){
//     num=num+2
//     console.log(num);

// }

// ------------------------------------------------------------------------------------------------

// var num =Number(1)
// for(i=1 ; i <= 5 ;i++){

//     num=Number(num)*i

// }
// console.log(num)

// ------------------------------------------------------------------------------------------------

// var num = 1
// while(num * num <= 50){
//     num++
// }
// console.log(num)

// ------------------------------------------------------------------------------------------------

// var num1=Number(prompt("enter your first num"))
// var num2=Number(prompt("enter your secound num"))
// num1=num1+num2
// num2=num1-num2
// num1=num1-num2
// console.log(`After Swapping: num1=${num1}, num2=${num2}`);

// ------------------------------------------------------------------------------------------------

// var age=prompt("enter your age")
// var hasTicket=prompt("enter your hasTicket (yes or no)")
// if(age >= 18 || hasTicket=== "yes"){
//     console.log("Access granted: true");

// }else{
//     console.log("Access granted: false");

// }

// ------------------------------------------------------------------------------------------------

// var a=Number(prompt("enter your first num"))
// var b=Number(prompt("enter your secound num"))
// var c=Number(prompt("enter your third num"))
// if(a>b & a>c){
//     console.log(`Largest number is: ${a}`);

// }else if(b>a & b>c){
//     console.log(`Largest number is: ${b}`);

// }else if(c>b & c>a){
//     console.log(`Largest number is: ${c}`);

// }

// ------------------------------------------------------------------------------------------------

// var hour = Number(prompt("enter hours worked"))
// var rate = Number(prompt("enter rate"))
// if(hour>40){
//     Regular=40*rate
//     var overTime=(hour-40)*(rate*1.5)
//     var total=overTime+Regular
// }else{
//     Regular=hour*rate
//     var overTime=0
//     total=Regular
// }
// console.log(`regular : ${Regular} , overtime : ${overTime} , total : ${total}`);

// ------------------------------------------------------------------------------------------------

// var wight=Number(prompt("wight"))
// var height=Number(prompt("height"))
// var bmi=wight/(height*height)
// var category
// if(bmi<18.5){
//     category="underweight"
// }else if(bmi<= 24.9){
//     category="normal"
// }else if(bmi<= 29.9){
//     category="overweight"
// }else{
//     category="obese"
// }
// console.log(category);

// ------------------------------------------------------------------------------------------------

// var amount=Number(prompt("amount"))
// var tax
// var descount
// var total
// if(amount>100){
//     tax=amount*0.1
//     descount=amount*0.05
//     total=tax+amount-descount
// }else{
//     tax=amount*0.1
//     descount=0
//     total=tax+amount
// }
// console.log(`Subtotal: $${amount}, Tax: $${tax}, Discount: $${descount}, Final: $${total}`);

// ------------------------------------------------------------------------------------------------

// var operation=prompt("(1:Balance, 2:Withdraw, 3:Deposit)")
// var currentBalance=Number(prompt("currentBalance"))
// switch (operation) {
//     case "1":
//         console.log(`your balanse is : $${currentBalance}`);
//         break;
//     case "2":
//         var amount=Number(prompt("amount"))
//         Newbalance=currentBalance-amount
//         console.log(`Withdrew : $${amount} , New balance= $${Newbalance}`);
//         break;
//     case "3":
//         var amount=Number(prompt("amount"))
//         Newbalance=currentBalance+amount
//         console.log(`Deposited : $${amount} , New balance= $${Newbalance}`);
//         break;
// }

// ------------------------------------------------------------------------------------------------
// for(i=1 ; i<=100 ; i++){
//     if(i%3===0){
//         console.log("fizz");
//     }else if(i%5===0){
//         console.log("Buzz");

//     }else{
//         console.log(i);

//     }
// }

// ------------------------------------------------------------------------------------------------
// var rows=Number(prompt("enter number of rows"))
// var star=""
// for(i=1 ; i<=rows ; i++){
//     star+="*"
//     console.log(star);

// }

// ------------------------------------------------------------------------------------------------

// var num=prompt("enter your number")
// var sum=0
// for(i=0 ; i< num.length ; i++){
//     sum +=Number(num[i])
// }
// console.log(`sum of digits : ${sum}`);

// ------------------------------------------------------------------------------------------------
