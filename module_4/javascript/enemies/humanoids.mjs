export const student = {
    name: "Student",
    level: 1,
    maxHealth: 15,
    currentHealth: 15,
    attackPower: 5,
    defense: 8,
    speed: 12,
    experienceReward: 83,
    specialAbilities: ["energeticDash"],

};

let energeticDashTurns = 0;

function energeticDash(student) {
    if (energeticDashTurns === 0) {
        student.speed *= 1.5; // Increase speed by 50%
        energeticDashTurns = 3; // The effect lasts for 3 turns
    }
}

function studentTurn(student) {
    if (energeticDashTurns > 0) {
        energeticDashTurns--;

        // If the Energetic Dash effect has ended, reset the student's speed
        if (energeticDashTurns === 0) {
            student.speed /= 1.5;
        }
    }

    // Perform other actions like normal attack, etc.
    // ...
}


const hobGoblin = {
name: "Hob Goblin",
level: 3,
health: 25,
attackPower: 13,
defense: 15,
speed: 6,
specialAbilities: ["berserk", "ambush"],
};

let berserkTurns = 0;

function berserk(hobGoblin)  {
    hobGoblin.attackPower *= 2; //Double the attack power

        //Decrease the number of remaining turns for the berserk effect
        if (berserkTurns > 0)   {
            berserkTurns --;
        }
        //If the berserk effect has ended, reset the player's attack power
        if (berserkTurns === 0) {
            hobGoblin.attackPower /=2
    }
}

function ambush ()  {
    //Determine if the ambush is successfull (50% chance)
    const ambushSuccess = Math.random() < 0.5;

    if (ambushSuccess)  {
        // Attack with increased accuracy and damage
        const hitChance = 0.9;
        const damageMultiplier = 1.5
    
        //Apply the attack
        const attackSuccess = Math.random() < hitChance
        const damage = attackSuccess ? hobGoblin.attackPower * damageMultiplier :
        enemy.health -= damage;

        //Output the results
        if (attackSuccess)  {
            console.log ("Ambush successfull! You dealt" + damage + "damage.");
        }   else    {
            console.log ("Ambush failed! The hobgoblin missed the attack.")
        }
        } else {
            console.log ("The hob goblin failed the ambush")
        }
    }


/*
Goblin:
A small creature known for their mischievous nature and chaotic behavior. Skilled in ambush tactics and enjoy scavenging and looting.
Prone to stealing and fleeing.

Zombie:
Mindless corpses seeking out the living.

Cultists: 
Members of a fanatical group who worship dark entities and will do anything to further their goals.

Demons:
Power and malevolent entities from other realms who seek to cause harm and spread chaos.

The player themself?

*/