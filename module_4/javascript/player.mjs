//#region Importing equipment

//Weapons

//swords
//import {shortSword, longSword, twoHandedSword} from "./equipment.mjs" 
//axes
//import {oneHandedAxe, twoHandedAxe, battleAxe} from "./equipment.mjs"; 
//maces and misc
//import {mace, hammer, sledge, flail, dagger, whip } from "./equipment.mjs"; 
//shields
import {fists} from "./equipment.mjs"; 
//woodenShield, ironKiteShield, towerShield} from "./equipment.mjs"; 

//armor

//helmets
//import {} from ".equipment.mjs"
//accesorries
//import {} from ".equipment.mjs"
//chest armor
import { schoolHoodie } from "./equipment.mjs";
//gloves
//import {} from ".equipment.mjs";
//leg armor
import { schoolSweats } from "./equipment.mjs";
//boots
//import {} from ".equipment.mjs";

//#endregion

export const player = {
    name: "player",
    get maxPlayerHealth() {
        return 50 + (this.strength * 2.5); // Adjust the multiplier (5) for balancing.
    },
    set maxPlayerHealth(value)  {
        this._maxPlayerHealth = value;
    },

    get maxAbilityPoints() {
        return 10 + (this.wisdom * 1.5);
    },
    set maxAbilityPoints(value) {
        this._maxAbilityPoints = value
    },

    get speed() {
        return 10 + (this.agility * 2);
    },
    set speed(value)    {
        this._speed = value
    },

    get attackPower(){
        return this.strength + this.agility;
    },


    get totalAttackPower(){
        let rHandWeaponPower = this.equipment.rHandWeapon ? this.equipment.rHandWeapon.attackPower : 0;
        let LHandWeaponPower = this.equipment.LHandWeapon ? this.equipment.LHandWeapon.attackPower : 0;
        if (typeof rHandWeaponPower === "function") {
            rHandWeaponPower = rHandWeaponPower(this);
        }
        if (typeof LHandWeaponPower === "function") {
            LHandWeaponPower= LHandWeaponPower(this);
        }
        return this.attackPower + rHandWeaponPower + LHandWeaponPower;
    },
    currentPlayerHealth: 50,
    currentAbilityPoints: 10,
    strength: 5,
    agility: 5,
    wisdom: 5,
    defence: 5,
    dodge: 2.5,
    criticalHitChance: 1,
    criticalHitDamage: 2.5,
    level: 1,
    experience: 0,
    experienceToNextLevel: 83,
    experienceBonus: 10,

    slimeDamageMultiplier: 1,

    //Inventory and Equipment
    inventory: [],
    equipment: {
        head: null,
        neck: null,
        back: null,
        chestArmor: schoolHoodie,
        rHandWeapon: fists,
        rHandRing: null,
        LHandWeapon: fists,
        lHandRing: null,
        waist: null,
        legArmor: schoolSweats,
        feet: null,
    },
    

    abilities: [
    {name: "Kick",
        description: "A powerfull kick to render anything useless!",
        level: 1,    
        cooldown: 10,
        currentCoolDown: 0,
        PointCost: 0,
        unlocked: true,
        effect: function()  {
            let baseMultiplier = 5.5;

            let damageDealt = player.strength + baseMultiplier;

            return damageDealt;
        }
    },

    {name: "Power Strike",
        description: "A powerfull melee attack that deals increased damage based on your strength",
        level: 1,
        cooldown: 5, 
        currentCoolDown: 0,
        PointCost: 3,
        unlocked: false,
        unlockLevel: 3,
        upgradeLevel: [6, 12, 24],
            effect: function()  {
            let baseMultiplier = 1.5;

            let additionalMultiplierPerLevel = 0.5

            let totalMultiplier = baseMultiplier + (this.level - 1) * additionalMultiplierPerLevel;

            let damageDealt = player.strength + totalMultiplier

            return damageDealt;
        },
    },    

    {name: "Quick Dodge",
        description: "A swift dodge that increases the chance to avoid enemy attacks.",
        level: 1,
        cooldown: 3,
        currentCoolDown: 0,
        PointCost: 2,
        unlocked: false,
        unlockLevel: 2,
        upgradeLevel: [4, 8, 12],
            effect: function() {
            let baseDodgeChance = 5;
            let additionalDodgeChancePerLevel = 2;
            let totalDodgeChance = baseDodgeChance + (this.level - 1) * additionalDodgeChancePerLevel;

            player.dodge += totalDodgeChance;
            return totalDodgeChance;
        },
    },

    {name: "Focus",
        description: "You sharply increase your focus, increasing the critical hit chance for a short duration.",
        level: 1,
        cooldown: 6,
        currentCoolDown: 0,
        PointCost: 3,
        unlocked: false,
        unlockLevel: 5,
        upgradeLevel: [15, 30, 45],
        effect: function() {
            let baseCriticalHitChance = 5;
            let additionalCriticalHitChancePerLevel = 3;
            let totalCriticalHitChance = baseCriticalHitChance + (this.level - 1) * additionalCriticalHitChancePerLevel;

            player.criticalHitChance += totalCriticalHitChance;
            return totalCriticalHitChance;
        },
    },

    {name: "Heal",
        description: "The player can heal a portion of their health for a considerate cost of AP.",
        level: 1,
        cooldown: 4,
        currentCoolDown: 0,
        get PointCost () {
            return Math.floor(player.maxAbilityPoints * 0.5);
        },
        unlocked: true,
        unlockLevel: 1,
        upgradeLevel: [8, 16, 32],
        effect: function() {
            let baseHealAmount = 10;
            let additionalHealAmountPerLevel = 5;
            let wisdomMultiplier = 1.5

            let baseHealing = baseHealAmount + (this.level - 1) * additionalHealAmountPerLevel;
            let wisdomHealing = player.wisdom * wisdomMultiplier;
            let totalHeal = baseHealing + wisdomHealing;

            if (player.currentAbilityPoints >= this.PointCost) {
                player.currentAbilityPoints -= this.PointCost;
                gainHealth(totalHeal);
            } else {
                console.log("Not enough Ability Points to use Heal");
            }
            return totalHeal;
        },
    },
    
    {name: "Magic Missile",
        description: "A ranged magical attack that deals damage to the enemy.",
        level: 1,
        cooldown: 5,
        currentCoolDown: 0,
        PointCost: 3,
        unlocked: false,
        unlockLevel: 9,
        upgradeLevel: [18, 27, 36],
        effect: function() {
            let baseDamage = 8;
            let additionalDamagePerLevel = 4;
            let totalDamage = baseDamage + (this.level - 1) * additionalDamagePerLevel;

            
            return totalDamage;
        },
    },

    {name: "Shield",
    description: "Conjures a temporary shield that absorbs a certain amount of damage.",
    level: 1,
    cooldown: 5,
    currentCoolDown: 0,
    PointCost: 3,
    unlocked: false,
    unlockLevel: 5,
    upgradeLevel: [13, 26, 52],
    effect: function() {
        let baseShieldValue = 10;
        let additionalShieldValuePerLevel = 5;
        let totalShieldValue = baseShieldValue + (this.level - 1) * additionalShieldValuePerLevel;

        player.defence += totalShieldValue;
        return totalShieldValue;
        },
    },

    /*
    {name: "Berserk Slash",
        description: "Unleash a powerful, wide-arc slash, dealing massive damage to enemies in front of you. The force of the swing can knock back smaller enemies.",
        level: 1,
        cooldown: 8,
        currentCoolDown: 0,
        PointCost: 5,
        unlocked: true, // Assuming the player can use it immediately when the weapon is equipped
        unlockLevel: 1,
        upgradeLevel: [5, 10, 20],
        effect: function() {
            let baseDamage = player.attackPower * 2;
            let additionalDamagePerLevel = player.attackPower * 0.5;
            let totalDamage = baseDamage + (this.level - 1) * additionalDamagePerLevel;
    
            // Apply the damage and knockback effect to the enemies
            // ...
    
            return totalDamage;
        },
    } 
    */
    ],
   
    }

   

export function gainExperience(amount) {
    player.experience += amount;
    console.log(amount + "experience points gained!")
    if (player.experience >= player.experienceToNextLevel) {
        levelUp();
        player.experience -= player.experienceToNextLevel;
        player.experienceToNextLevel = Math.round(player.experienceToNextLevel * 1.1);
    }
}

function getRandomStatIncrease(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;

}


export function levelUp() {
    //Update player level and increase stats.
    player.level++;
    player.maxPlayerHealth += getRandomStatIncrease(1, 5) * 2;
    player.maxAbilityPoints += getRandomStatIncrease(1,2);
    player.strength += getRandomStatIncrease(1, 5);
    player.agility += getRandomStatIncrease(1, 5);
    player.wisdom += getRandomStatIncrease (1, 5);
    player.defence += getRandomStatIncrease(1, 3);
    player.speed += getRandomStatIncrease(1, 5);
    player.dodge += getRandomStatIncrease(1, 5) / 10;
    player.criticalHitChance += getRandomStatIncrease(1, 10) / 10;
    player.criticalHitDamage += getRandomStatIncrease(1, 5) / 10;
    console.log("congratulations! You leveled to level:" + player.level);

    // Check for unlocked and upgraded
    player.abilities.forEach(ability =>   {
        if (player.level >= player.abilities.unlockLevel && !ability.unlocked)   {
            ability.unlocked = true;
            console.log(`you have unlocked the ${player.abilities.name} ability!`)
        }
        upgradeAbility(ability)
    });
   
}



function upgradeAbility(ability)  {
    if (ability.upgradeLevel)   {
    for (let i = 0; i < ability.upgradeLevel.length; i++) 
        if (player.level >= ability.upgradeLevel[i] && ability.level < i + 2)   {
        ability.level = i + 2;
        console.log(`Upgraded ${ability.name} to level ${ability.level}`);
        break;
    }
  }
};

export function useAbility (ability)   {
    if(ability.unlocked && ability.currentCoolDown === 0 && player.currentAbilityPoints >= ability.PointCost){
        player.currentAbilityPoints -= ability.PointCost
        ability.effect();
        ability.currentCoolDown = ability.cooldown;
        console.log(`used ${ability.name}`);
    } else {
        console.log(`Can't use ${ability.name} yet`);
    }
}

export function reduceCooldowns() {
    player.abilities.forEach(ability => {
        if (ability.currentCoolDown > 0) {
            ability.currentCoolDown --
        }
    });

}

export function gainHealth(amount) {
    player.currentPlayerHealth += amount;
    if (player.currentPlayerHealth > player.maxPlayerHealth)   {
        player.currentPlayerHealth = player.maxPlayerHealth;
    }

}

export function equipItem(item) {
    if (player.inventory.includes(item))    {
        const itemType = item.Type;
        
        if (player.equipment[itemType]) {
            player.inventory.push(player.equipment[itemType]);
        }

        player.equipment[itemType] = item;
        player.inventory.splice(player.inventory.indexOf(item), 1),

        console.log(`Equipped ${item.name}`)
    }   else    {
        console.log(`You don't have ${item.name} in your inventory.`);
    }
}

export function displayInventory(player)    {
    let inventoryText = "Your inventory contains: \n";
    if (player.inventory.length === 0)  {
        inventoryText += "Nothing yet!";
    } else  {
        for (const item of player.inventory)    {
            inventoryText += `- ${item.description}\n`;
        }
    }
    return inventoryText;
}