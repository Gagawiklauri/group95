// მოხმარებელს შემოაყვანინე ასაკი და შეამოწმე არის თუ არა ეს ასაკი 20სა და 30ს შორის

// let age = Number(prompt("enter your age:"));

// if (age >= 20 && age <= 30) {
//     console.log("your age is between 20 and 30");
// } else {
//     console.log("your age is not in between 20 and 30");
// }


// html ში შექმენი ღილაკი ტექსტით show input, დომის  გამოყენებით საიტზე მომხმარებელს შემოაყვანინე ინფორმაცია და შემდეგ
//  ეგ შემოყვანილი ინფორმაცია გამოიტანე საიტზე ღილაკზე თითი დაჭერის შემდედგ



let text = prompt("enter information:");

const btn = document.querySelector("button")


btn.addEventListener("click", () => {
    let text = prompt("enter information:");
    document.getElementById("result").innerText = text;
});