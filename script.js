let dice1random = parseInt(Math.random() * 6) + 1;
let dice2random = parseInt(Math.random() * 6) + 1;

let dicefaces = ["⚀", "⚁", "⚂", "⚃", "⚄", "⚅"];

document.querySelector(".dice-roller").innerHTML = `${dicefaces[dice1random - 1]} ${dicefaces[dice2random - 1]}`;

function rolldices() {
    let dice1random = parseInt(Math.random() * 6) + 1;
    let dice2random = parseInt(Math.random() * 6) + 1;

    let dicefaces = ["⚀", "⚁", "⚂", "⚃", "⚄", "⚅"];

    console.log(dice1random, dice2random);

    document.querySelector(".dice-roller").innerHTML = `${dicefaces[dice1random - 1]} ${dicefaces[dice2random - 1]}`;
}