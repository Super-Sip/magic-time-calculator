/**
 * Verification Script for Magic Calculator Logic (V2)
 */

// Mock State
let currentInput = '0';
let previousInput = null;
let operator = null;
let waitingForSecondOperand = false;

// Magic State
let magicStep = 0;
let magicNum1 = 0;
let magicNum2 = 0;
let magicNum = 0;
let magicNumStr = "";
let magicClicks = 0;
let magicNum0 = 0;

// Mock Display
function updateDisplay() {
    // console.log(`[DISPLAY]: ${currentInput}`);
}

// --- LOGIC COPIED FROM script.js (FIXED) ---

function inputDigit(digit) {
    if (magicStep === 3 && magicClicks < magicNumStr.length) {
        handleMagicClick(digit);
        return;
    }

    if (waitingForSecondOperand) {
        currentInput = digit;
        waitingForSecondOperand = false;
    } else {
        currentInput = currentInput === '0' ? digit : currentInput + digit;
    }

    checkMagicInput();
}

function handleOperator(nextOperator) {
    if (magicStep === 3 && magicClicks < magicNumStr.length) {
        handleMagicClick(nextOperator);
        return;
    }

    const inputValue = parseFloat(currentInput);

    if (operator && waitingForSecondOperand) {
        operator = nextOperator;
        return;
    }

    if (previousInput === null) {
        previousInput = inputValue;
    } else if (operator) {
        const result = performCalculation(operator, previousInput, inputValue);
        currentInput = String(result);
        previousInput = result;
    }

    waitingForSecondOperand = true;
    operator = nextOperator;

    checkMagicOperator(nextOperator, inputValue);
}

function performCalculation(op, first, second) {
    if (op === 'add') return first + second;
    if (op === 'subtract') return first - second;
    if (op === 'multiply') return first * second;
    if (op === 'divide') return first / second;
    return second;
}

function checkMagicInput() { }

function checkMagicOperator(op, currentValue) {
    if (magicStep === 0 && op === 'add') {
        if (currentValue >= 1000 && currentValue <= 9999) {
            magicStep = 1;
            magicNum1 = currentValue;
        }
    }
    else if (magicStep === 1 && op === 'add') {
        if (currentValue >= 10000 && currentValue <= 99999) {
            magicStep = 2;
            magicNum2 = currentValue;
            magicStep = 3;
            magicClicks = 0;
            calculateMagicNum();
        }
    }
    else if (magicStep === 3 && op === 'equals') {
        magicStep = 4;
    }
}

function getMagicNum0() {
    const now = new Date();
    const month = now.getMonth() + 1;
    const date = now.getDate();
    const hours = now.getHours();
    const minutes = now.getMinutes();

    let mStr = String(month);
    let dStr = String(date).padStart(2, '0');
    let hStr = String(hours).padStart(2, '0');
    let minStr = String(minutes).padStart(2, '0');

    return parseInt(mStr + dStr + hStr + minStr);
}

function calculateMagicNum() {
    magicNum0 = getMagicNum0();
    let res = magicNum0 - magicNum1 - magicNum2;
    magicNumStr = String(res);
}

function handleMagicClick(val) {
    magicClicks++;

    if (magicClicks <= magicNumStr.length) {
        let digit = magicNumStr[magicClicks - 1];
        if (waitingForSecondOperand) {
            currentInput = digit;
            waitingForSecondOperand = false;
        } else {
            currentInput = currentInput === '0' ? digit : currentInput + digit;
        }
    }
}

// --- END LOGIC ---

// TEST SCRIPT
function runTest() {
    console.log("Starting Magic Calculator Test V2...");

    // reset
    magicStep = 0;
    currentInput = '0';
    waitingForSecondOperand = false;
    previousInput = null;
    operator = null;

    // Step 1: Input 1234
    console.log("Action: Input 1234");
    inputDigit('1');
    inputDigit('2');
    inputDigit('3');
    inputDigit('4');

    // Step 1.5: Press +
    console.log("Action: Press +");
    handleOperator('add');

    // Step 2: Input 12345
    console.log("Action: Input 12345");
    inputDigit('1');
    inputDigit('2');
    inputDigit('3');
    inputDigit('4');
    inputDigit('5');

    // Step 2.5: Press +
    console.log("Action: Press +");
    handleOperator('add');

    console.log("Magic Num Calculated:", magicNumStr);

    // Step 3: Random Clicks (7 times)
    console.log("Action: Random Clicks (7)");
    for (let i = 0; i < 7; i++) {
        inputDigit('9');
    }

    console.log("Display after 7 clicks:", currentInput);
    if (currentInput !== magicNumStr) {
        console.error("FAIL: Display mismatch.");
    }

    // Step 4: Press =
    console.log("Action: Press =");
    handleOperator('equals');

    console.log("Final Result:", currentInput);

    // Recalculate expectation
    const expected = getMagicNum0();
    // Note: getMagicNum0() might have changed by a second, but likely same minute.

    if (currentInput === String(expected)) {
        console.log("SUCCESS: Final result matches expected Num0.");
    } else {
        console.error(`FAIL: Expected ${expected}, got ${currentInput}`);
    }
}

runTest();
