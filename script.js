const element = {
    button: document.getElementById('btnSubmit')
}
const displayText = document.getElementById('displayText');
const displayText1 = document.getElementById('displayText1');
let click = 0;

element.button.addEventListener('click', (e) => {
    click++;
    e.preventDefault();
    const input = document.getElementById('text-input');
    const inputValue = input.value;
    if(click === 1) {
        displayText.textContent = inputValue;
        input.value = '';
    } else if(click === 2) {
        displayText1.textContent = inputValue;
        input.value = '';
    } else {
        displayText.innerText = '';
        displayText1.innerText = '';
        click = 0;
    }
});