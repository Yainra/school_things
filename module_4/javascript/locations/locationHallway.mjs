import { exit } from "process";
import {monsterSlime} from "../enemies/slimes.mjs"

// Common setup 
const id = "hallway";
const description = "You are inn a hallway, to the left there is utter darkness, to the right there is flickering lights and a monster coming towards you";

// Creating "Things for the room " ----------------------------------------------------------------

const monster = {
    name: "monsterSlime",
    status: "Live",
    kickCount: 0,
    kick:{
        statusLive: "\nThe monster grunts",
        statusAngry: "\nThe mass off goo seems to look at you with anger as if to warn you.",
        statusLivid: "\nThe blob of goo hurls towards you trying to encase you within it's body",
        statusDead: "\nThe slime slowly disintegrates into a puddle, an altar rising from it's goo",
        effect: async (target, playerInput, location, player, changeLocation, startCombat) => { 
            target.kickCount += 1;
            target.status = "Angry"
            if(target.kickCount >= 3){
                target.status = "Livid";
                console.log(`\nOh boy, starting combat...`)
                const combatResult = await startCombat(player, monsterSlime);
                if (combatResult.playerWon)   {
                    altar.status = "Visible";
                }
            }
        },
    },
}

const altar = {
    id: "altar",
    description: "An ancient altar suddenly appears, It seems to be a place where you can the magic key parts.",
    status: "Hidden",
    combine:    {
        statusHidden: "You can't combine the key parts yet. The altar is still hidden.",
        statusVisible: "You place the two key parts on the altar, and they magically fuse together, forming a complete key!",
        effect: (subject, playerInput, locaiton, player, changeLocation)    => {
            if (subject.status === "Visible" && (player, "magicKey1") && (player, "magicKey2"))   {
                removeFromInventory(player, "magicKey1");
                removeFromInventory(player, "magicKey2");
                player.inventory.push({

                    id: "magicKey",
                    description: "A complete key made of a compound so bright it disintegrates the darkness around it.",
                    worksWith: "evilDoor",
                });
                console.log(subject.combine.statusVisible);
            }   else    {
                console.log(subject.combine.statusHidden);
            }
        },
    },
};

function removeFromInventory(player, itemId)    {
    player.inventory= player.inventory.filter(item => item.id !== itemId);
}

const laboratory  =  {
status: "Open",
    go: {
        statusOpen: "You leave the hallway and enter the Laboratory\n",
        effect:  (subject, playerInput, location,player,changeLocation) => { 
            if(subject.status === "Open"){
                changeLocation("laboratory");
            }
        }
    }
} 

const library = {
    status: "Open",
go: {
    statusOpen: "You leave the hallway and enter the Library\n",
    effect:  (subject, playerInput, location,player,changeLocation) => { 
        if(subject.status === "Open"){
            changeLocation("library");
            }
        }
    }
}

const start = {
    status: "Open",
go: {
    statusOpen: "You leave the hallway and enter the starting room\n",
    effect:  (subject, playerInput, location,player,changeLocation) => { 
        if(subject.status === "Open"){
            changeLocation("start");
            }
        }
    }
}

// Exporting the location (the structure is important)

export default { 
    id,
    description,
    subjects:{
        monster,
        altar,
        laboratory,
        library,
        start,
        
    }
}