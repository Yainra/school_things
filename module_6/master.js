const readline = require("readline");
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});
let { EVALUATION: { ERR, PARTIAL, CORRECT }, COLORS } = require("./exports");

function log(...args) {
    console.log(...args)
}


let gameOver = false;
let availableGuesses = 10
let numberOfGuesses = availableGuesses;
let isDuplicatesAllowed = true;

let gameState = []
let iterationsOfGame = 0; //Games played
let defaultPegNumbers = 4; // Pegs in hidden sequence
let colorsGame = {...COLORS}
let pegNumbersChanged = defaultPegNumbers;

let gameQuit = false;

async function main() {
    let menuOption = 0;
    while (!gameQuit) {
      menuOption = await mainMenu();
      switch (menuOption) {
        case "1":
          await playGame();
          break;
        case "2":
          isDuplicatesAllowed = !isDuplicatesAllowed;
          log(`\x1b[33mDuplicates are now ${isDuplicatesAllowed ? "allowed \x1b[0m\n" : "forbidden\x1b[0m\n"}`);
          break;
        case "3":
          await new Promise((resolve) => {
            rl.question("Enter your desired number of guesses [MAX 10]: \n", (input) => {
              availableGuesses = Math.min(parseInt(input), 10);
              numberOfGuesses = availableGuesses;
              resolve();
            });
          });
          break;
          case "4":
            await new Promise((resolve) => {
              rl.question("Enter your desired number of pegs [MINIMUM 2 : MAX 7]", (input) => {
              defaultPegNumbers = Math.min(parseInt(input), 7);
              pegNumbersChanged = defaultPegNumbers;
              resolve(); 
            });
          });
          break
          case "5":
            await new Promise((resolve) => {
              rl.question("Enter your desired number of colors [MINIMUM 2 : MAX 7] or 'random' to remove random colors: ", async(input) => {
                const inputLowerCase = input.toLowerCase();
                const colorEntries = Object.entries(COLORS)

                if (inputLowerCase === 'random') {
                  const shuffledColors = shuffle(colorEntries);
                  const numberOfColors = Math.min(Math.max(parseInt(input), 2), 7);
                  const newColors = shuffledColors.slice(0, numberOfColors);
                  colorsGame = Object.fromEntries(newColors);
                }  else if (inputLowerCase in COLORS)  {
                  const index = colorEntries.findIndex(([key, value]) => key.toLowerCase() === inputLowerCase);
                  if (index !== -1)  {
                    colorEntries.splice(index, 1);
                    colorsGame = Object.fromEntries(colorEntries);
                  }
                } else {
                  const numberOfColors = Math.min(Math.max(parseInt(input), 2), 7);
                  const newColors = colorEntries.slice(0, numberOfColors);
                  colorsGame = Object.fromEntries(newColors);
                }
                resolve();
              });
            });
            break
        case "6":
          log("Goodbye!");
          log(iterationsOfGame)
          process.exit(0);
        default:
          log("Invalid option. Please choose a valid option.");
      }
    }
  }

async function playGame() {
const sequence = createSequence(Object.values(colorsGame), pegNumbersChanged, isDuplicatesAllowed);

    iterationsOfGame++;

    // for test case scenarios
        log("hidden sequence:", sequence) 

    gameOver = false;
    numberOfGuesses = availableGuesses;
    gameState = [];

    while (!gameOver && numberOfGuesses > 0) {
        showGameScreen();
        for (let i in gameState) {
        log(`${colorize(gameState[i].evaluation)} | ${gameState[i].guess}`);
    }

    const guess = await askUserForGuess();
    const evaluation = evaluateGuess(sequence, guess);
    gameOver = isGameOver(evaluation);
    log(colorize(evaluation));
    numberOfGuesses--;

    gameState.push({ guess, evaluation });
}

log(`You used ${availableGuesses - numberOfGuesses}`);
log(`the correct sequence was ${sequence}`);

const playAgain = await new Promise((resolve) => {
    rl.question("Play again? [Y / N]: ", (answer) => {
    resolve(answer.toLowerCase() === "y");
    })
})

if (!playAgain) {
    log("Sore looser!")
    process.exit()
}
}

async function askUserForGuess() {
    let validInput = false;
    let guess = [];
    const colorNames = ["red", "green", "yellow", "blue", "magenta", "cyan"];

    while (!validInput) {
    log(`Enter a sequence of ${pegNumbersChanged} numbers or color names (using spaces to separate values):`);

    await new Promise((resolve) => {
        rl.question("> ", (answer) => {
        const inputArray = answer.split(/\s+/);

        if (inputArray.length === pegNumbersChanged) {
            guess = inputArray.map((input) => {
            const inputLowerCase = input.toLowerCase();
            if (colorNames.includes(inputLowerCase)) {
                return colorNames.indexOf(inputLowerCase) + 1;
            } else {
                return parseInt(input);
            }
            });

            validInput = true;
        } else {
            log(`Invalid input. Please enter exactly ${pegNumbersChanged} numbers or color names.`);
        }
        resolve();
        });
    });
    }
    return guess;
}

function evaluateGuess(sourceSequence, guessSequence) {
    let correct = [ERR, ERR, ERR, ERR];
    let sourceColorCount = Array(6).fill(0);
    let guessColorCount = Array(6).fill(0);
  
    for (let i = 0; i < sourceSequence.length; i++) {
      const sourcePeg = sourceSequence[i];
      const guessPeg = guessSequence[i] * 1;
  
      if (sourcePeg === guessPeg) {
        correct[i] = CORRECT;
      } else {
        sourceColorCount[sourcePeg - 1]++;
        guessColorCount[guessPeg - 1]++;
      }
    }
  
    for (let i = 0; i < sourceSequence.length; i++) {
      if (correct[i] === ERR) {
        const guessPeg = guessSequence[i] * 1;
  
        if (sourceColorCount[guessPeg - 1] > 0) {
          correct[i] = PARTIAL;
          sourceColorCount[guessPeg - 1]--;
          guessColorCount[guessPeg - 1]--;
        }
      }
    }
  
    return correct;
}

function isGameOver(evaluation){
    return evaluation.every((value) => value === CORRECT)
}

function colorize(source) {
    let output = "";
    for (let i = 0; i < source.length; i++){
        const color = source[i] === CORRECT ? COLORS.GREEN : COLORS.WHITE;
        let symbols;
        if (source[i] === CORRECT) {
            symbols = "✅"; // Unicode character for right
        } else if (source[i] === PARTIAL) {
            symbols = "❕"; // Unicode character for partially right
        } else {
            symbols = "✖️"; // Unicode character for wrong
        }
        output += `\x1b[3${color}m ${symbols} \x1b[0m`;
    }
    return output;
};

function createSequence(source, length = 4, duplicates = true)  {
    let sequence = []
    while (sequence.length < length){
        const index = Math.floor(Math.random() * source.length)
        const colorPeg = source[index];

        if(!duplicates){
            if(sequence.indexOf(colorPeg) === -1){
                sequence.push(colorPeg);
            }
        } else {
            sequence.push(colorPeg);
        }
    }
    return sequence;
    
}

async function removeRandomColors()  {
  let numberOfColorsToRemove = await new Promise((resolve) => {
    rl.question("Enter the number of random colors to remove [MINIMUM 1 : MAXIMUM " + (COLORS.length - 2) + "]: ", (input) => {
      resolve(Math.min(Math.max(parseInt(input), 1), COLORS.length - 2));
    });
  });

  let remainingColors = [...COLORS];
  while (numberOfColorsToRemove > 0) {
    const randomIndex = Math.floor(Math.random() * remainingColors.length);
    remainingColors.splice(randomIndex, 1);
    numberOfColorsToRemove--;
  }
  colorsGame = remainingColors
}


  async function mainMenu() {
    log("╔════════════════════════════════════════════╗");
    log("║      \x1b[31m●\x1b[0m       MASTERMIND GAME         \x1b[31m●\x1b[0m     ║");
    log("║      \x1b[32m●\x1b[0m      ╔════════════════╗       \x1b[34m●\x1b[0m     ║");
    log("╠═════════════╣CURRENT SETTINGS╠═════════════╣");
    log("║ DUPLICATES  ╚════════════════╝  PEG AMOUNT ║")
    log(`║    ${isDuplicatesAllowed}     ║  GUESSES LEFT  ║       ${pegNumbersChanged}     ║`);                                       
    log(`╠═════════════╗       ${numberOfGuesses}        ╔═════════════╣`);
    log("║  \x1b[31m●\x1b[0m  \x1b[32m●\x1b[0m  \x1b[32m●\x1b[0m  \x1b[34m●\x1b[0m ╠════════════════╣ \x1b[32m●\x1b[0m  \x1b[33m●\x1b[0m  \x1b[34m●\x1b[0m  \x1b[31m●\x1b[0m  ║")
    log(`╠═════════════╣  PLAYING WITH  ╠═════════════╣`);
    log(`║  \x1b[31m●\x1b[0m  \x1b[34m●\x1b[0m  \x1b[33m●\x1b[0m  \x1b[34m●\x1b[0m ║    ${Object.keys(colorsGame).length} COLORS    ║ \x1b[33m●\x1b[0m  \x1b[32m●\x1b[0m  \x1b[34m●\x1b[0m  \x1b[31m●\x1b[0m  ║`)
    log("╠════════════════════════════════════════════╣");
    log("║                   LEGEND                   ║")
    log("║ 1. Start game              \x1b[2m(1, one, start)\x1b[0m ║");
    log("║ 2. Toggle duplicates      \x1b[2m(2, two, toggle)\x1b[0m ║");
    log("║ 3. Set max guesses    \x1b[2m(3, three, setguess)\x1b[0m ║");
    log("║ 4. Set Nr. of Pegs       \x1b[2m(4, four, setpeg)\x1b[0m ║");
    log("║ 5. Remove colors         \x1b[2m(5, five, remove)\x1b[0m ║")    
    log("║ 6. Quit                     \x1b[2m(6, six, quit)\x1b[0m ║");
    log("╚════════════════════════════════════════════╝");
    log("");

    return new Promise((resolve) => {
        rl.question("Choose an option: ", (option) => {
            const optionLowerCase = option.toLowerCase();

            if (/^(1|one|start)$/.test(optionLowerCase)) {
                resolve("1");

            } else if  (/^(2|two|toggle)$/.test(optionLowerCase)) {
                resolve("2");

            } else if (/^(3|three|setguess)$/.test(optionLowerCase))  {
                resolve("3");

            } else if (/^(4|four|setpeg)$/.test(optionLowerCase))  {
                resolve("4")
            
            } else if (/^(5|five|remove)$/.test(optionLowerCase))  {
                resolve("5")

            } else if (/^(6|six|quit)$/.test(optionLowerCase))  {
                resolve("6");
            } else  { 
                resolve("invalid");
            }
        });
    });
}

function showGameScreen() {
    log("╔══════════════════════════════════════════╗");
    log("║              Mastermind Game             ║");
    log("╠══════════════════════════════════════════╣");
    log("║   Guess the correct sequence of colors   ║");
    log("║      You have\x1b[31m", numberOfGuesses.toString().padStart(2),"\x1b[0mattempts remaining      ║");
    log("╟──────────────────────────────────────────╢");
    log("║  \x1b[31m1 - RED\x1b[0m  |  \x1b[32m2 - GREEN\x1b[0m    |  \x1b[33m3 - YELLOW\x1b[0m  ║");
    log("║  \x1b[34m4 - BLUE\x1b[0m |  \x1b[35m5 - MAGENTA\x1b[0m  |  \x1b[36m6 - CYAN\x1b[0m    ║");
    log("║           |  7 - WHITE    |              ║");
    log("╚══════════════════════════════════════════╝");
    log("");
    }



main();