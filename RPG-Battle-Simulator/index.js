const paladin = {
    name: "Paladin",
    health: 120,
    attack: 15,
    maxHealth: 120
}

const goblin = {
    name: "Goblin",
    health: 60,
    attack: 10,
    maxHealth: 60
}


const heroHealthDisplay = document.querySelector("#heroHealth")
const enemyHealthDisplay = document.querySelector("#enemyHealth")
const battleLogDisplay = document.querySelector("#battleLog")

const attackButton = document.querySelector("#attackButton")
const healButton = document.querySelector("#healButton")
const resetButton = document.querySelector("#resetButton")

attackButton.addEventListener("click", attackEnemy)
healButton.addEventListener("click", healHero)
resetButton.addEventListener("click", resetBattle)

function attackEnemy() {
    if (goblin.health > 0 && paladin.health > 0) {
        goblin.health = goblin.health - paladin.attack
        battleLogDisplay.textContent = paladin.name + " attacks " + goblin.name + " for " + paladin.attack + " damage!"

        if (goblin.health < 0) {
            goblin.health = 0
        }

        if (goblin.health === 0){
            battleLogDisplay.textContent = "Goblin defeated! Victory!"
        } else {
            enemyAttack()
        }

       updateHealth(goblin, enemyHealthDisplay)
    }
}

function enemyAttack() {
    if(paladin.health > 0) {
    
    paladin.health = paladin.health - goblin.attack


        if (paladin.health < 0){
            paladin.health = 0
        }

        updateHealth(paladin, heroHealthDisplay)

        if (paladin.health === 0){
            battleLogDisplay.textContent = "Paladin defeated! Game Over!"
        }
        
    
    }
}

function healHero() {
    if (paladin.health > 0 && paladin.health < paladin.maxHealth && goblin.health > 0){
        paladin.health = paladin.health + 20
        if(paladin.health > paladin.maxHealth){
            paladin.health = paladin.maxHealth
        }
         updateHealth(paladin, heroHealthDisplay)
         battleLogDisplay.textContent = paladin.name + " heals! " + goblin.name + " retaliates for " + goblin.attack + " damage!"
         enemyAttack()
    }
}

function resetBattle(){
    paladin.health = paladin.maxHealth
    goblin.health = goblin.maxHealth

    updateHealth(paladin, heroHealthDisplay)
    updateHealth(goblin, enemyHealthDisplay)

    battleLogDisplay.textContent = "A wild " + goblin.name + " appears!"
}

function updateHealth(character, display) {
    display.textContent = character.name + " Health: " + character.health
}