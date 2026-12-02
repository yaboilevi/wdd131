const card = {};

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
};

function drawCharacter(character) {
  const characterCard = `
        <section class="card">
            <img class="image" src="${character.image}" alt="${character.alt}">
            <a class="name" src="${character.class}">
            <div class="stats" src="${character.class}">
                
        </section>
        `;
  document.querySelector("body").innerHTML += characterCard;
}

drawCharacter(character);
