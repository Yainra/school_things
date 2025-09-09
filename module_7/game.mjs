//#region
import * as readlinePromises from "node:readline/promises";
import { once } from "node:events";
const rl = readlinePromises.createInterface({
  input: process.stdin,
  output: process.stdout
});
//#endregion

const MOVE_LEFT = "a";
const MOVE_RIGHT = "d";
const MOVE_UP = "w";
const MOVE_DOWN = "s";
const REWIND_KEY = "r";
const FORFEIT_KEY = "q";
const GAME_WIDTH = 20;
const GAME_HEIGHT = 20;
const EMPTY = " ";
const PLAYER = "@";
let isPlaying = true;
let playerPos = pickStartPos(GAME_HEIGHT, GAME_WIDTH);
let level = makeLevel(GAME_HEIGHT,GAME_WIDTH);
let totalScore = 0
let gobbledScore = 0


// Starting the game loop
const handleKeyPress = async (chunk, key) => {
  if (!isPlaying) return;
  
  if (key) {
    if (key.name === MOVE_LEFT || key.name === MOVE_RIGHT || key.name === MOVE_UP || key.name === MOVE_DOWN) {
      update(level, playerPos, { horizontal: key.name === MOVE_LEFT ? -1 : key.name === MOVE_RIGHT ? 1 : 0, vertical: key.name === MOVE_UP ? -1 : key.name === MOVE_DOWN ? 1 : 0 });      
        console.clear();
        draw(level, playerPos, PLAYER);

      const gobbledPercentage = gobblingCalculator(level);
      console.log(`Score: ${totalScore.toFixed(2)} | Gobbled: ${gobbledPercentage}%` + "\nMove w/a/s/d")
    
    } else if (key.name === REWIND_KEY) {
      rewindGame();
    
    } else if (key.name === FORFEIT_KEY) {
      quitGame();
    }
  }
};

console.clear();
draw(level, playerPos, PLAYER);

process.stdin.setRawMode(true);
process.stdin.resume();
process.stdin.on("keypress", handleKeyPress);


// ----------------------------------------------------------------------------------

function update(level, playerPos, move)  {
  // First we find the value of the position the player wants to move into.
  let numberRow = playerPos.row + move.vertical;
  let numberColumn = playerPos.column + move.horizontal;
  let value = level[numberRow][numberColumn];

  // Now we must figure out if that is a valid move.
  // * The move must not move the player beyond the bounds of the level.
  // * The move must not have the player cross a location that they have allready been.
  let canMove = false;

  if(value === EMPTY)  {
    // The player tried to move directly into an empty cell. That is not allowed.
    return false;
  }

  if(move.vertical !== 0)  {
    // VERTICAL MOVEMENT

    let verticalBounds;
    let isInBounds = false;
    // First I test that the move keeps me in bounds
    if (move.vertical < 0)  {
      if (numberRow - value >= 0)  {
        isInBounds = true;
        verticalBounds = numberRow - value;
      }
    } else if (move.vertical > 0 )  {
      if (numberRow + value < level.length)  {
        isInBounds = true;
        verticalBounds = numberRow + value;
      }
    }

    // If the move keeps us in bounds we can now check that there are no EMPTY (visited) spaces in the move
    if (isInBounds)  {
      let cells = [];
      // Now we can iterate through the rows 
      for (let row = Math.min(playerPos.row, verticalBounds);
      row <= Math.max(playerPos.row, verticalBounds);
      row++)  {  
        cells.push(level[row][playerPos.column]);  
      }
      // All celles that the player will move through is now in the cells array. 
      // If there is an EMPTY value in the list, the move is not valid. 
      if (cells.includes(EMPTY))  {
        canMove = false;
      } else {
        canMove = true
      }
    }
  }
  
  else if (move.horizontal !== 0)  {
    // TODO: Implement Horizontal movement
    // TIP: This is similar to vertical movment with the exception of the direction of movement. 
    let horizontalBounds;
    let isInBounds = false;

    if (move.horizontal < 0)  {      
      if (numberColumn - value >= 0)  {
      isInBounds = true;
      horizontalBounds = numberColumn - value;
      }
    } else if (move.horizontal > 0)  {
      if (numberColumn + value < level[numberRow].length)  {
      isInBounds = true;
      horizontalBounds = numberColumn + value;
    }
  }
    if(isInBounds)  {
      let cells = [];
      // Now we can iterate through the columns
      for (let col = Math.min(playerPos.column, horizontalBounds);
      col <= Math.max(playerPos.column, horizontalBounds);
      col++) {
        cells.push(level[playerPos.row] [col]);
      }
      /* All cells that the player moves through are now in the cells array
      If there is an EMPTY value in the list the move isn't valid    */
      if(cells.includes(EMPTY))  {
        canMove = false;
      } else {
        canMove = true;
      }
    }
  }  else  {
    console.error("Move was not a correct value");
  }
  
  // Finaly if the move can be done we update the level 
  if(canMove)  {
    do{
      if (level[playerPos.row][playerPos.column] !== EMPTY) {
        totalScore += Number(level[playerPos.row][playerPos.column]);
        level[playerPos.row][playerPos.column] = EMPTY;
      }
      if(move.horizontal !== 0)  {
        playerPos.column += move.horizontal;
      } else if (move.vertical !== 0)  {
        playerPos.row += move.vertical;
      }
      value --;
    } while (value > 0)
  }
  return true;
}
  // Get valid move from the user.
  function getMove() {
    return new Promise((resolve) => {
      
    rl.input.on("keypress", handleKeyPress);
  });
}


function isUserInputValid(input)  {
  // The valid inputs are put into a array. 
  // Then we see if the users input is to be found in that array. 
  // If it is not there we wil get the value -1 and the logic -1 != -1 will return false (because -1 is not diffrent from -1)
  return [MOVE_LEFT, MOVE_RIGHT, MOVE_DOWN, MOVE_UP].indexOf(input.toLowerCase()) !== -1
}

function pickStartPos(rows, columns)  {
  const row = Math.floor(Math.random() * rows);
  const column = Math.floor(Math.random() * columns);
  return {row, column};
}

function draw(level, playerPos, playerSymbol)  {
  // Our level is just lines of text, but wee need to output it 1 line at a time to get the effect we want.
  let drawing = "";
  for(let row = 0; row < level.length; row++)  {
    const rowData = level[row];
    let rowDrawing = "";

    for(let column = 0; column < rowData.length; column++)  {
      if (column === playerPos.column && row === playerPos.row)  {
        // Draw the player symbole with a colord backgrund.
        rowDrawing += colorBackground(playerSymbol, 1);
      } else {
        // Draw number or empty cell
        rowDrawing += colorize(rowData[column], rowData[column]);
      } 
    }
    // Add a line to the drawing. 
    drawing += rowDrawing + "\n";
  }
  // Display the drawing
  console.log(drawing);
}

function colorBackground(symbol, color)  {
  return `\x1b[4${color}m${symbol}\x1b[0m`;
}

function colorize(num, color = 0)  {
  return `\x1b[3${color}m${num}\x1b[0m`;
}

function makeLevel(height, width)  {
  const level = [];
  
  for(let i = 0; i < height; i++)  {
  level.push(makeRow(width))
  }
  return level;
}

function makeRow(columns)  {
  let row = [];

  for(let i = 0; i < columns; i++)  {
    row.push(newLevelNumber())
  }
  return row;
}

function newLevelNumber()  {
  return Math.ceil(Math.random() * 9)
}

function gobblingCalculator(level)  {
  let allCells = level.length * level[0].length;
  let eatenCells = 0;
  gobbledScore = 0;

  for (let row = 0; row < level.length; row++)  {
    for (let col = 0; col < level[row].length; col++)  {
      if (level[row][col] === EMPTY)  {
        eatenCells++;
        } else {
        gobbledScore += Number(level[row][col]);
      }
    }
  }
  let gobbledPercentage = (eatenCells / allCells) * 100;
  gobbledScore = totalScore * (gobbledPercentage / 100);

  return gobbledPercentage.toFixed(2); 
}

function rewindGame()  {
  playerPos = pickStartPos(GAME_HEIGHT, GAME_WIDTH);
  level = makeLevel(GAME_HEIGHT, GAME_WIDTH);
  totalScore = 0;
  gobbledScore = 0;
  console.clear();
  draw(level, playerPos, PLAYER)
}

function quitGame()  {
  console.log(" Another ragequit, huh?");
  process.exit(0);
}