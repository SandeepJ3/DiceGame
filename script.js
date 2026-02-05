const dice = document.querySelectorAll(".die");
const leftResult = document.getElementById("leftResult");
const rightResult = document.getElementById("rightResult");
const rollButton = document.getElementById("roll");
const leftInfo = document.getElementById("leftInfo");
const rightInfo = document.getElementById("rightInfo");

let leftDiceCount = 0;
let rightDiceCount = 0;

dice.forEach(die => {
    die.addEventListener("click", () => {
        const value = parseInt(die.textContent);
        const side = die.closest(".column").dataset.side;

        if (side === "left") {
            leftDiceCount = value;
            leftInfo.textContent = value;
            leftResult.textContent = 0;
        } else {
            rightDiceCount = value;
            rightInfo.textContent = value;
            rightResult.textContent = 0;
        }
    });
});

rollButton.addEventListener("click", () => {
    if (leftDiceCount === 0 || rightDiceCount === 0) {
        alert("Select dice count on both sides first.");
        return;
    }

    leftResult.textContent = rollDice(leftDiceCount);
    rightResult.textContent = rollDice(rightDiceCount);
});

function rollDice(count) {
    let total = 0;
    for (let i = 0; i < count; i++) {
        total += Math.floor(Math.random() * 6) + 1;
    }
    return total;
}
