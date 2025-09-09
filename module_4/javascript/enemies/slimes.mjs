//Hallway Slime
export const monsterSlime = {
  name: "Slime",
  type: "slime",
  description: "A big blob of slime, it looks tough.",
  level: 1,
  maxHealth: 200,
  currentHealth: 200,
  attackPower: 10,
  defense: 15,
  speed: 8,
  experienceReward: 200,
}

//Color Slime
const colorSlime = {
name: "Color Slime",
level: 1,
health: 12,
attackPower: 2,
defense: 3,
speed: 4,
specialAbilities: ["slime trail", ]
};

//Phosphor Slime
const phosphorSlime = {
name: "Phosphor Slime",
level: 2,
maxHealth: 20,
health: 20,
attackPower: 4,
defense: 2,
speed: 6,
specialAbility: ["Phosphor Light", ],
specialPower: 15,
};

//Honey Slimes
const honeySlime = {
name: "Honey Slime",
level: 2,
maxHealth: 30,
health: 30,
attackPower: 3,
defense: 6,
speed: 2,
specialAbility: ["Slow", ],
specialPower: 10,
};
function slowAttack(attacker, defender) {
    let damage = attacker.attackPower - defender.defense;
    if (damage < 1) {
      damage = 1; // Minimum damage
    }
    defender.health -= damage;
    defender.speed -= attacker.slowAmount; // reduce defender's speed by honey slime's slow amount
    console.log(`${attacker.name} attacks ${defender.name} for ${damage} damage and slows their speed by ${attacker.slowAmount}!`);
  }


//Rad Slimes
const radSlime = {
name: "Rad Slime",
level: 3,
maxHealth: 35,
health: 35,
attackPower: 6,
defense: 3,
speed: 5,
specialAbility: ["Radioactive Barrier", ],
specialPower: 20,
};

//Hunter Slimes
const hunterSlime = {
name: "Hunter Slime",
level: 3,
maxHealth: 25,
health: 25,
attackPower: 7,
defense: 4,
speed: 8,
specialAbility: ["Stealth Attack", ],
specialPower: 25,
};

//Quantum Slimes
const quantumSlime = {
name: "Quantum Slime",
level: 4,
maxHealth: 50,
health: 50,
attackPower: 5,
defense: 5,
speed: 7,
specialAbility: ["Quantum Clone", ],
specialPower: 30,
};

//Dervish Slimes
const dervishSlime = {
name: "Dervish Slime",
level: 4,
maxHealth: 40,
health: 40,
attackPower: 4,
defense: 4,
speed: 9,
specialAbility: ["Tornado", ],
specialPower: 20,
};

//Puddle Slimes
const puddleSlime = {
name: "Puddle Slime",
level: 1,
maxHealth: 10,
health: 10,
attackPower: 1,
defense: 1,
speed: 8,
specialAbility: ["Aquatic Speed", ],
specialPower: 0,
};

//Tangle Slimes
const tangleSlime = {
name: "Tangle Slime",
level: 2,
maxHealth: 20,
health: 20,
attackPower: 5,
defense: 4,
speed: 4,
specialAbility: ["Thorn Whip", ],
specialPower: 15,
};

//Tabby Slimes
const tabbySlime = {
name: "Tabby Slime",
level: 1,
maxHealth: 15,
health: 15,
attackPower: 2,
defense: 2,
speed: 5,
specialAbility: ["Cat Scratch", ],
specialPower: 5,
};

//Boom Slimes
const boomSlime = {
name: "Boom Slime",
level: 3,
maxHealth: 30,
health: 30,
attackPower: 10,
defense: 1,
speed: 4,
specialAbility: ["Explosion", "dash"],
specialPower: 30,
};

//Golden Slime
const goldenSlime = {
name: "gold Slime",
level: 2,
health: 40,
attackPower: 2,
defense: 5,
speed: 3,
specialAbilities: ["Golden Shell", "none"]
};