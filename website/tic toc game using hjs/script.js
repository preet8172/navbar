const boardEl = document.getElementById("board");
const statusText = document.querySelector(".status");

let board = ["","","","","","","","",""];
let currentPlayer = "X";
let gameActive = true;

const winPatterns = [
    [0,1,2],[3,4,5],[6,7,8],
    [0,3,6],[1,4,7],[2,5,8],
    [0,4,8],[2,4,6]
];

function createBoard(){
    boardEl.innerHTML="";
    for(let i=0;i<9;i++){
        let cell=document.createElement("div");
        cell.classList.add("cell");
        cell.addEventListener("click",()=>handleClick(i));
        boardEl.appendChild(cell);
    }
}

function handleClick(index){
    if(!gameActive || board[index]!="") return;

    makeMove(index, currentPlayer);

    if(checkGameEnd()) return;

    currentPlayer = currentPlayer==="X" ? "O" : "X";
    statusText.textContent=`Player ${currentPlayer}'s Turn`;
}

function makeMove(index, player){
    board[index]=player;
    boardEl.children[index].textContent=player;
    boardEl.children[index].classList.add(player);
}

function checkWinner(player){
    return winPatterns.some(p=>p.every(i=>board[i]===player));
}

function checkGameEnd(){
    if(checkWinner(currentPlayer)){
        statusText.textContent=`🎉 Player ${currentPlayer} Wins!`;
        highlightWin();
        gameActive=false;
        return true;
    }

    if(board.every(cell=>cell!="")){
        statusText.textContent=" Draw!";
        gameActive=false;
        return true;
    }

    return false;
}

function highlightWin(){
    for(let p of winPatterns){
        if(p.every(i=>board[i]===currentPlayer)){
            p.forEach(i=>boardEl.children[i].classList.add("win"));
        }
    }
}

function restartGame(){
    board=["","","","","","","","",""];
    currentPlayer="X";
    gameActive=true;
    statusText.textContent="Player X's Turn";
    createBoard();
}

createBoard();