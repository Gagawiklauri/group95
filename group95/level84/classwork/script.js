// const firstNameInput = document.getElementById('name');
// const lastNameInput = document.getElementById('surname');

// const firstNameOutput = document.getElementById('firstOutput');
// const lastNameOutput = document.getElementById('surOutput');

// firstNameInput.addEventListener('input', () => {
//   firstNameOutput.textContent = firstNameInput.value;
// });

// lastNameInput.addEventListener('input', () => {
//   lastNameOutput.textContent = lastNameInput.value;
// });




const citySelect = document.getElementById("citySelect")
const resultText = document.getElementById("resultText")

citySelect.addEventListener("change", (event) => {
    resultText.textContent = `შენ აირჩიე ${event.target.value}`
})