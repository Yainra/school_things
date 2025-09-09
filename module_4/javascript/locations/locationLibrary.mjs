// Common setup 
const id = "library";
const description = "The library is filled with books, but some of the shelves are broken and dusty. You might be able to find a book that contains information about one of the objects you need."



const bestiary = {
    id: "slimeBook",
    status:"OnShelf",
    read: {
        statusOnShelf: `You take the bestiary from the shelf and flip to the content guide, selecting a few notable slime types to read about.\n
        Color Slime Description: \nIt is just a solid colored slime, with no special abilities. The color varies.
        
        Rad Slime Description: \nContrary to what it sunshades would lead you to believe, it isnt rad for radical, it is rad for radioactive… 
        When in combat, it has a barrier that does varying damage, the barrier can poison, 
        the larger specimens have even been recorded to light daring people aflame when they got too close.
        
        Dynamite slime description \nA slime that dashes towards its target to blow itself up. Does lots of damage with its suicide attack. 
        Has a stick of dynamite sticking out of it, with an ever lit fuse that never runs out.
        `,
        effect: (subject, playerInput, location, player, ChangeLocation)    =>  {
            player.slimeDamageMultiplier = 10;
            console.log("After reading the bestiary, you have become more profficient in dealing with slime monsters")
        },     
    },
}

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

const evildoor =  {
    status: "Locked",
    use:  {
        statusLocked: "You use the magic key to unlock the evil door!",
        statusUnlocked: "The door is already unlocked.",
        statusMissingKey: "The door is locked, and you need the magic key to unlock it.",
        effect: (subject, playerInput, location, player, ChangeLocation)  =>  {
            if(isPlayerHoldingKey(player, "magicKey"))  {
                if (subject.status === "Locked")    {
                    subject.status = "Unlocked";
                    console.log("You use the magic key to unlock the evil door!");
                    console.log("The dark magic binding you to this place has been lifted!");
                    console.log("Game finished! You beat the prototype work!")
                    process.exit()
                } else  {
                    console.log("The door is already unlocked.");
                }
            } else {
                console.log("The door is locked, and you need the magic key to unlock it."); 
            }
        },
    },
};

function isPlayerHoldingKey(player, keyId) {
    return player.inventory.some(item => item.id === keyId);
}



export default { 
    id,
    description,
    subjects:{
        bestiary,
        evildoor,
        hallway,

    }
}