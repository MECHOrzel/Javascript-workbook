const inventory = []

const sword = {
    name: "Iron Sword",
    type: "Weapon",
    value: 30
}

const shield = {
    name: "Wooden Shield",
    type: "Armor",
    value: 50
}

const potion = {
    name: "Health Potion",
    type: "Consumable",
    value: 10
}

const swordButton = document.querySelector("#addSword")
const shieldButton = document.querySelector("#addShield")
const potionButton = document.querySelector("#addPotion")
const inventoryList = document.querySelector("#inventoryList")
const totalValueDisplay = document.querySelector("#totalValue")
const inventoryMessageDisplay = document.querySelector("#inventoryMessage")

swordButton.addEventListener("click", addSword)
shieldButton.addEventListener("click", addShield)
potionButton.addEventListener("click", addPotion)

function addSword(){
    addItem(sword)
}

function addShield(){
    addItem(shield)
}

function addPotion(){
    addItem(potion)
}


function addItem(item){
    inventory.push(item)
    console.log(inventory)
}