import { player, gainExperience, levelUp,  } from "./player.mjs";
import { student } from "./enemies/humanoids.mjs";
import { monsterSlime } from "./enemies/slimes.mjs";
import { rl } from "./globalExports.mjs";


async function getPlayerAction() {
    const input = await rl.question("Enter your action: ");
    const action = parseInt(input, 10);
    return action;
}

export async function startCombat(player, enemy, rl) {
    console.log(`Player health: ${player.currentPlayerHealth}, Enemy health: ${enemy.currentHealth}`);
    while (player.currentPlayerHealth > 0 && enemy.currentHealth > 0) {
        if (player.speed >= enemy.speed) {
            await playerTurn();
            if (enemy.currentHealth <= 0) break;
            enemyTurn();
        } else {
            enemyTurn();
            if (player.currentPlayerHealth <= 0) break;
            await playerTurn();
            if (enemy.currentHealth <= 0)   break;
        }
    }
    

    if (player.currentPlayerHealth <= 0) {
        return { combatEnded: true, playerWon: false };
    } else {
        gainExperience(enemy.experienceReward)
        levelUp(player)
        return { combatEnded: true, playerWon: true};
        
    }



    function enemyTurn() {
        enemyAttack(player);
        if (player.currentPlayerHealth <= 0) {
            console.log("You were defeated by the enemy!");
        }
    }

async function playerTurn() {
    console.log("Player turn: ");
    console.log("1. Attack");
    console.log("2. Use ability");

    const action = await getPlayerAction(rl);
    if (action === 1) {
        playerNormalAttack(enemy);
    } else if (action === 2) {
        await usePlayerAbility(enemy);
    }

    if (enemy.currentHealth <= 0) {
        console.log("You defeated the enemy!");
        return enemy.experienceReward;
    } else {
        return 0;
    }
}


    async function usePlayerAbility(target) {
        console.log("Available abilities: ");
        player.abilities.forEach((ability, index) => {
            if (ability.unlocked) {
                console.log(`${index + 1}. ${ability.name} (Cooldown: ${ability.currentCoolDown}, Cost: ${ability.PointCost})`);
            }
        });
        console.log("Choose an ability to use: ");
        
        const choice = await getPlayerAction() - 1;
        const selectedAbility = player.abilities[choice];
        
        if (selectedAbility && selectedAbility.unlocked && selectedAbility.currentCoolDown === 0 && player.currentAbilityPoints >= selectedAbility.PointCost) {
            const effectResult = selectedAbility.effect.call(selectedAbility);
            player.currentAbilityPoints -= selectedAbility.PointCost;
            selectedAbility.currentCoolDown = selectedAbility.cooldown;

            if (selectedAbility.name.toLowerCase() === "heal") {
                console.log(`You healed yourself for ${effectResult} points. Current health: ${player.currentPlayerHealth}`);
            } else {
                target.currentHealth -= effectResult;
                console.log(`You used ${selectedAbility.name} on the ${target.name} and dealt ${effectResult} damage. Remaining health: ${target.currentHealth}`);
            }
        } else {
            console.log("You can't use that ability right now.");
        }
    }

    function playerNormalAttack(target) {
        let damage;
        if (typeof player.totalAttackPower === "function")  {
            damage = player.attackPower(player);
        } else {
            damage = player.totalAttackPower;
        }

        if (target.type === "slime")    {
            damage *= player.slimeDamageMultiplier || 1;
        }

        target.currentHealth = Math.max(0, target.currentHealth -damage);
        console.log(`You dealt ${damage} damage to the ${target.name}. Remaining health: ${target.currentHealth}`);
    }

    function enemyAttack(target) {
        const damage = enemy.attackPower;
        target.currentPlayerHealth = Math.max(0, target.currentPlayerHealth - damage);
        console.log(`The ${enemy.name} dealt ${damage} damage to you. Remaining health: ${target.currentPlayerHealth}`);
    }
}


export function conditionToStartCombat(location, player)   {
    if (location.id === "start" && location.subjects.students.kickCount >= 3)   {
        return true;
    }
    return false;
}

export function resetKicks(location, player)    {
    location.subjects.students.kickCount = 0;
}