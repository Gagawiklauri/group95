

// let i = 2;
// while (i <= 20) {
//   console.log(i);
//   i += 2;
// }


// let sum = 0;
// let i = 1;

// do {
//     if (i % 2 == 1) {
//         sum += i;
//     }
//     i++;
// } while (i <= 100);

// console.log(sum);



// let numbers = [4, 15, 7, 22, 9, 30, 2];
// let i = 0;

// while (i < numbers.length) {
//   if (numbers[i] > 10) {
//     console.log(numbers[i]);
//   }
//   i++;
// }


// let numbers1 = [4, 15, 7, 22, 9, 30, 2];

// for (let i = 0; i < numbers1.length; i++) {
//   if (numbers1[i] > 10) {
//     console.log(numbers1[i]);
//   }
// }





// let numbers = [10, 20, 30, 40, 50];
// let sum = 0;
// let i = 0;

// while (i < numbers.length) {
//   sum += numbers[i];
//   i++;
// }

// let average = sum / numbers.length;
// console.log("average:", average); 


// let numbers1 = [10, 20, 30, 40, 50];
// let sum1 = 0;
// let i1 = 0;

// do {
//   sum1 += numbers[i1];
//   i1++;
// } while (i1 < numbers1.length);

// let average1 = sum1 / numbers1.length;
// console.log("საშუალო არითმეტიკული:", average1); 




// let numbers = [12, 45, 7, 89, 23, 56];

// let max = numbers[0];
// let i = 1;

// while (i < numbers.length) {
//   if (numbers[i] > max) {
//     max = numbers[i];
//   }
//   i++;
// }

// console.log(max); 


let numbers = [5, 2, 5, 8, 1, 5, 9, 5];

let count = 0;
let i = 0;

while (i < numbers.length) {
  if (numbers[i] === 5) {
    count++;
  }
  i++;
}

console.log(count); 