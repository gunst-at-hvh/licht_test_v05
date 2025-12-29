# Notfall-Licht Tutorial

```package
lichtsensor-events=github:gunst-at-hvh/pxt-lichtsensor-events
```

## Einführung @unplugged

In diesem Tutorial baust du ein **Notfall-Licht**, das automatisch angeht wenn es dunkel wird!

Der Calliope misst die Helligkeit mit dem **Lichtsensor** (oben links auf dem Gerät). Wenn es dunkel wird, leuchtet die LED-Matrix. Wenn es wieder hell wird, geht sie aus.

## Schritt 1: Referenzlicht einstellen

Zuerst müssen wir dem Calliope sagen, was "hell" bedeutet. Dafür messen wir das aktuelle Licht.

Ziehe den Block ``||lichtsensor:setze Referenzlicht||`` in den ``||basic:beim Start||`` Block.

```blocks
lichtsensor.setzeReferenzlicht(60)
```

## Schritt 2: Matrix einschalten bei Dunkelheit

Jetzt programmieren wir, was passieren soll wenn es dunkel wird.

Ziehe den Block ``||lichtsensor:wenn Licht dunkel||`` in den Arbeitsbereich.

Füge einen ``||basic:zeige LEDs||`` Block hinzu und male ein Muster (z.B. alle LEDs an).

```blocks
lichtsensor.setzeReferenzlicht(60)
lichtsensor.wennLichtWechselt(LichtZustand.Dunkel, function () {
    basic.showLeds(`
        # # # # #
        # # # # #
        # # # # #
        # # # # #
        # # # # #
        `)
})
```

```validation.global
# BlocksExistValidator
* Enabled: true
```

## Schritt 3: Matrix ausschalten bei Helligkeit

Was soll passieren wenn es wieder hell wird? Die Matrix soll ausgehen!

Ziehe einen weiteren Block ``||lichtsensor:wenn Licht hell||`` in den Arbeitsbereich.

Füge einen ``||basic:zeige LEDs||`` Block hinzu mit einem **leeren Muster** (alle Punkte aus).

Füge auch den Block ``||basic:lösche RGB LED||`` hinzu.

```blocks
lichtsensor.setzeReferenzlicht(60)
lichtsensor.wennLichtWechselt(LichtZustand.Dunkel, function () {
    basic.showLeds(`
        # # # # #
        # # # # #
        # # # # #
        # # # # #
        # # # # #
        `)
})
// @validate-exists
lichtsensor.wennLichtWechselt(LichtZustand.Hell, function () {
    basic.showLeds(`
        . . . . .
        . . . . .
        . . . . .
        . . . . .
        . . . . .
        `)
    basic.turnRgbLedOff()
})
```

## Schritt 4: Testen @unplugged

**Teste dein Programm!**

1. Lade das Programm auf den Calliope
2. Decke den **Lichtsensor** ab (oben links, neben dem Mikrofon)
3. → Die Matrix sollte angehen! ✅
4. Nimm die Hand weg
5. → Die Matrix sollte ausgehen! ✅

💡 **Tipp:** Decke nur den Sensor ab, nicht die ganze Matrix!

## Schritt 5: RGB-LED hinzufügen

Machen wir das Notfall-Licht bunter! Füge im ``||lichtsensor:wenn Licht dunkel||`` Block den ``||basic:setze LED Farbe||`` hinzu.

Wähle **Rot** für Alarm!

```blocks
lichtsensor.setzeReferenzlicht(60)
// @validate-exists
lichtsensor.wennLichtWechselt(LichtZustand.Dunkel, function () {
    basic.showLeds(`
        # # # # #
        # # # # #
        # # # # #
        # # # # #
        # # # # #
        `)
    basic.setLedColor(0xff0000)
})
lichtsensor.wennLichtWechselt(LichtZustand.Hell, function () {
    basic.showLeds(`
        . . . . .
        . . . . .
        . . . . .
        . . . . .
        . . . . .
        `)
    basic.turnRgbLedOff()
})
```

## Schritt 6: Verschiedene Symbole

Statt allen LEDs kannst du auch Symbole zeigen!

Ersetze ``||basic:zeige LEDs||`` durch ``||basic:zeige Symbol||`` und wähle z.B. ein Herz.

```blocks
lichtsensor.setzeReferenzlicht(60)
// @validate-exists
lichtsensor.wennLichtWechselt(LichtZustand.Dunkel, function () {
    basic.showIcon(IconNames.Heart)
    basic.setLedColor(0xff0000)
})
lichtsensor.wennLichtWechselt(LichtZustand.Hell, function () {
    basic.showLeds(`
        . . . . .
        . . . . .
        . . . . .
        . . . . .
        . . . . .
        `)
    basic.turnRgbLedOff()
})
```

```validation.local
# BlocksExistValidator
* Enabled: false
```

## Schritt 7: Blink-Sequenz (Differenzierung) @unplugged

**Für Fortgeschrittene:** Du kannst eine längere Blink-Sequenz programmieren!

Nutze dafür eine ``||loops:wiederhole||`` Schleife und verschiedene Symbole.

⚠️ **Wichtig:** Die Sequenz läuft erst zu Ende, bevor der Calliope auf Hell reagiert!

## Schritt 8: Blink-Sequenz programmieren

Füge eine ``||loops:wiederhole 2 mal||`` Schleife in den Dunkel-Block ein.

Zeige abwechselnd verschiedene Symbole mit kurzen Pausen.

```blocks
lichtsensor.setzeReferenzlicht(60)
lichtsensor.wennLichtWechselt(LichtZustand.Dunkel, function () {
    for (let index = 0; index < 2; index++) {
        basic.showIcon(IconNames.Heart)
        basic.setLedColor(0xff0000)
        basic.pause(100)
        basic.showIcon(IconNames.SmallHeart)
        basic.setLedColor(0x00ff00)
        basic.pause(100)
    }
})
lichtsensor.wennLichtWechselt(LichtZustand.Hell, function () {
    basic.showLeds(`
        . . . . .
        . . . . .
        . . . . .
        . . . . .
        . . . . .
        `)
    basic.turnRgbLedOff()
})
```

## Schritt 9: Kalibrierung mit Knopf B

Manchmal ändert sich die Helligkeit im Raum. Mit Knopf B kannst du das Referenzlicht neu messen!

Füge einen ``||input:wenn Knopf B gedrückt||`` Block hinzu.

Darin: ``||lichtsensor:setze Referenzlicht||`` mit ``||lichtsensor:Lichtwert||``.

Zeige danach ein Häkchen als Bestätigung.

```template
input.onButtonPressed(Button.A, function () {
    basic.showNumber(lichtsensor.lichtwert())
})
```

```blocks
input.onButtonPressed(Button.A, function () {
    basic.showNumber(lichtsensor.lichtwert())
})
input.onButtonPressed(Button.B, function () {
    lichtsensor.setzeReferenzlicht(lichtsensor.lichtwert())
    basic.showIcon(IconNames.Yes)
})
lichtsensor.setzeReferenzlicht(60)
lichtsensor.wennLichtWechselt(LichtZustand.Dunkel, function () {
    for (let index = 0; index < 2; index++) {
        basic.showIcon(IconNames.Heart)
        basic.setLedColor(0xff0000)
        basic.pause(100)
        basic.showIcon(IconNames.SmallHeart)
        basic.setLedColor(0x00ff00)
        basic.pause(100)
    }
})
lichtsensor.wennLichtWechselt(LichtZustand.Hell, function () {
    basic.showLeds(`
        . . . . .
        . . . . .
        . . . . .
        . . . . .
        . . . . .
        `)
    basic.turnRgbLedOff()
})
```

## Fertig! @unplugged

🎉 **Glückwunsch!** Dein Notfall-Licht ist fertig!

**Was du gelernt hast:**
- ✅ Lichtsensor verwenden
- ✅ Event-Handler programmieren
- ✅ RGB-LED steuern
- ✅ Schleifen für Sequenzen
- ✅ Dynamische Kalibrierung

**Teste es:**
- Licht aus → Notfall-Licht geht an! 💡
- Licht an → Notfall-Licht geht aus! ✅

<script src="https://makecode.com/gh-pages-embed.js"></script>
<script>makeCodeRender("{{ site.makecode.home_url }}", "{{ site.github.owner_name }}/{{ site.github.repository_name }}");</script>