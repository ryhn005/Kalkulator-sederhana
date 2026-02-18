const display = document.getElementById('display');

function appendToDisplay(val) {
    display.value += val;
}

function clearDisplay() {
    display.value = "";
}

function deleteLast() {
    display.value = display.value.slice(0, -1);
}

function calculate() {
    try {
        // eval() menghitung str mtk secara otomatis
        display.value = eval(display.value);
    }
    catch (error) {
        display.value = "Error";
    }
}

document.addEventListener('keydown', function (event) {
    const key = event.key;
    const display = document.getElementById('display')
    if (!isNaN(key) || ['+', '-', '*', '/', '.'].includes(key)) {
        display.value += key;
    }
    else if (key === 'Enter') {
        calculate();
    }
    else if (key === 'Backspace') {
        deleteLast();
    }
    else if (key === 'Escape') {
        clearDisplay();
    }

});
