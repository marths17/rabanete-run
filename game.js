
/*  =========================================================================
    ------------------------- JS: DO ZERO AO JOGO! --------------------------
    =========================================================================  */
//Martim Santos

Game.createGame();
Game.createBackground("stars");



/*  ------------------------  DECLARE VARIABLES  ------------------------  */

let player;
let coin;
let enemy;
let enemy2
let enemy3
let xSpeed
let ySpeed
let sprites
let items
let fruits
let pineapple




/*  ------------------------  START FUNCTION  ------------------------  */

let start = function () {
  player = Draw.image("sprites/characters/radish/idle", { position: "center" });
  player.lives = 3



  coin = Draw.image("sprites/items/fruits/pineapple", { position: "random" })
  enemy = Draw.image("sprites/characters/skull/left", { x: 500, y: 320 })
  enemy.speedX = 2;
  enemy.speedY = 2;
  enemy2 = Draw.image("sprites/characters/skull/left", { x: 100, y: 70 })
  enemy2.speedX = 6;
  enemy2.speedY = 6;
  enemy3 = Draw.image("sprites/characters/skull/left", { x: 240, y: 500 })
  enemy3.speedX = 4;
  enemy3.speedY = 4;
  player.move = function (x, y) {

    if (player.staysOnScreenX(player.x + x)) {
      player.x = player.x + x

    } if (player.staysOnScreenY(player.y + y)) {
      player.y = player.y + y
    }
  };



}


/*  -------------------------------------------------------------------  */



/*  ------------------------  YOUR FUNCTIONS  ------------------------  */


let catchCoin = function () {
  if (player.isTouching(coin)) {
    player.addScore(1)
    coin.getNewPosition();


    if (player.score === 3) {
      enemy.speedX = enemy.speedX * 1.1;
      enemy.speedY = enemy.speedY * 1.1;
      enemy2.speedX = enemy2.speedX * 1.1;
      enemy2.speedY = enemy2.speedY * 1.1;
      enemy3.speedX = enemy3.speedX * 1.1;
      enemy3.speedY = enemy3.speedY * 1.1;
    }


    if (player.score === 6) {
      enemy.speedX = enemy.speedX * 1.1;
      enemy.speedY = enemy.speedY * 1.1;
      enemy2.speedX = enemy2.speedX * 1.1;
      enemy2.speedY = enemy2.speedY * 1.1;
      enemy3.speedX = enemy3.speedX * 1.1;
      enemy3.speedY = enemy3.speedY * 1.1;
    }

    if (player.score === 9) {
      enemy.speedX = enemy.speedX * 1.1;
      enemy.speedY = enemy.speedY * 1.1;
      enemy2.speedX = enemy2.speedX * 1.1;
      enemy2.speedY = enemy2.speedY * 1.1;
      enemy3.speedX = enemy3.speedX * 1.1;
      enemy3.speedY = enemy3.speedY * 1.1;
    }
    if (player.score === 12) {
      enemy.speedX = enemy.speedX * 1.1;
      enemy.speedY = enemy.speedY * 1.1;
      enemy2.speedX = enemy2.speedX * 1.1;
      enemy2.speedY = enemy2.speedY * 1.1;
      enemy3.speedX = enemy3.speedX * 1.1;
      enemy3.speedY = enemy3.speedY * 1.1;
    }
    if (player.score === 15) {
      enemy.speedX = enemy.speedX * 1.1;
      enemy.speedY = enemy.speedY * 1.1;
      enemy2.speedX = enemy2.speedX * 1.1;
      enemy2.speedY = enemy2.speedY * 1.1;
      enemy3.speedX = enemy3.speedX * 1.1;
      enemy3.speedY = enemy3.speedY * 1.1;
    }
    if (player.score === 18) {
      enemy.speedX = enemy.speedX * 1.1;
      enemy.speedY = enemy.speedY * 1.1;
      enemy2.speedX = enemy2.speedX * 1.1;
      enemy2.speedY = enemy2.speedY * 1.1;
      enemy3.speedX = enemy3.speedX * 1.1;
      enemy3.speedY = enemy3.speedY * 1.1;
    }
    if (player.score === 21) {
      enemy.speedX = enemy.speedX * 1.1;
      enemy.speedY = enemy.speedY * 1.1;
      enemy2.speedX = enemy2.speedX * 1.1;
      enemy2.speedY = enemy2.speedY * 1.1;
      enemy3.speedX = enemy3.speedX * 1.1;
      enemy3.speedY = enemy3.speedY * 1.1;
    }
    if (player.score === 24) {
      enemy.speedX = enemy.speedX * 1.1;
      enemy.speedY = enemy.speedY * 1.1;
      enemy2.speedX = enemy2.speedX * 1.1;
      enemy2.speedY = enemy2.speedY * 1.1;
      enemy3.speedX = enemy3.speedX * 1.1;
      enemy3.speedY = enemy3.speedY * 1.1;
    }
    if (player.score === 27) {
      enemy.speedX = enemy.speedX * 1.1;
      enemy.speedY = enemy.speedY * 1.1;
      enemy2.speedX = enemy2.speedX * 1.1;
      enemy2.speedY = enemy2.speedY * 1.1;
      enemy3.speedX = enemy3.speedX * 1.1;
      enemy3.speedY = enemy3.speedY * 1.1;
    }
    if (player.score === 30) {
      enemy.speedX = enemy.speedX * 1.1;
      enemy.speedY = enemy.speedY * 1.1;
      enemy2.speedX = enemy2.speedX * 1.1;
      enemy2.speedY = enemy2.speedY * 1.1;
      enemy3.speedX = enemy3.speedX * 1.1;
      enemy3.speedY = enemy3.speedY * 1.1;
    }
    if (player.score === 33) {
      enemy.speedX = enemy.speedX * 1.1;
      enemy.speedY = enemy.speedY * 1.1;
      enemy2.speedX = enemy2.speedX * 1.1;
      enemy2.speedY = enemy2.speedY * 1.1;
      enemy3.speedX = enemy3.speedX * 1.1;
      enemy3.speedY = enemy3.speedY * 1.1;
    }
    if (player.score === 36) {
      enemy.speedX = enemy.speedX * 1.1;
      enemy.speedY = enemy.speedY * 1.1;
      enemy2.speedX = enemy2.speedX * 1.1;
      enemy2.speedY = enemy2.speedY * 1.1;
      enemy3.speedX = enemy3.speedX * 1.1;
      enemy3.speedY = enemy3.speedY * 1.1;
    }
    if (player.score === 39) {
      enemy.speedX = enemy.speedX * 1.1;
      enemy.speedY = enemy.speedY * 1.1;
      enemy2.speedX = enemy2.speedX * 1.1;
      enemy2.speedY = enemy2.speedY * 1.1;
      enemy3.speedX = enemy3.speedX * 1.1;
      enemy3.speedY = enemy3.speedY * 1.1;
    } if (player.score === 42) {
      enemy.speedX = enemy.speedX * 1.1;
      enemy.speedY = enemy.speedY * 1.1;
      enemy2.speedX = enemy2.speedX * 1.1;
      enemy2.speedY = enemy2.speedY * 1.1;
      enemy3.speedX = enemy3.speedX * 1.1;
      enemy3.speedY = enemy3.speedY * 1.1;
    } if (player.score === 45) {
      enemy.speedX = enemy.speedX * 1.1;
      enemy.speedY = enemy.speedY * 1.1;
      enemy2.speedX = enemy2.speedX * 1.1;
      enemy2.speedY = enemy2.speedY * 1.1;
      enemy3.speedX = enemy3.speedX * 1.1;
      enemy3.speedY = enemy3.speedY * 1.1;
    } if (player.score === 48) {
      enemy.speedX = enemy.speedX * 1.1;
      enemy.speedY = enemy.speedY * 1.1;
      enemy2.speedX = enemy2.speedX * 1.1;
      enemy2.speedY = enemy2.speedY * 1.1;
      enemy3.speedX = enemy3.speedX * 1.1;
      enemy3.speedY = enemy3.speedY * 1.1;
    }





  }


}



let bounceEnemy = function () {

  if (enemy.isOnWallX(enemy.x + enemy.speedX)) {
    enemy.speedX = -enemy.speedX;
  }

  if (enemy.isOnWallY(enemy.y + enemy.speedY)) {
    enemy.speedY = -enemy.speedY;
  }
  if (enemy2.isOnWallX(enemy2.x + enemy2.speedX)) {
    enemy2.speedX = -enemy2.speedX;
  }

  if (enemy2.isOnWallY(enemy2.y + enemy2.speedY)) {
    enemy2.speedY = -enemy2.speedY;
  }
  if (enemy3.isOnWallX(enemy3.x + enemy3.speedX)) {
    enemy3.speedX = -enemy3.speedX;
  }

  if (enemy3.isOnWallY(enemy3.y + enemy3.speedY)) {
    enemy3.speedY = -enemy3.speedY;
  }
}




let touchEnemy = function () {

  if (player.lives < 1) {
    Game.gameOver("GAME OVER");
  }



  if (!player.isBlinking()) {

    if (player.isTouching(enemy)) {
      player.blink(1000);
      player.loseLife();


    }
  } else {
    player.animate("sprites/characters/radish/hit")
  }


  if (!player.isBlinking()) {

    if (player.isTouching(enemy2)) {
      player.blink(1000);
      player.loseLife();


    }
  } else {
    player.animate("sprites/characters/radish/hit")
  }

  if (!player.isBlinking()) {

    if (player.isTouching(enemy3)) {
      player.blink(1000);
      player.loseLife();


    }
  } else {
    player.animate("sprites/characters/radish/hit")
  }
}



/*  -------------------------------------------------------------------  */




/*  ------------------------  RUN FUNCTION  ------------------------  */
let run = function () {
  bounceEnemy();
  catchCoin();
  touchEnemy();




}

  ;



/*  -------------------------------------------------------------------  */




/*  -------------------------  CALL FUNCTIONS  --------------------------  */

Keyboard.onHold({
  a: function () {
    player.flipX = false;

    player.animate("sprites/characters/radish/left")
    player.move(-10, 0)
  },
  d: function () {
    player.flipX = true;
    player.animate("sprites/characters/radish/left")
    player.move(10, 0)
  },
  w: function () {
    player.move(0, -10)
  },
  s: function () {
    player.move(0, 10)
  },
  enter: function () {
    Game.restart();
  }

})






/*  ------------------------- DONT CHANGE THIS ------------------------  */
Game.startGame(start);
Game.onUpdate(run);