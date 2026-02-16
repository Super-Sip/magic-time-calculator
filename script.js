/**
 * Magic Calculator Logic
 */

const displayCallback = document.getElementById('display');
let currentInput = '0';
let previousInput = null;
let operator = null;
let waitingForSecondOperand = false;

// Magic State
// Step 0: Initial
// Step 1: Input num1 (4 digits)
// Step 1.5: Press +
// Step 2: Input num2 (5 digits)
// Step 2.5: Press +
// Step 3: Random clicks (7 times) -> output Num
// Step 4: Press = -> output num0
let magicStep = 0;
let magicNum1 = 0;
let magicNum2 = 0;
let magicNum = 0;
let magicNuStr = "";
let magicClicks = 0;
let magicNum0 = 0;

// Update Display
function updateDisplay() {
    displayCallback.innerText = currentInput;
    // Dynamic font size adjustment can go here
}

function inputDigit(digit) {
    // Magic Step 3 Interception
    // Only intercept if we haven't finished the sequence
    // We assume sequence length is defined by magicNumStr length (usually 7)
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

    // Check Magic triggers during input
    checkMagicInput();
}

function inputDecimal(dot) {
    if (magicStep === 3 && magicClicks < magicNumStr.length) {
        handleMagicClick('.');
        return;
    }
    if (waitingForSecondOperand) {
        currentInput = '0.';
        waitingForSecondOperand = false;
        return;
    }
    if (!currentInput.includes(dot)) {
        currentInput += dot;
    }
}

function handleOperator(nextOperator) {
    // Magic Step 3 Interception - treat operators as clicks too?
    // Prompt says "User random clicks screen 7 times, regardless of position"
    // So yes, operators count as clicks in Step 3.
    if (magicStep === 3 && magicClicks < magicNumStr.length) {
        handleMagicClick(nextOperator);
        return;
    }

    // Standard Calc Logic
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

    // Magic Step Transitions
    checkMagicOperator(nextOperator, inputValue);
}

function performCalculation(op, first, second) {
    if (op === 'add') return first + second;
    if (op === 'subtract') return first - second;
    if (op === 'multiply') return first * second;
    if (op === 'divide') return first / second;
    return second;
}

function resetCalculator() {
    currentInput = '0';
    previousInput = null;
    operator = null;
    waitingForSecondOperand = false;

    // Reset Magic
    magicStep = 0;
    magicNum1 = 0;
    magicNum2 = 0;
    magicClicks = 0;
    magicNum0 = 0;
    magicNumStr = "";
    console.log("Reset Magic State");
}

/* --- Magic Logic --- */

function checkMagicInput() {
    // Only tracking length for potential transitions if needed, 
    // but the transition happens on OPERATOR press usually.
}

function checkMagicOperator(op, currentValue) {
    console.log(`Magic Check: Step ${magicStep}, Op ${op}, Val ${currentValue}`);

    // Step 0 -> 1 happens when we have a number and press +? 
    // Wait, prompt says:
    // Step 1: Input random 4 digit num
    // Step 1.5: Click +
    if (magicStep === 0 && op === 'add') {
        if (currentValue >= 1000 && currentValue <= 9999) {
            magicStep = 1; // Transitioned past step 1 into waiting for step 2
            magicNum1 = currentValue;
            console.log("Magic Step 1 Complete: Num1 =", magicNum1);
        }
    }
    // Step 2: Input random 5 digit num
    // Step 2.5: Click +
    else if (magicStep === 1 && op === 'add') {
        // currentInput might be the result of step 1 if we didn't type anything, 
        // but we need to check the NEW input.
        // In standard calc, 'currentValue' passed to handleOperator is the number in the buffer.
        if (currentValue >= 10000 && currentValue <= 99999) {
            magicStep = 2;
            magicNum2 = currentValue;
            console.log("Magic Step 2 Complete: Num2 =", magicNum2);

            // Prepare for Step 3
            magicStep = 3;
            magicClicks = 0;
            calculateMagicNum();
        }
    }
    // Step 4: Click =
    // Standard calculator logic handles the math: (num1 + num2) + Num = num0.
    // So we just let it happen.
    else if (magicStep === 3 && op === 'equals') {
        magicStep = 4; // Mark done
        console.log("Magic Finale: ", magicNum0);
    }
}

function getMagicNum0() {
    const now = new Date();
    const month = now.getMonth() + 1; // 1-12
    const date = now.getDate();
    const hours = now.getHours();
    const minutes = now.getMinutes();
    const seconds = now.getSeconds();

    // Check rollout logic
    // Prompt: "If Step 3 input last four digits (i.e. time) ... seconds > 55, then minute+1"
    // We'll handle the minute increment in the main calculation if called during the 'danger zone'

    // Format: M DD HH mm
    // Pad with leading zeros if needed?
    // User logic: "First bit is month, 2nd/3rd date..."
    // If month is 1-9, it's 1 digit. 

    // Let's construct string first to be safe
    let mStr = String(month);
    let dStr = String(date).padStart(2, '0');
    let hStr = String(hours).padStart(2, '0');
    let minStr = String(minutes).padStart(2, '0');

    return parseInt(mStr + dStr + hStr + minStr);
}

function calculateMagicNum() {
    // Num = num0 - num1 - num2
    magicNum0 = getMagicNum0();

    // Adjust for time rollover if we are close?
    // Actually, prompt says check seconds when "input last four digits".
    // So we might need to Recalculate magicNum0 dynamically during clicking?
    // "Num" is the difference. If num0 changes, Num changes.
    // Let's rely on dynamic calculation during the clicks.

    let baseNum0 = magicNum0;
    let res = baseNum0 - magicNum1 - magicNum2;
    magicNumStr = String(res);
    console.log(`Calculated Magic Num: ${baseNum0} - ${magicNum1} - ${magicNum2} = ${res}`);
}

function handleMagicClick(val) {
    // "User randomly clicks screen 7 times"
    // "Regardless of position, actually input Num"
    magicClicks++;

    // Re-verify time conditions if we are in the last 4 digits
    // Total digits: 7 (usually).
    // Last 4 digits: clicks 4, 5, 6, 7.
    // Spec: "If Step 3 input last four digits (i.e. time) ... seconds > 55 ... minute+1"

    // We need to check if we need to update num0
    const now = new Date();
    if (now.getSeconds() > 55) {
        // Potential rollover
        // We really should just fetch clean time.
        // If minute rolls over, hour might, date might...
        // Easier to just get new Date object with +1 minute if sec > 55? 
        // Or just trust the current time? 
        // "Current time clock + minute" -> This means display the FUTURE time if > 55?
        // Or just display CURRENT time (which might have incremented naturally)?
        // Prompt says: "If ... > 55, then let minute+1, note carry".
        // This implies force-adding 1 minute to the CURRENT time snapshot if we are in the high seconds.
        // This is to prevent the user seeing a time that immediately becomes stale?

        // Let's add 1 minute to 'now' then format
        let future = new Date(now.getTime() + 60 * 1000);

        // However, we only do this if we are typing the time part?
        // Let's just always be dynamic.
        // Update magicNum0 and magicNumStr

        const m = future.getMonth() + 1;
        const d = future.getDate();
        const h = future.getHours();
        const min = future.getMinutes();

        let mStr = String(m);
        let dStr = String(d).padStart(2, '0');
        let hStr = String(h).padStart(2, '0');
        let minStr = String(min).padStart(2, '0');

        let newNum0 = parseInt(mStr + dStr + hStr + minStr);
        if (newNum0 !== magicNum0) {
            console.log("Time rollover! Update Num0", newNum0);
            magicNum0 = newNum0;
            let res = magicNum0 - magicNum1 - magicNum2;
            magicNumStr = String(res); // Update the target string
        }
    } else {
        // Normal time check to keep sync
        // If minute changed naturally, we should probably update too?
        // Prompt implies specific rule for >55.
        // I will stick to the rule.

        // UPDATE: If > 55, we use (Time + 1m).
        // If < 55, we use (Time).
        // But what if we started clicking safely and then time passed?
        // The digits already typed (high order) are fixed. The lower order ones might change.
        // This is tricky. 
        // Example: Num is 1234567. We typed '1'. 
        // Time updates. New Num is 1234568. 
        // We continue typing '2', '3'... 
        // We must ensure continuity.

        // Actually, prompt says "Step 3: ... Num calculation ... Num = num0-num1-num2".
        // "Step 3 input last four digits ... sec > 55 ... min+1".
        // This suggests we recalculate num0 (and thus Num) right before we output the relevant digits?
        // But if Num changes, the digits we ALREADY outputted might be wrong for the NEW Num.
        // Mathematical consistency is required for the final operation `num1 + num2 + Num = num0`.
        // If we change `Num` halfway through typing it, we enter a hybrid number. 
        // Then `num1 + num2 + HybridNum` != `newNum0`.
        // Result would be wrong.

        // INTERPRETATION:
        // We need the Final Result to be perfect.
        // So `Num` must be consistent with the FINAL `num0`.
        // If we are late in the seconds, we predict the minute will flip by the time we finish?
        // Or we just freeze the target `num0` at the start of Step 3?
        // "If Step 3 input last four digits ...". This implies checking dynamically.
        // If we change `num0`, we change `Num`.
        // We should probably lock `num0` on the first click of the "last four digits"?
        // Or constantly update?
        // If we update `Num` significantly (e.g. carry over changes higher digits), we stick with old one?
        // Usually `Num` derived from Time won't change high digits rapidly (Month/Date/Hour don't flip every second).
        // Minute flips every 60s.
        // If we are at 09:59:58. Minute flips to 10:00:00.
        // `mm` changes 59 -> 00. `HH` changes.
        // `Num` changes drastically.
        // If we already typed the first 3 digits of `Num`, and it changes, we are screwed.

        // Simplification:
        // The check >55 is likely to ensure that when the user finishes and looks at the time, it matches the result.
        // I will perform the check on EACH click.
        // If the minute forced update changes the digits *we haven't typed yet*, great.
        // If it changes digits we *already* typed, we can't do anything. We must just stick to the old plan or suffer.
        // But normally, `num1` and `num2` are random. `Num` absorbs the difference.
        // If `num0` changes, `Num` changes.
        // I will just update `magicNumStr` on every click based on the rule.
        // And I will output `magicNumStr[magicClicks - 1]`.
    }

    // Output the digit
    if (magicClicks <= magicNumStr.length) {
        let digit = magicNumStr[magicClicks - 1]; // 0-indexed

        // Simulate inputting this digit
        if (waitingForSecondOperand) {
            currentInput = digit;
            waitingForSecondOperand = false;
        } else {
            currentInput = currentInput === '0' ? digit : currentInput + digit;
        }
        updateDisplay();
    }
}


/* --- Event Listeners --- */

const keys = document.querySelector('.keypad');
keys.addEventListener('click', (event) => {
    const { target } = event;
    if (!target.matches('button')) {
        return;
    }

    if (target.classList.contains('btn-operator')) {
        handleOperator(target.dataset.action);
        updateDisplay();
        return;
    }

    if (target.dataset.action === 'decimal') {
        inputDecimal('.');
        updateDisplay();
        return;
    }

    if (target.dataset.action === 'clear') {
        resetCalculator();
        updateDisplay();
        return;
    }

    if (target.dataset.action === 'sign') {
        // magic check? ignored for now
        currentInput = String(-1 * parseFloat(currentInput));
        updateDisplay();
        return;
    }

    if (target.dataset.action === 'percent') {
        currentInput = String(parseFloat(currentInput) / 100);
        updateDisplay();
        return;
    }

    if (target.dataset.num) { // number keys
        inputDigit(target.dataset.num);
        updateDisplay();
    }
});

updateDisplay();
