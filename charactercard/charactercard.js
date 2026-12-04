const character = {
  name: "Snortleblat",
  class: "Gator",
  level: 1,
  health: 100,
  image: "snortleblat.webp",
  alt: "gatoraid",
  attacked: function () {
    // 1. subtract 20 from this.health
    this.health -= 20;

    // 2. if health is 0 or less, the character is dead
    if (this.health <= 0) {
      this.health = 0; // never show negative health
      alert(`${this.name} has died!`);
    }
  },
  levelUp: function () {
    this.level += 1;
  },
};

function drawCharacter(character) {
  const characterCard = `
        <section class="card">
            <img class="image" src="${character.image}" alt="${character.alt}">
            <h2 class="name">${character.name}</h2>
            <div class="stats">
              <p>Class: ${character.class}</p>
              <p>Level: ${character.level}</p>
              <p>Health: ${character.health}</p>
            </div>
            <div class="buttons">
              <button id="attacked">Attacked</button>
              <button id="levelUp">Level Up</button>
            </div>
        </section>
        `;
  document.querySelector("body").innerHTML = characterCard;

  document.querySelector("#attacked").addEventListener("click", function () {
    character.attacked();
    drawCharacter(character);
  });

  document.querySelector("#levelUp").addEventListener("click", function () {
    character.levelUp();
    drawCharacter(character);
  });
}

drawCharacter(character);
