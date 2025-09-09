import { player } from "../player.mjs";

// common setup
const id = "laboratory";
const description = "As you step into the lab, you are hit by a strong smell of chemicals and a sense of disorder. The room is cluttered with test tubes, beakers, and various scientific instruments, some of them broken or leaking their contents. The shelves and tables are filled with books, papers, and notes, most of them indecipherable to you. As you explore the lab, you notice a small vial containing a strange liquid, which might come in handy for your quest. However, you also sense a lurking danger, as some of the experiments seem to have gone awry, and there are signs of recent activity that you cannot explain. You will need to be careful and resourceful if you want to make use of the lab's resources without becoming a victim of its hazards.";


const keyblade = {
    id: "magicKey2",
    description: "Another half of a key that is made of a compound so dark it drains the light around it. You need to find where it is used!",
    worksWith: "evilDoor",
    status: "OnTable",
    take:{
        statusOnTable:"You pick up the key and put it in your pocket.",
        statusPocket:"You have already taken this part of the key.",
        effect: (subject, playerInput, location, player, changeLocation)    =>  {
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

const vial = {
    id: "strangeVial",
    description: "A small vial containing a strange liquid that seems to emit a faint glow.",
    status: "OnShelf",
    drink: {
        statusOnShelf: "You take the vial and drink it, a horrible taste hits you. But for some reason you feel stronger..?",
        statusEmptyOnShelf: "You return the empty vial to it's place on the shelf.",
        effect: (subject, playerInput, location, player, changeLocation)    => {
            subject.status = "EmptyOnShelf";
            player.strength += 10;
            console.log("strength has been increased by 10!");
        },
    },
};

const experiment = {
    id: "brokenExperiment",
    description: "A damaged and malfunctioning experiment. It looks like it could still be active, but you're not sure what it does.",
    status: "Broken",
    investigate: {
        statusBroken: "You carefully examine the broken experiment, trying to understand its purpose.",
        effect: (subject, playerInput, location, player, changeLocation) => {
            const randomEffect = Math.floor(Math.random() * 4);

            switch (randomEffect) {
                case 0:
                    console.log("The broken experiment suddenly emits a burst of energy, healing you for 5 health!");
                    player.currentPlayerHealth += 5;
                    break;
                case 1:
                    console.log("The broken experiment releases a small cloud of noxious gas. You cough and feel weaker. \n-5 strength");
                    player.strength -= 5;
                    break;
                case 2:
                    console.log("The broken experiment sparks and releases a small shockwave. You feel more agile. \n+5 agility");
                    player.speed += 5;
                    break;
                case 3:
                    console.log("The broken experiment seems to do nothing. Maybe it's safer to leave it alone.");
                    break;
            }
        },
    },
};

const hallway = {
    status:"Open",
    go:{
        statusOpen:"You leave the laboratory and head back out into the hallway \n",
        effect:  (subject, playerInput, location,player,changeLocation) => { 
            if(subject.status === "Open"){
                changeLocation("hallway");
            }
        }
    }
}


const mystery = {
    id: "mysteriousActivity",
    description: "You notice signs of recent activity that you cannot explain. There's something strange going on.",
    status: "Uninvestigated",
    investigate: {
        statusUninvestigated: "You carefully examine the mysterious activity, searching for clues.",
        statusInvestigated: "You have already investigated the mysterious activity.",
        effect: (subject, playerInput, location, player, changeLocation) => {
            if (subject.status === "Uninvestigated") {
                subject.status = "Investigated";
                console.log("As you investigate the mysterious activity, you discover a hidden blueprint!");
                console.log("The blueprint reveals that the two parts of the magic key can be combined to create the complete key. To do so, you must bring both parts to a special altar, which only appears after slaying the monster!");
                player.inventory.push({ 
                    id: "magicKeyBlueprint", 
                    description: "A blueprint detailing how to combine the magic key parts." });
            } else {
                console.log(subject.investigate.statusInvestigated);
            }
        },
    },
};


export default {
    id,
    description,
    subjects: {
        keyblade,
        vial,
        experiment,
        mystery,
        hallway,
    },
};