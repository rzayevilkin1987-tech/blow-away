let terası = 0
let terane = 0
basic.showIcon(IconNames.Ghost)
basic.forever(function () {
    for (let index = 0; index < 4; index++) {
        if (input.soundLevel() > 128) {
            terane = randint(0, 4)
            terası = randint(0, 4)
        }
        if (led.point(terası, terane)) {
            led.unplot(terası, terane)
            led.plot(terası + 1, terane)
        }
    }
})
