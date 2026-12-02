//1)

//შექმენი HTML-ში ერთი პარაგრაფი და ერთი ღილაკი.
// ღილაკზე დაჭერისას პარაგრაფის ტექსტი შეიცვალოს.
// ახალი ტექსტი იყოს: "Hello, JavaScript!"

// const btn = document.querySelector("button");
// const par = document.querySelector("p");
// const body = document.querySelector("body")


// btn.addEventListener("click",() =>{
//     par.textContent = "Hello, JavaScript!";
// })



//2)

//  შექმენი პარაგრაფი და ღილაკი.
// ღილაკზე დაჭერისას პარაგრაფი დაიმალოს.
// გამოიყენე style.display.

// const btn = document.querySelector("button");
// const par = document.querySelector("p");

// btn.addEventListener("click", () => {
//     par.style.display = "none";
// })



//3)

// შექმენი პარაგრაფი და ღილაკი.
// პირველ დაჭერაზე პარაგრაფი დაიმალოს.
// მეორე დაჭერაზე ისევ გამოჩნდეს.
// გამოიყენე if/else.

// const btn = document.querySelector("button");
// const par = document.querySelector("p");

// btn.addEventListener("click", () => {
//     if(par.style.display === "none"){
//         par.style.display = "block";
//     } else {
//         par.style.display = "none";
//     }
// })


//4)
// შექმენი ერთი div ელემენტი და ღილაკი.
// ღილაკზე დაჭერისას div-ის ფონი გახდეს ლურჯი.
// მეორე დაჭერაზე გახდეს ყვითელი.

// const btn = document.querySelector("button");
// const div = document.querySelector("#container");

// btn.addEventListener("click", () => {
//     if(div.style.backgroundColor === "lightgray"){
//         div.style.backgroundColor = "blue";
//     } else {
//         div.style.backgroundColor = "yellow";
//     }
// })




//5)
// შექმენი Like ღილაკი და პარაგრაფი, სადაც გამოჩნდება მოწონებების რაოდენობა.
// ყოველ დაჭერაზე Like-ების რაოდენობა გაიზარდოს ერთით.
// რაოდენობა დაიწყოს 0-დან.
// const btn = document.querySelector("button");
// const par = document.querySelector("p");
// let count = 0;

// btn.addEventListener("click", () => {
//     count++;
//     par.textContent = count;
// });



//6)
// შექმენი ვებგვერდი სათაურით, პარაგრაფით და ღილაკით.
// ღილაკზე დაჭერისას გვერდის ფონი გახდეს შავი.
// ტექსტის ფერი გახდეს თეთრი.მეორე დაჭერაზე ყველაფერი დაუბრუნდეს საწყის მდგომარეობას.


// const btn = document.querySelector("button");
// const body = document.querySelector("body");
// const par = document.querySelector("p");

// btn.addEventListener("click", () =>{
//     if(body.style.backgroundColor === "black"){
//         body.style.backgroundColor = "white";
//         par.style.color = "black";
//     } else {
//         body.style.backgroundColor = "black";
//         par.style.color = "white";
//     }
// })



//7) შექმენი სურათი და ღილაკი.
// ღილაკზე დაჭერისას სურათი შეიცვალოს სხვა სურათით.
// გამოიყენე src ატრიბუტი.

// const btn = document.querySelector("button");
// const img = document.getElementById("img");
// const img2 = document.getElementById("img2");

// btn.addEventListener("click", () => {
//     if(img.style.display === "none"){
//         img.style.display = "block";
//         img2.style.display = "none";
//     } else {
//         img.style.display = "none";
//         img2.style.display = "block";
//     }
// })




//8) შექმენი სამი ღილაკი:
// Increase
// Decrease
// Reset
// შექმენი პარაგრაფი, რომელშიც გამოჩნდება რიცხვი.
// Increase ზრდის რიცხვს ერთით.
// Decrease ამცირებს რიცხვს ერთით.
// Reset აბრუნებს რიცხვს 0-ზე.

// const increaseBtn = document.getElementById("increase");
// const decreaseBtn = document.getElementById("decrease");
// const resetBtn = document.getElementById("reset");
// const par = document.querySelector("p");
// count = 0;
// increaseBtn.addEventListener("click", () => {
//     count++;
//     par.textContent = count;

// });

// decreaseBtn.addEventListener("click", () => {
//     count--;
//     par.textContent = count;
// });

// resetBtn.addEventListener("click", () => {
//     count = 0;
//     par.textContent = count;
// });




//შექმენი პარაგრაფი და ორი ღილაკი:
// Increase Font
// Decrease Font
// პირველი ღილაკი ზრდის ტექსტის ზომას 2px-ით, მეორე ამცირებს 2px-ით.

// const lowerBtn = document.getElementById("lower");
// const upperBtn = document.getElementById("upper");
// const par = document.querySelector("p");
// let fontSize = 16; 

// lowerBtn.addEventListener("click", () => {
//     fontSize -= 2;
//     par.style.fontSize = fontSize + "px";
// });

// upperBtn.addEventListener("click", () => {
//     fontSize += 2;
//     par.style.fontSize = fontSize + "px";
// });



