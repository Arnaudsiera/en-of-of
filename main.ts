let getal = 0
basic.forever(function () {
    if (Kitronik_Game_Controller.buttonIsPressed(Kitronik_Game_Controller.ControllerButtonPins.Left) && Kitronik_Game_Controller.buttonIsPressed(Kitronik_Game_Controller.ControllerButtonPins.Right)) {
        getal = 1
    } else {
        getal = 0
    }
})
basic.forever(function () {
    basic.showNumber(getal)
})
