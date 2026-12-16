//remember to road map this time 
let iron = 0;
let hitPower = 1;
let weaponMult = 1;
let hitMult = 1;

// gonna slap all the items down first
const armorItems = [
  { name: "Helm", cost: 25, bonus: 1, owned: 0 },
  { name: "Chestplate", cost: 250, bonus: 4, owned: 0 },
  { name: "Leggings", cost: 150, bonus: 2, owned: 0 },
  { name: "Boots", cost: 25, bonus: 1, owned: 0 },
];
//weapons?
const weaponItems = [
  { name: "Sword", baseCost: 2500, rate: 20, owned: 0 },
  { name: "Pickaxe", baseCost: 500, rate: 5, owned: 0 },
  { name: "Hoe", baseCost: 100, rate: 1, owned: 0 },
  { name: "Shovel", baseCost: 15, rate: 0.1, owned: 0 },
];
//upgrades should be a thing
const upgradeItems = [
  { name: "Efficiency I", cost: 200, bought: false },
  { name: "Fortune I", cost: 300, bought: false },
  { name: "Sharpness I", cost: 1000, bought: false },
];

//show how much iron they got plus per second once I figure out how to do that
function updateIron() {
  const ironcount = document.getElementById("iron");
  ironcount.textContent = Math.floor(iron);
  updateIronPerSecond();
}

function ironPerSecond() {
    return weaponItems.reduce(
        (total, item) => total + item.owned * item.rate * weaponMult,
        0
    );
}

function updateIronPerSecond() {
    const display = document.getElementById("iron-per-second");
    display.textContent =  ironPerSecond().toFixed(1);
}

const anvil = document.getElementById("anvil");
anvil.addEventListener("click", () => {
  iron += hitPower * hitMult;
  updateIron();
  updateIronPerSecond();
});

const armorList = document.getElementById("armor-list");
//armor  should be a thing, but like in a shop form
function armorCost(item) {
  return Math.ceil(item.cost * 2 * 1.1 ** item.owned);
}

function updateArmorButton(item, btn) {
  btn.textContent = `${item.name} - ${armorCost(item)} iron (owned: ${item.owned})`;
}

for (const item of armorItems) {
  const listItem = document.createElement("li");

  const btn = document.createElement("button");
  updateArmorButton(item, btn);

  btn.addEventListener("click", () => {
    if (iron < armorCost(item)) {
      return;
    }

    iron -= armorCost(item);
    item.owned += 1;
    hitPower += item.bonus * 2;
    updateArmorButton(item, btn);
    updateIron();
    updateOwnedList();
  });

  listItem.appendChild(btn);
  armorList.appendChild(listItem);
}

setInterval(() => {
  for (const item of weaponItems) {
    iron += item.owned * item.rate * weaponMult;
  }
  updateIron();
  updateIronPerSecond();
}, 1000);

const weaponList = document.getElementById("weapons-list");

function weaponCost(item) {
  return Math.ceil(item.baseCost * 1.15 ** item.owned);
}

function updateWeaponButton(item, btn) {
  btn.textContent = `${item.name} - ${weaponCost(item)} iron (owned: ${item.owned})`;
}

for (const item of weaponItems) {
  const listItem = document.createElement("li");

  const btn = document.createElement("button");
  updateWeaponButton(item, btn);

  btn.addEventListener("click", () => {
    if (iron < weaponCost(item)) {
      return;
    }

    iron -= weaponCost(item);
    item.owned += 1;
    updateWeaponButton(item, btn);
    updateIron();
    updateOwnedList();
  });

  listItem.appendChild(btn);
  weaponList.appendChild(listItem);
}

const upgradeList = document.getElementById("upgrades-list");
//bruh add those upgrades
for (const item of upgradeItems) {
  const listItem = document.createElement("li");

  const btn = document.createElement("button");

  btn.textContent = `${item.name} - ${item.cost} iron`;
  btn.disabled = item.bought;

  btn.addEventListener("click", () => {
    if (item.bought || iron < item.cost) {
      return;
    }

    iron -= item.cost;
    item.bought = true;

    if (item.name === "Efficiency I") {
      weaponMult *= 2;
    } else if (item.name === "Fortune I") {
      hitMult *= 2;
    } else if (item.name === "Sharpness I") {
      hitPower += 5;
    }

    updateIron();
    btn.disabled = true;
    updateOwnedList();
  });

  listItem.appendChild(btn);
  upgradeList.appendChild(listItem);
}

const ownedList = document.getElementById("owned-list");
//SHoudln't there be a spot to see what you own?
function updateOwnedList() {
  ownedList.innerHTML = "";

  armorItems
    .filter((item) => item.owned > 0)
    .forEach((item) => {
      const li = document.createElement("li");
      li.textContent = `${item.name} - ${item.owned}`;
      ownedList.appendChild(li);
    });

  weaponItems
    .filter((item) => item.owned > 0)
    .forEach((item) => {
      const li = document.createElement("li");
      li.textContent = `${item.name} - ${item.owned}`;
      ownedList.appendChild(li);
    });

  upgradeItems
    .filter((item) => item.bought)
    .forEach((item) => {
      const li = document.createElement("li");
      li.textContent = item.name;
      ownedList.appendChild(li);
    });
}

updateOwnedList();