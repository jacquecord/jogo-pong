input.onButtonPressed(Button.A, function () {
    if (RAQUETE2.get(LedSpriteProperty.X) > 0) {
        RAQUETE1.move(-1)
        RAQUETE2.move(-1)
    }
    basic.clearScreen()
})
input.onButtonPressed(Button.B, function () {
    if (RAQUETE1.get(LedSpriteProperty.X) < 4) {
        RAQUETE1.move(1)
        RAQUETE2.move(1)
    }
    basic.clearScreen()
})
let RAQUETE2: game.LedSprite = null
let RAQUETE1: game.LedSprite = null
let TEMPO = 500
let PONTOS = 0
let DIRECAO = [135, 180, 225]
let BOLA = game.createSprite(randint(0, 4), 0)
BOLA.turn(Direction.Right, 90)
RAQUETE1 = game.createSprite(2, 4)
RAQUETE2 = game.createSprite(1, 4)
basic.forever(function () {
    BOLA.move(1)
    if (BOLA.isTouching(RAQUETE1) || BOLA.isTouching(RAQUETE2)) {
        BOLA.turn(Direction.Right, DIRECAO._pickRandom())
        TEMPO += -10
        game.addScore(1)
    } else {
        basic.pause(TEMPO)
    }
    if (BOLA.get(LedSpriteProperty.Y) == 4 && (!(BOLA.isTouching(RAQUETE1)) && !(BOLA.isTouching(RAQUETE2)))) {
        game.gameOver()
    }
    BOLA.ifOnEdgeBounce()
})
