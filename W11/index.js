//1 set up hgame board
const character = {
  image: new Image(),
  x: 10,
  y: 450,
  velocityY: 0,
};

let gravity = 1;

let canavs = document.querySelector("canvas");
canavs.width = 800;
canavs.height = 500;

// puts character on the canvas
let context = canavs.getContext("2d");

character.image.src = "mc_bread.jpg";
character.image.onload = function () {
  context.drawImage(character.image, character.x, character.y, 50, 50);
};

// 2 game loop
//run the update functio every 30 milliseconds
setInterval(update, 30);

function update() {
  //redraw / update the character to a new position
  //reset game screen
  context.clearRect(0, 0, 800, 500);
  character.velocityY += gravity;

  character.y = Math.min(character.y + character.velocityY, 450);
  context.drawImage(character.image, character.x, character.y, 50, 50);
}

// 3 helper functions

document.addEventListener("keydown", (e) => {
  if (e.code == "Space") {
    //then jump
    character.velocityY = -10;
  }
});
