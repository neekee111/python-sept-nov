// // WAP TO COUNT THE NO OF DIGITS IN A Number=== using while loop
// let num = 45678
// let count = 0
// while(num!=0)
// {
//     num = Math.floor(num/10)
//     count++

// }
// console.log(count);

// WAP to find the first and the last digit of a number==== using while loop


// let num=1896
// let ld = num%10
// let fd;

// while(num!=0){
 
//     fd =num%10
//     num= Math.floor(num/10)

// }

// console.log("first digit is "+ fd);
// console.log("last digit is "+ ld);


// WAP to find the first and the last digit of a number and count the no. of digits in a number==== using while loop


let num=12893
let ld = num%10
let fd;
let count = 0
while(num!=0){
    count++
    fd =num%10
    num= Math.floor(num/10)

}

console.log("first digit is "+ fd);
console.log("last digit is "+ ld);
console.log("total number of digits are "+ count);

+ 


                                               