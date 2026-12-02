
const nameInput = document.getElementById('nameInput');
const nameOutput = document.getElementById('nameOutput');
nameInput.addEventListener('change', () => {
  nameOutput.textContent = nameInput.value;
});


const ageInput = document.getElementById('age');
const numOutput = document.getElementById('numOutput');
ageInput.addEventListener('change', () => {
  ageOutput.textContent = `your age is: ${ageInput.value}`;
});


const sizeRange = document.getElementById('sizeRange');
const sizeText = document.getElementById('sizeText');
sizeRange.addEventListener('change', () => {
  sizeText.style.fontSize = sizeRange.value + 'px';
});





const passwordInput = document.getElementById('passwordInput');
const showPasswordCheckbox = document.getElementById('showPasswordCheckbox');
showPasswordCheckbox.addEventListener('change', () => {
  passwordInput.type = showPasswordCheckbox.checked ? 'text' : 'password';
});


const colorSelect = document.getElementById('colorSelect');
const colorText = document.getElementById('colorText');
colorSelect.addEventListener('change', () => {
  colorText.style.color = colorSelect.value;
});


const hideCheckbox = document.getElementById('hideCheckbox');
const toggleParagraph = document.getElementById('toggleParagraph');
hideCheckbox.addEventListener('change', () => {
  toggleParagraph.style.display = hideCheckbox.checked ? 'none' : 'block';
});

const gradeSelect = document.getElementById('gradeSelect');
const gradeOutput = document.getElementById('gradeOutput');
gradeSelect.addEventListener('change', () => {
  gradeOutput.textContent = gradeSelect.value 
    ? `შენი შეფასებაა: ${gradeSelect.value}.` 
    : '';
});


const num1 = document.getElementById('num1');
const num2 = document.getElementById('num2');
const sumOutput = document.getElementById('sumOutput');

function calculateSum() {
  const val1 = Number(num1.value) || 0;
  const val2 = Number(num2.value) || 0;
  sumOutput.textContent = `ჯამი: ${val1 + val2}`;
}

num1.addEventListener('change', calculateSum);
num2.addEventListener('change', calculateSum);