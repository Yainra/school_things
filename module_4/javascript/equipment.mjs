//#region Swords
export const shortSword = {    
    name: "Short Sword",
    type: "weapon",
    description: "A short, one handed sword. It won't do much, but it is better than your fists. ",
    attackPower: 1,
    speed: 4, 
    ability: []
}

export const longSword = {
    name: "Long Sword",
    type: "weapon",
    description: "A long, one handed sword. The reach will be helpfull. Quite a good upgrade.",
    attackPower: 2, 
    speed: 2,
    ability: []
} 

export const twoHandedSword = {
    name: "Two-Handed Sword",
    type: "weapon",
    description: "A massive, two-handed sword, inspired by the legendary Dragonslayer. It's a bit slow, but it packs an incredible punch.",
    attackPower: 10,
    speed: -5,
    abilities: [
        {
            name: "Berserk Slash",
            description: "Unleash a devastating slash, dealing massive damage to enemies in front of you.",
            level: 1,
            cooldown: 8,
            currentCoolDown: 0,
            PointCost: 5,
            unlocked: true,
            unlockLevel: 1,
            upgradeLevel: [4, 8, 16],
            effect: function() {
                let baseDamage = player.attackPower * 3;
                let additionalDamagePerLevel = player.attackPower * 0.5;
                let totalDamage = baseDamage + (this.level - 1) * additionalDamagePerLevel;

                return totalDamage;
            },
        },
    ],
};


  
//#endregion Swords

//#region Axes
export const oneHandedAxe = {
    name: "One-Handed Axe",
    type: "weapon",
    description: "A versatile one-handed axe, perfect for chopping wood or enemies alike.",
    attackPower: 3,
    speed: 3,
    ability: []
  };
  
export const twoHandedAxe = {
    name: "Two-Handed Axe",
    type: "weapon",
    description: "A powerful two-handed axe capable of cleaving through foes with ease.",
    attackPower: 7,
    speed: -3,
    ability: []
  };
  
export const battleAxe = {
    name: "Battle Axe",
    type: "weapon",
    description: "A massive double-headed axe designed to strike terror into the hearts of your enemies.",
    attackPower: 12,
    speed: -6,
    ability: []
  };
  //#endregion Axes
  
  //#region Blunt Weapons
export const mace = {
    name: "Mace",
    type: "weapon",
    description: "A one-handed blunt weapon with a heavy, spiked head designed to crush armor and bones.",
    attackPower: 4,
    speed: 1,
    ability: []
  };
  
export const hammer = {
    name: "Hammer",
    type: "weapon",
    description: "A simple yet effective one-handed hammer, great for bashing skulls.",
    attackPower: 3,
    speed: 2,
    ability: [],
  };

export const sledge = {
    name: "Sledge",
    type: "weapon",
    description: "Bigger shaft, heavier head. What's not to like? It'll trip you up, but it'll knock down anything!",
    attackPower: 8,
    speed: -4,
    ability: [""],
 
}
  
export const flail = {
    name: "Flail",
    type: "weapon",
    description: "A one-handed weapon with a spiked ball attached to a handle by a chain, perfect for unpredictable strikes.",
    attackPower: 4,
    speed: 0,
    ability: []
  };

  //#endregion Blunt Weapons
  
  //#region Misc weapons
export const dagger = {
    name: "Dagger",
    type: "weapon",
    description: "A small, easily concealed blade perfect for swift and precise strikes.",
    attackPower: 1,
    speed: 5,
    ability: []
  };  

export const whip = {
    name: "Whip",
    type: "weapon",
    description: "A long, flexible weapon with a lash that can cause stinging pain or disarm foes.",
    attackPower: 2,
    speed: 4,
    ability: []
  };

  export const fists = {
    name: "Fists",
    type: "weapon",
    description: "You are unarmed. Maybe punching things will make you stronger?",
    attackPower: function(player) {
        const glovesBonus = player.equipment.gloves ? player.equipment.gloves.fistDamageBonus : 0;
        return 1 + glovesBonus;
    },
    speed: 5,
    ability: [
        { //Hard Punch
            name: "Hard Punch",
            description: "Deliver a powerful punch, dealing double damage. Hurts the player unless they're wearing gloves.",
            level: 1,
            cooldown: 5,
            currentCoolDown: 0,
            pointCost: 3,
            unlocked: true,
            unlockLevel: 1,
            effect: function(player) {
                const totalDamage = player.totalAttackPower * 2;

                // Check if the player has gloves equipped
                const hasGloves = player.equipment.gloves !== null;
                if (!hasGloves) {
                    const selfDamage = totalDamage / 2;
                    player.currentPlayerHealth -= selfDamage;
                }

                return totalDamage;
            },
        },
    ],
};
//#endregion Misc Weapons

//Shield - equipment slot "lHandWeapon" 
//Shield slots wooden, iron kite, tower shield.
export const woodenShield = {
  name: "Wooden Shield",
  type: "shield",
  description: "A simple wooden shield that provides basic protection.",
  defence: 5,
  attackPower: -2,
  speed: -3,
};

export const ironKiteShield = {
  name: "Iron Kite Shield",
  type: "shield",
  description: "A sturdy iron shield that offers increased protection.",
  defence: 10,
  attackPower: -4,
  speed: -5,
};

export const towerShield = {
  name: "Tower Shield",
  type: "shield",
  description: "A massive shield that provides exceptional protection at the cost of mobility.",
  defence: 15,
  attackPower: -6,
  speed: -8,
};



//#region armor

//Helmets - equipment slot "head" | types: head Leather, ChainMail coif, Iron, Steel.

//Amulet - Neck slot

//Cloak - back
//Backpack - back

//Chest - equipment slot "chestArmor" | types: Leather, cm, plate.
export const schoolHoodie = {
  name: "School Hoodie",
  type: "armor",
  slot: "chestArmor",
  description: "A comfortable hoodie with your school's logo. Provides a bit of warmth and protection.",
  defence: 2,
};


//gloves - equipment slot "gloves" | types: Leather, cm, plate.

export const leatherGloves = {
  name: "Leather Gloves",
  type: "armor",
  slot: "gloves",
  description: "A pair of leather gloves that provide basic protection for your hands.",
  defence: 1,
  fistDamageBonus: 1,
};



//Legs - equipment slot "legArmor" | Types: Leather, cm, plate.
export const schoolSweats = {
  name: "School Sweats",
  type: "armor",
  slot: "legArmor",
  description: "Cozy sweatpants from your school. Not the best for protection, but they're very comfortable.",
  defence: 1,
};
//

//Boots - equipment slot "feet" | type: leather, cm, plate.





//#endregion


//#region Accessories


//Ring - Right/Left hand

//Belt - Waist



//#endregion


//Consumables

//Health potion (Restores health: sm, m, l)

//Ether (Restores mana)

//Antidote (Cures poison state)

//Scroll (Single use ability)


//Weapon abilities


