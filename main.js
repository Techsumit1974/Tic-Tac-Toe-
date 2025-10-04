let boxes = document.querySelectorAll(".box");
let rst = document.querySelector("#rst");

let turnX = true;
let clicks = 0;
let win = false;

const winPattern = [
    [0,1,2], [3,4,5],
    [6,7,8], [0,3,6],
    [1,4,7], [2,5,8],
    [0,4,8], [2,4,6] 
];

function reset() {
    boxes.forEach((box) => { 
        box.innerText = "";
        box.disabled = false;
    });
    clicks = 0;
    win = false;
    turnX = true;
}

const checkWinner = () => {
    for (let pattern of winPattern) {
        let pos1 = boxes[pattern[0]].innerText;
        let pos2 = boxes[pattern[1]].innerText;
        let pos3 = boxes[pattern[2]].innerText;
    
        if (pos1 && pos1 === pos2 && pos2 === pos3) {
            alert(pos1 === "X" ? "Winner is Player 1" : "Winner is Player 2");
            win = true;
            reset();
            return;
        }
    }
    if (clicks === 9 && !win) {
        alert("Game Draw");
        reset();
    }
};

boxes.forEach((box) => {
    box.addEventListener("click", () => {
        clicks++;
        if (turnX) {
            box.innerText = "X";
            turnX = false;
        } else {
            box.innerText = "O";
            turnX = true;
        }
        box.disabled = true;
        checkWinner();
    });
});

rst.addEventListener("click", reset);
