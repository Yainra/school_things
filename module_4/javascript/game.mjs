//#region Importing 
import { rl } from "./globalExports.mjs";

//Player
import {
    player, 
    gainExperience, 
    useAbility, 
    reduceCooldowns, 
    displayInventory
} from "./player.mjs";

//Equipment


//enemies
import {
     student,

} from "./enemies/humanoids.mjs";

//Locations  
import start from "./locations/locationStart.mjs";
import hallway from "./locations/locationHallway.mjs"
import library from "./locations/locationLibrary.mjs"
import laboratory from "./locations/locationLaboratory.mjs"

//combat and related functions
import { conditionToStartCombat, resetKicks, startCombat } from "./combat.mjs";


//#endregion


// creating a list of locations (first item should always be the starting location of your game)
const game_locations = [
    start,
    hallway,
    library,
    laboratory,
];

//Introduction
console.log("   _____        .___           ________                              ")
console.log("  /  _  \\     __| _/ ___  __  /  _____/  _____      _____     ____   ")
console.log(" /  /_\\  \\   / __ |  \\  \\/ / /   \\  ___  \\__  \\    /     \\  _/ __ \\  ")
console.log("/    |    \\ / /_/ |   \\   /  \\    \\_\\  \\  / __ \\_ |  Y Y  \\ \\  ___/  ")
console.log("\\____|__  / \\____ |    \\_/    \\______  / (____  / |__|_|  /  \\___  > ")
console.log("       \\/       \\/                  \\/       \\/        \\/       \\/  ")
console.log(`\n A text based adventure game\n (try typing "help" for a list actions) \n\n`)


// list of commands the user can use.
const COMMANDS = [
    "q",
    "kick",
    "talk",
    "take",
    "use",
    "go",
    "help",
    "inventory",
    "read",
    "slime",
    "jump",
    "combine",
    "drink",
    "investigate",
]

// Keeps track of what should be "told" to the player each round.
let feedbackToPlayer;

// Keeps track of what the player has tried to do.
let playerCommand;

// Keeps track of where the player is located.
let currentLocation = game_locations[0];


// The game will continue to run as long as this is set to true
let isPlaying = true; 



async function updateGame(){
    // Grab the description of the location we are currently in.
    feedbackToPlayer = currentLocation.description;

        if (conditionToStartCombat(currentLocation.id, player))    {
            const combatResult = await startCombat(player, currentLocation.enemies, rl);

            //cooldown after combat
            resetKicks(currentLocation.id, player);

            if (combatResult.combatEnded && combatResult.playerWon) {
                gainExperience(player, combatResult.xpReward);
                console.log(`You gained ${combatResult.xpReward} experience points!`)
                return true;
            } else if (combatResult.combatEnded) {
                console.log("You were defeated in combat. Game over.");
                return false; // End the game
            }
        }
    
    

    // Has the player given a command or input?
    if(playerCommand){ 
        if (playerCommand.command === "inventory")  {
            feedbackToPlayer = displayInventory(player);
        } else if (playerCommand.command === "help")   {
            feedbackToPlayer = getHelp(currentLocation);
        }  else  {

        // Keeps track if the player has tried to do something with "something".
        const target = currentLocation.subjects[playerCommand.subject];
/*
        Now we have to decide two things
        1. Did the thing the player tried to do something with exist as a target?
        2. Can we do what the player wants with the target, eg. Is there a command for it? 
*/

        if(target && target[playerCommand.command]){ 
/*
            Both 1 and 2 was true, so we can grab the description for what happens.
            The description lies in a variable that always starts with "status" and ends with the "status" that the "target" has.
            Example: If we want to kick a door and the status for the door is closed, then statusID becomes statusClosed.
*/  
            const statusId = `status${target?.status}`
            feedbackToPlayer = target[playerCommand.command][statusId]; // Here we grab the description itself
/*         
            Normally we want a action against a "target" to have an effect, now we can have that happen by
            Running the function "effect" on the target, at the same time we send info that could be usefull in this function.
            Effect is a function that should exist on this level 
*/
            const effectResult = await target[playerCommand.command].effect(
                target, 
                playerCommand, 
                currentLocation, 
                player,
                changeLocation, 
                startCombat
            );
            if (effectResult)   {
                feedbackToPlayer = effectResult;
            }
        } else if (target && target.default) { 
/*
        If target won't let itself be affected by what the player tried to do, for instance, open, kick and so on.
        Then we have the option to look after a standard response.
*/
/* 
            Target was found and it has a standard response
            We tell the player first that what they tried to do, did nothing and then add the response from the target.
*/

            feedbackToPlayer = `${playerCommand.raw}. Does nothing\n${target.default.description}`;

                // But just because a "effect" function isn't required here, we still need to check that it exists before we run it.

            if(target.default.effect){
                target.default.effect(target,playerCommand,currentLocation,player,changeLocation);
            }
        }
                // In every other instance, meaning that the game doesn't understand what the player tried to say.

        else {
            
            feedbackToPlayer = `${playerCommand.raw}. Does nothing`;
        }
    }
}



    // Print the response from the game
    console.log(feedbackToPlayer);
    
    // Wait for a new response.
    playerCommand = await takeCommandFromUser();

    // Return a true/false value to indicate wheter the game is still ongoing.
    return playerCommand.command != "q";
}

async function takeCommandFromUser(){
    let playerInput = await rl.question("> ");
    playerInput = cleanUserInput(playerInput);
    let command = extractCommand(playerInput);
    let subject = extractSubject(playerInput, Object.keys(currentLocation.subjects));

    return {command, subject, raw:playerInput};
}

function extractSubject(userInput, possibleTargets){
    let output = undefined;
    const sentance = userInput.split(" ");

    for(let word of sentance){
        for(let target of possibleTargets){
            if(word === target){
                output =  target;
                break;
            }
        }
    }

    return output;
}

function extractCommand(userInput){
    let output = undefined;
    const sentance = userInput.split(" ");

    for(let word of sentance){
        for(let command of COMMANDS){
            if(word === command){
                output =  command;
                break;
            }
        }
    }

    return output;
}



function findLocation(locationID){
    return game_locations.find((location) => { return location.id === locationID})
}

function cleanUserInput(sourceInput){
    return sourceInput.trim().toLowerCase();
}

function changeLocation(locationID) {
    const newLocation = findLocation(locationID);
    if(newLocation){
        currentLocation = newLocation;
        feedbackToPlayer = `${feedbackToPlayer}\n${currentLocation.description}` ;
    } else{
        console.error("Error: no location with id " + locationID);
    }
}

function getHelp(location)  {
    let helpText = "\nAvailable commands \n"
    for (const subjectKey in location.subjects) {
        const subject = location.subjects[subjectKey];
        helpText += `\n - ${subjectKey}:\n`;
        for (const command of COMMANDS) {
            if (subject[command])   {
                helpText += `    -${command}\n`
            }
        }
    }
    return helpText
}






// The game loop, runs over and over as long as the "isPlaying" variable is set to true.
async function gameLoop()   {
    while(isPlaying){
        isPlaying = await updateGame();
    }
}
gameLoop().then(() =>   {
    process.exit();
    }).catch((error)  =>  {
        console.error(`An error occured:`, error);
        process.exit(1);
    });


