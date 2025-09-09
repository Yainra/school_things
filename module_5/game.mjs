//#region
import * as readlinePromises from "node:readline/promises";
import { format } from "path";
const rl = readlinePromises.createInterface({
     input: process.stdin,
     output: process.stdout
});
//#endregion

// Rules https://en.wikipedia.org/wiki/Yatzy

const COLORS = {
     RESET : '\x1b[0m',
     GREEN : '\x1b[32m',
     RED : '\x1b[31m',
     YELLOW : '\x1b[33m',
     BLUE : '\x1b[34m',
     BACK_GREEN : '\x1b[42m',
}

const CORNERS = ["╔", "╗","╝","╚"]
const VERTICAL = "║";
const HORIZONTAL = "═";

const MAX_DICE_VALUE = 7;
const MIN_DICE_VALUE = 1;
const TOTAL_NUMBER_DICE = 5;
const THROWS_PER_ROUND = 3;
const BONUS_LINE = 63;
const BONUS = 50;

// Variables to keep track of dice.
let diceList = throwingDice(TOTAL_NUMBER_DICE) //This variable is the dice that can be thrown
let keptDiceList = [];

/* The following is a representation of a yatzy sheet.
   -1 means the player has yet to use dice on this particular rule. */
const yatzySheet = {
    upperPart: {
        ones:   {value: -1, keep: 1},
        twos:   {value: -1, keep: 2},
        threes: {value: -1, keep: 3},
        fours:  {value: -1, keep: 4},
        fives:  {value: -1, keep: 5},
        sixes:  {value: -1, keep: 6},
    },
    upperPartTotal: -1,
    bonus: -1,
    lowerPart: {
        onepair:        {value: -1, keep: "2a"},
        twopair:        {value: -1, keep: "2aa"},
        threeequal:     {value: -1, keep: "3a"},
        fourequal:      {value: -1, keep: "4a"},
        smallstraight:  {value: -1, keep: "1,2,3,4,5"},
        largestraight:  {value: -1, keep: "2,3,4,5,6"},
        fullhouse:      {value: -1, keep: "3a2b"},
        chance:         {value: -1, keep: ""},
        yatzy:          {value: -1, keep: "5a"},
    },
    lowerPartTotal: -1,
};


// Now we start the actual game.
while (true) {
     keptDiceList = [];         // Before each round we make sure to empty the list of retained dice
     await gameRound();         // Then we let the player roll and keep dice according to the rules that govern it.
     await evaluateRound();     // Then we evaluate the round together with the player

     /* TODO:
        End the game if the player has completed all the fields on the sheet
        If the game is not over, wait until the player is ready to continue playing.*/

       // if (isGameFinished(yatzySheet)) 
            console.log("All fields are filled. The game is over!");
            break;
}

    printSheet(yatzySheet)
/// TODO: Print the sum of all the points.



//-------------------------------------------------------------------


async function gameRound()  {

    // We set how many rolls the player has this round (3 if no one has changed it)
    let numberThrows = THROWS_PER_ROUND
    // Player should have all dice
    diceList = throwingDice(TOTAL_NUMBER_DICE);

// As long as all the throws are not used up, the player gets to throw again
while (numberThrows > 0)  {

    // Dice gets thrown
    diceList = await playerThrowsDice(diceList.length)

    // Result gets shown to player
    console.clear();
    console.log("You rolled:");
    console.table(diceList);
    if(keptDiceList.length > 0)  {
        console.log("Kept dice:", keptDiceList) 
        }


    // Player choose what to keep
    await takeOutDiceBasedOnPlayerChoice();


    // Show player what is kept and what can be thrown again.
    console.log("Available dice:", diceList);

    // Player has now used a throw
    numberThrows--;

        /* TODO: The player may have chosen to keep every dice
        i.e. there are no dice left in diceList. In this case, we shall not offer the player to roll again.*/
        if (diceList.length === 0)  {
            break;
        }
        // Or if the player still has more rolls to take, then the player gets to decide if they want to do so. 
         if (numberThrows > 0) {
            let wantToContinue = await rl.question("Do you want to continue? [Y/N] ")
            wantToContinue = wantToContinue.toLowerCase();
            if (wantToContinue.charAt(0) === "n")  {
                numberThrows = -1
            }
        }
    }
}

async function takeOutDiceBasedOnPlayerChoice()  {

    // Ask the player which dice they wish to keep 
    let playerInput = await rl.question("Which dice do you want to keep? ");

    // Make the players answer to a list
    playerInput = playerInput.trim().split(" ");

    /* Go through the list and keep the values the player wishes to keep.
    These will be marked with a -1 in the dice list so we can filter them out later. */
    for (let i = 0; i < playerInput.length; i++)  {
        let die = diceList[playerInput[i]];
        if (die)  {
            keptDiceList.push(die);
            diceList[playerInput[i]] = -1; // Marking of the things we are taking out.
        }
    }

    // Create a temporary list to keep track of all the dice the player has not chosen.
    let availableDice = [];
    for (let i = 0; i < diceList.length; i++)  {
        // This works because we have already set the value to -1 for the dice we are taking away.
        if (diceList[i] > 0)  {
            availableDice.push(diceList[i]);
        }
    }

    // Then we set the diceList to only keep the dice not held back by the player. 
    diceList = availableDice;
}


async function evaluateRound()  {

    // Which rules does the player want to use the dice on?
    let ruleDescription = await askPlayerAboutUseOfDice()
    // All dice should be counted, not just the ones the player has kept. So we combine them to a new list.
    let allDice = [].concat(keptDiceList).concat(diceList);
    let sum = 0;
    let rule = yatzySheet.upperPart[ruleDescription];
    // If there was a rule for "ruleDescription" in the upper part of the sheet.
    if (rule)  {
        // All rules on the upper sheet are about combining the value of equal dice, so we only need
        // One for loop to handle all cases.
        for (let i = 0; i < allDice.length; i++)  {
            const die = allDice[i];
            if (die === rule.keep)  {
                sum += die;
            }
        }

        // Since we've made a change to the upper part of the sheet, we can check if bonus is available. 
        if (isBonusReached())  {
            let sumUpper = calculateSumOfSheet();
            if (sumUpper >= BONUS_LINE)  {
                yatzySheet.bonus = BONUS;
            }
        }

    }  else  {
        
        // Code to handle the players wish to use dice on "onepair"
        if (ruleDescription === "onepair")  {
            // Sort the dice so [3, 2, 5, 2, 5, 1] becomes [ 5, 5, 3, 2, 2, 1]
            allDice = allDice.sort(function (a, b) {return b - a });
            let pair = 0;
            // So long as we haven't found a pair and we have enough dice left.
            while (pair === 0 || allDice.length > 1)  {
                let die = allDice[0]                // Check the first die in the allDice list
                if (die === allDice[1])  {          // Check if the die we are using for comparison is the same as the next in the array
                    sum = die * 2;                  // If yes, then we've found a pair.
                    pair++;
                }
                break;
            }

        } else if (ruleDescription === "twopair")  {
            /* TODO: Write the code to find out if the player has two pairs and what the sum of it is
            TIPS: The code for this is VERY similar to the code for one pair. */
            allDice = allDice.sort(function (a, b) {return b - a });
            let pairsFound = 0;
            let firstPairValue = -1;

            while (pairsFound < 2 && allDice.length > 1)  {
                let die = allDice.shift();
                if (die === allDice[0]) {
                    if (pairsFound === 0)  {
                        firstPairValue = die;
                    }
                    sum += die * 2
                    pairsFound++
                    allDice.shift()
                }
            }
            if (pairsFound < 2) {
                sum = -1
            }

        } else if (ruleDescription === "threeequal")  {
            // Sort the dice so [3, 2, 5, 2, 5, 1] becomes [5, 5, 3, 2, 2, 1].
            allDice = allDice.sort((a, b) => b - a);
            // Take out the first die.
            let die = allDice.shift();
            // Check that the first die is equal to the next two.
            if (die === allDice[0] && die === allDice[1]){
                sum = die *3 ;
            } else {
                die = allDice.shift();
                if (die === allDice[0] && die === allDice[1])
                sum = die * 3;
            }

        } else if (ruleDescription === "fourequal")   {
            // TODO: Write code to figure out if the player has four dice of equal value and what their combined sum is.
            // TIPS: The code for this is very similar to the code for "threeequal"
            allDice = allDice.sort((a, b) => b - a);
            let die = allDice.shift();
            if (die === allDice[0] && die === allDice[1] && die === allDice[2])  {
                sum = die * 4;
            } else {
                // Check for four of a kind in the middle or at the end of the sorted array.
                die = allDice.shift();
                if (die === allDice[0] && die === allDice[1] && die === allDice[2])  {
                    sum = die * 4;
                }
            }

        } else if (ruleDescription === "smallstraight")  {
            // Sort the dice so [ 1, 2, 4, 3, 5, 3 ] becomes [ 1, 2, 3, 3, 4, 5,].
            allDice = allDice.sort((a, b) => a - b);
            if (allDice.join("") === "12345"){
                sum = 15;
            }

        } else if (ruleDescription === "largestraight")  {
            // TODO: Write code to figure out if the player has a large straight
            // TIP: The code for this is VERY similar to smallstraight.

            allDice = allDice.sort((a, b) => a - b);
            if (allDice.join("") === "23456")  {
                sum = 20
            }

        } else if (ruleDescription === "fullhouse")  {
            /* TODO: Write code to figure out if the player has full house.
            TIP: If you've worked from the top and down, you have seen everything you need to know for this.
            Full house is the same as two equal and three equal. */

            // README NOTE (1)
            let yathzeeFound = YATHZEE(allDice);
            if (!yathzeeFound)  {
                //Call the fullHouseCalculator function
                sum = fullHouseCalculator([...allDice]);
            }

        } else if (ruleDescription === "chance")  {
            // TODO: Write code to handle chance.

            for (let die of allDice)  {
                sum += die;
            }

        } else if (ruleDescription === "yatzy")  {            
            /* TODO: Write the code to figure out if the player has yatzy.
            TIP: This is the same as 5 equal. */
            if (YATHZEE(allDice))  {
                sum = 50
            }
        }
    }


    // Put together attained the sum for the chosen rule.
    updateSheet(ruleDescription, sum);
    console.clear();

    

    // Show the status.
    printSheet(yatzySheet);
}


function isGameFinished(sheet)  {
    for (let rule of Object.values(sheet.upperPart))  {
        if (rule.value === -1)  {
            return false;
        }
    }

    for (let rule of Object.values(sheet.lowerPart))  {
        if (rule.value === -1)  {
            return false;
        }
    }
    return true;
}


function isBonusReached()  {
    let upperPartSum = 0;
    for (let rule of Object.keys(yatzySheet.upperPart))  {
        if (rule.value === -1)  {
            upperPartSum += rule.value;
        }   else    {
            return false;
        }
    }
    if (upperPartSum >= BONUS_LINE)  {
        return true;
    }   else    {
        return false;
    }
}

function calculateSumOfSheet()  {
    let sum = 0;
    for (let rule of Object.keys(yatzySheet.upperPart))  {
        sum += rule.value
    }
    return sum;
}


async function askPlayerAboutUseOfDice()  {
    console.clear();
    console.log("Where do you want to use your dice?\n");
    let endDice = keptDiceList.concat(diceList);
    console.log(endDice);
    printSheet(yatzySheet);

    let VALUE = " "
    let validChoices = (Object.keys(yatzySheet.upperPart)).concat(Object.keys(yatzySheet.lowerPart))
    while (true)  {
        VALUE = await rl.question("> ");
        VALUE = VALUE.toLowerCase().trim();

        if (validChoices.indexOf(VALUE) === -1)  {
            console.log("Invalid choice. Please choose a valid rule.");
        } else if (yatzySheet.upperPart[VALUE] && yatzySheet.upperPart[VALUE].value !== -1)  {
            console.log("Rule already used. Please choose another rule.");
        } else if (yatzySheet.lowerPart[VALUE] && yatzySheet.lowerPart[VALUE].value !== -1)  {
            console.log("Rule already used. Please choose another rule.");
        } else {
            break;
        }
    }
    return VALUE;
}

function printSheet(sheet)  {
    // TODO: Write out the bottom part of the sheet.
    console.log("          ╔═════════════╗")
    console.log("╔═════════╝ YATZY SHEET ╚═════════╗");
    console.log(`║ Ones           :${formatResult(sheet.upperPart.ones.value)}║`);
    console.log(`║ Twos           :${formatResult(sheet.upperPart.twos.value)}║`);
    console.log(`║ Threes         :${formatResult(sheet.upperPart.threes.value)}║`);
    console.log(`║ Fours          :${formatResult(sheet.upperPart.fours.value)}║`);
    console.log(`║ Fives          :${formatResult(sheet.upperPart.fives.value)}║`);
    console.log(`║ Sixes          :${formatResult(sheet.upperPart.sixes.value)}║`);
    console.log("║---------------------------------║");
    console.log(`║ SUM of upper   :${formatResult(sheet.upperPartTotal)}║`);
    console.log("║---------------------------------║");
    console.log(`║ Bonus          :${formatResult(sheet.bonus)}║`);
    console.log("║═════════════════════════════════║");
    console.log(`║ One Pair       :${formatResult(sheet.lowerPart.onepair.value)}║`);
    console.log(`║ Two Pairs      :${formatResult(sheet.lowerPart.twopair.value)}║`);
    console.log(`║ Three Equal    :${formatResult(sheet.lowerPart.threeequal.value)}║`);
    console.log(`║ Four Equal     :${formatResult(sheet.lowerPart.fourequal.value)}║`);
    console.log(`║ Small Straight :${formatResult(sheet.lowerPart.smallstraight.value)}║`);
    console.log(`║ Large Straight :${formatResult(sheet.lowerPart.largestraight.value)}║`);
    console.log(`║ Full House     :${formatResult(sheet.lowerPart.fullhouse.value)}║`);
    console.log(`║ Chance         :${formatResult(sheet.lowerPart.chance.value)}║`);
    console.log(`║ YATZY!         :${formatResult(sheet.lowerPart.yatzy.value)}║`);
    console.log("║---------------------------------║");
    console.log(`║SUM of lower    :${formatResult(sheet.lowerPartTotal)}║`);
    console.log("║---------------------------------║");
    console.log(`║TOTAL SUM       :${formatResult(sheet.upperPartTotal + sheet.lowerPartTotal)}║`);
    console.log(`╚═════════════════════════════════╝`);
    // README NOTE (2) - TOTAL SUM
}

function formatResult(res) {
    let output = res.toString();
    if (res < 0) {
      output = "";
    }
    return output.padStart(8, " ").padEnd(16, " ");
  }

async function playerThrowsDice(amount)  {

    await rl.question("Press [ENTER] to throw the dice");
    return throwingDice(amount)
}

function throwingDice(amount)  {
    let diceList = [];
    for (let i = 0; i < amount; i++)  {
        diceList[i] = (Math.floor(Math.random() * (MAX_DICE_VALUE - MIN_DICE_VALUE)) + MIN_DICE_VALUE);
    }
    return diceList;
}

function updateSheet(ruleDescription, sum)  {
    // --- UPPER PART ---
    if (yatzySheet.upperPart[ruleDescription])  {
        yatzySheet.upperPart[ruleDescription].value = sum;
        yatzySheet.upperPartTotal = calculateSumOfUpperPart();
    // --- LOWER PART ---
    } else if (yatzySheet.lowerPart[ruleDescription])  {
        yatzySheet.lowerPart[ruleDescription].value = sum;
        yatzySheet.lowerPartTotal = calculateSumOfLowerPart();
    }
}

 /* Combine the sum of the sheet.
--- UPPER ---*/
function calculateSumOfUpperPart()  {
    let sum = 0;
    for (let rule in yatzySheet.upperPart)  {
        if (yatzySheet.upperPart[rule].value !== -1)  {
            sum += yatzySheet.upperPart[rule].value;
        }
    }
    return sum;
}
// --- LOWER ---
function calculateSumOfLowerPart()  {
    let sum = 0;
    for (let rule in yatzySheet.lowerPart)  {
        if (yatzySheet.lowerPart[rule].value !== -1)  {
            sum += yatzySheet.lowerPart[rule].value;
        }
    }
    return sum;
}

function YATHZEE(allDice)  {
    let die = allDice.shift();
    if (die === allDice[0] && 
        die === allDice[1] && 
        die === allDice[2] && 
        die === allDice[3]   )  {
            return true;
    }
    return false;
}

function fullHouseCalculator(allDice) {
    const diceCounts = new Array(MAX_DICE_VALUE + 1).fill(0);

    for (const die of allDice) {
        diceCounts[die]++;
    }

    let threeOfAKindValue = 0;
    let twoOfAKindValue = 0;

    for (let i = MAX_DICE_VALUE; i >= MIN_DICE_VALUE; i--) {
        if (diceCounts[i] >= 3 && !threeOfAKindValue) {
            threeOfAKindValue = i;
        }
        if (diceCounts[i] >= 2 && !twoOfAKindValue) {
            twoOfAKindValue = i;
        }
    }

    if (threeOfAKindValue && twoOfAKindValue) {
        return threeOfAKindValue * 3 + twoOfAKindValue * 2;
    } else {
        return 0;
    }
}



process.exit();
