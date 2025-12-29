lichtsensor.wennLichtWechselt(LichtZustand.Dunkel, function () {
    basic.showNumber(lichtsensor.lichtwert())
    for (let index = 0; index < 4; index++) {
        basic.showIcon(IconNames.Heart)
        basic.showIcon(IconNames.SmallHeart)
    }
    music.play(music.tonePlayable(262, music.beat(BeatFraction.Sixteenth)), music.PlaybackMode.UntilDone)
})
input.onButtonEvent(Button.A, input.buttonEventClick(), function () {
    basic.showNumber(lichtsensor.lichtwert())
})
input.onButtonEvent(Button.B, input.buttonEventClick(), function () {
    lichtsensor.setzeReferenzlicht(lichtsensor.lichtwert())
})
lichtsensor.wennLichtWechselt(LichtZustand.Hell, function () {
    basic.showNumber(lichtsensor.lichtwert())
    basic.showLeds(`
        . . . . .
        . . . . .
        . . # . .
        . . . . .
        . . . . .
        `)
})
basic.showLeds(`
    # . . . #
    . . . . .
    . . . . .
    . . . . .
    # . . . #
    `)
basic.forever(function () {
	
})
