import { stat } from 'fs';
import * as readlinePromises from 'node:readline/promises';
const rl = readlinePromises.createInterface({input: process.stdin,output: process.stdout});



const MAX_NUMBER = 100;
const MIN_NUMBER = 1;

const stats =[]
let rounds = 0;

const MESSAGES = {
    en: { //English
        msgAgain: "Play again? [Y/n]",
        msgLang: "Which language would you preffer? eng for English, no for Norwegian [eng/no]",
        msgGuessing: "You are guessing: ",
        msgGuessNum: "Guess a number between",
        msgAnd: "and",
        msgHigh: "Too high!",
        msgLow: "Too low...",
        msgWin: "You guessed right!",
        msgPlayed: "You've played",
        msgRounds: "rounds",
        msgGuessed: "You have guessed",
        msgTimes: "times",
        msgAvgGuess: "And it took you an average of",
        msgGuessRounds: "Guesses per round",
    },
    no: { //Norsk
        msgAgain: "Spille igjen? [Y/n]",
        msgLang: "Hvilket spraak foretrekker du? eng for Engelsk, no for Norsk [en/no]",
        msgGuessing: "Du gjetter: ",
        msgGuessNum: "Gjett et tall mellom",
        msgAnd: "og",
        msgHigh: "For hoyt!",
        msgLow: "For lavt...",
        msgWin: "Du gjettet riktig!",
        msgPlayed: "Du har spillt",
        msgRounds: "runder",
        msgGuessed: "Du har gjettet",
        msgTimes: "ganger",
        msgAvgGuess: "Og det tok deg gjennomsnittlig",
        msgGuessRounds: "gjettninger per runde.",
    } 
};

let msgs = "en"

msgs = await rl.question(MESSAGES[msgs].msgLang);
msgs = msgs.toLowerCase();
if (msgs === '') msgs = 'en';




let newGame = true;
while (newGame) {
    rounds++;
    const attempts = await guessTheNumber();
    stats.push(attempts);
    const playAgain = await rl.question(MESSAGES[msgs].msgAgain);
    newGame = playAgain === '' || playAgain.toLowerCase() === 'y';
}
let totalAttempts = 0; 
for (let i = 0; i < stats.length; i++)  {
    totalAttempts = totalAttempts + stats[i];
}

console.log(`${MESSAGES[msgs].msgPlayed} ${rounds} ${MESSAGES[msgs].msgRounds}`)
console.log(`${MESSAGES[msgs].msgGuessed} ${totalAttempts} ${MESSAGES[msgs].msgTimes}`);
console.log(`${MESSAGES[msgs].msgAvgGuess} ${totalAttempts/rounds} ${MESSAGES[msgs].msgGuessRounds}`);


process.exit(0)

async function guessTheNumber(){
    const randomNumber = Math.floor(Math.random() * (MAX_NUMBER - MIN_NUMBER + 1)) + MIN_NUMBER;

    let isPlaying = true;

    let attempts = 0;

    console.log(`${MESSAGES[msgs].msgGuessNum} ${MIN_NUMBER} ${MESSAGES[msgs].msgAnd} ${MAX_NUMBER}`);

    while(isPlaying){
        const answer = await rl.question(MESSAGES[msgs].msgGuessing);
        const number = parseInt(answer);

        if (number === randomNumber) {
            console.log(MESSAGES[msgs].msgWin);
            isPlaying = false;
        } 
        else if (number < randomNumber) {
            console.log(MESSAGES[msgs].msgLow);    
        }   else {
            console.log(MESSAGES[msgs].msgHigh);
        }
        attempts++; 
}
return attempts; 
}



//Does nothing, remove later.
function pullRandomNumber(min,max){
    return Math.floor(Math.random() * (max - min)) + min;
}