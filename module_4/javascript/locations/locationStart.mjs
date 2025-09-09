// Common setup 
const id = "start";
const description = "You are standing in a room there is a key on the floor, a door, a window and some students";

import { student } from "../enemies/humanoids.mjs";
import { player } from "../player.mjs";


// Creating "Things for the room " ----------------------------------------------------------------
const book = {
    id: "bookOfBeginnings",
    status: "OnTable",
    description: "A comically small book, slightly hovering over the table top.",
    hasBeenRead: false,
    read:{
        statusRead: "Welcome to the this world! You might wonder why and how you arrived here? It is due to dark magic, to escape you have to find the magic artifacts, or defeat the monster roaming the place!",
        effect: (subject, ) => {
            if (!subject.hasBeenRead)   {
                subject.hasBeenRead = true;
                subject.status = "Read";
                return subject.read.statusRead;
            } else {
                return "You have already read the book.";
            }
        },
    },
    kick:   { 
        statusOnTable: "You kick the book off the table",
        effect: async (target) => {
        target.status = "onFloor"
        }
    },
};

const students = {
    status: "Idle",
    kickCount: 0,
    kick: {
        statusIdle: "Getting kicked does not make them happy",
        statusAngry: "Yeah this is looking bad",
        statusEnraged: "They get up and kick your ass",
        effect: async (target, playerInput, location, player, changeLocation, startCombat) => {
            target.kickCount += 1;
            target.status = "Angry"
            if(target.kickCount >= 3){
                target.status = "Enraged";
                player.currentPlayerHealth -= 1;
                console.log(`Starting combat...`)
                await startCombat(player, student,)
            }
        },
    },
};

const keyhead = {
    id:"magicKey1",
    description:"Head part of a key that is made of a compound so dark it drains the light around it. You will need to find the other half, and where to use it.",
    worksWith:"evilDoor",
    status:"OnFloor",
    take:{
        statusOnFloor:"You pick up the key and put it in your pocket",
        statusPocket:"You have already taken the key",
        effect: (subject, playerInput, location,player,changeLocation) => { 
            subject.status = "Pocket"
            player.inventory.push({id:subject.id, description:subject.description, worksWith:subject.description.worksWith})
        }
    },
    use: {
        default: {
            description: "You can't use this part of the key by itself.",
            effect: (subject, playerInput, location, player, changeLocation) => {}
        }
    }
};


const door = {
    status:"Closed",
    kick: {
        statusClosed:"The door is of poor quality and splinters as your foot impacts it.",
        statusOpen:"The door is open, trying to kick it made you fall on your face.",
        effect: (subject, playerInput, location,player,changeLocation) => { subject.status = "Open"}
    },
    go:{
        statusClosed:"You try going through the door, but it is closed so you bump your head.",
        statusOpen:"You leave the room",
        effect:  (subject, playerInput, location,player,changeLocation) => { 
            if(subject.status === "Open"){
                changeLocation("hallway");
            }
        }
    }
}

const window = {
    status: "Broken",
    jumpedOutWindow: false,
    jump: {
        statusBroken: "You jump out the window and escape the vile magic!",
        effect: (subject) => {
            subject.jumpedOutWindow = true;
            if (subject.jumpedOutWindow) {
                console.log("You jump out the window and escape the vile magic! Game finished!",)
                process.exit();
            }
        },
    },
    default: {
        description: "There is a bit of broken glass and a surprising amount of blood",
        effect: (subject, playerInput, location, player) => {},
    },
};

// Exporting the location (the structure is important)

export default { 
    id,
    description,
    subjects:{
        book,
        keyhead,
        students,
        door,
        window,
    },
    enemies: [student],
};