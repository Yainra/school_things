//#region 
import * as readlinePromises from 'node:readline/promises';
import fs from "node:fs";
const rl = readlinePromises.createInterface({
    input: process.stdin,
    output: process.stdout,
});
//#endregion

// Grabbing the graphics and the dictionary I'll be using.
import { HANGMAN_UI } from "./graphics.mjs";
import { DICTIONARY } from './language.mjs';

//Language choice
let language = "en"
language = await rl.question (DICTIONARY.en.msgLanguageChoice + "\n \n" + DICTIONARY.no.msgLanguageChoice + "\n");

// Grab the wordlists
let listOfWords = DICTIONARY[language].wordList;

// Importing the languages and word(lists) we are including in the game.
const allWords = fs.readFileSync(listOfWords,"utf-8").split("\n");

// Shortcut so I can write log instead of console.log
const log = console.log;

//Enable colors.
const RESET = "\x1b[0m";
const GREEN = "\x1b[32m";
const RED = "\x1b[31m";
const YELLOW = "\x1b[33m";
const BLUE = "\x1b[34m";


// Pull words for the game
let word = pullRandomlyFromList(allWords).toLowerCase();
let lettersInWord = word.split("");

function pullRandomlyFromList(list) {
    const index = Math.floor(Math.random() * list.length);
    return list[index];
}


// Reset the game
function resetGame() {
    mistake = [];
    alreadyGuessed.length = 0;
    word = pullRandomlyFromList(allWords).toLowerCase();
    lettersInWord = word.split("");
    status = makeVisualFromWord(word);
}

// Make a graphic to show amount of letters in the word.
let status = makeVisualFromWord(word);

function makeVisualFromWord(word) {
    return new Array(word.length - 1).fill("_");
}


// Trackers for guesses, stats...
let mistake = [];
const alreadyGuessed = [];
const statTrackers = [];
let roundsPlayed = 0;
let totalGuesses = 0;

let playAgain = true;
while (playAgain) {
    resetGame();

    roundsPlayed++;
    totalGuesses = await hangManGame();
    statTrackers.push(totalGuesses);

    // Ask player if they want to play again
    const response = await rl.question(DICTIONARY[language].msgPlayAgain);
    playAgain = response.toLowerCase().startsWith("y");
}

// Displaying tracked stats here when ending the game.
log(`${DICTIONARY[language].msgTotalGuess} ${totalGuesses} ${DICTIONARY[language].msgTimes}`);
log(`${DICTIONARY[language].msgTotalRounds} ${roundsPlayed} ${DICTIONARY[language].msgRounds}`);

process.exit(0);

// Game starts here
async function hangManGame() {
    totalGuesses = 0;
    let isPlaying = true

// Show initial status
    showStatus(false);

    while (isPlaying) {

    let wrongAttempt = false;
    
// Choose a letter 
    const chosenLetter = (await rl.question(`${DICTIONARY[language].msgChoice}`)).toLowerCase().slice(0,1);
    

  //Check if character is allowed
  if (!/^[a-zA-ZæøåÆØÅ]$/.test(chosenLetter)) {
    log(DICTIONARY[language].msgLegalPrompter);
    continue;
  } 

    console.clear();
    
    if (alreadyGuessed.includes(chosenLetter)) {
        log(`${DICTIONARY[language].msgChosen} ${BLUE}${chosenLetter}${RESET}!`);
    } else {      
      // Check the choice against word list?
      if (word.includes(chosenLetter)) {
        for (let i = 0; i < word.length; i++) {
          if (lettersInWord[i] === chosenLetter) {
            status[i] = `${GREEN}${chosenLetter}${RESET}`;
            }
        }
    } else  {
        mistake.push(chosenLetter);
        wrongAttempt = true;
    }
    alreadyGuessed.push(chosenLetter);
        
    
      if (mistake.length === HANGMAN_UI.length - 1) {
        log(`GAME OVER! \n`);
        isPlaying = false;
      } else if (!status.includes("_")) {
        log(`${DICTIONARY[language].msgCorrect} \n`);
        isPlaying = false;
      }

    totalGuesses++;
    }

    // show the state of the game.
    showStatus(wrongAttempt);
  }
return totalGuesses;
}


function showStatus(wrong) {
    log(" \n HANGMAN");
    log(HANGMAN_UI[mistake.length]);
  
  if (wrong && mistake.length >= HANGMAN_UI.length - 1) {
      log (`GAME OVER! ${DICTIONARY[language].msgWordWas} "${word.replace("\r","")}"`);
  } else if (!wrong && !status.includes("_")) {
      log(`${DICTIONARY[language].msgWin} ${DICTIONARY[language].msgWordWas} "${word.replace("\r","")}"`);
  } else {
      let sum = status.join(" ");
      log(sum);
      if (mistake.length > 0)   {
        let allMistakes = mistake.join(",");
        log(`${DICTIONARY[language].msgCurrentMistakes}${RED}${allMistakes}${RESET}`);
    }
  }
}
  
