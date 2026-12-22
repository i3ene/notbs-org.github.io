---
title: Kalkulieren und Angebote schreiben
description: Ein Angebot intern aus Material, Stunden und Kosten kalkulieren, daraus das Kundenangebot erzeugen und Änderungen als neue Version ausgeben.
locale: de
slug: calculate-and-quote
translationKey: calculate-and-quote
order: 12
audience: user
---

Ein Angebot kannst du direkt schreiben, mit Artikeln, Dienstleistungen und freien Positionen. Oder du rechnest den Preis erst aus. Kurzes Video dazu: [Kalkulieren und Angebot erstellen](/demos/#video-calculation).

## Kalkulieren

Kalkulationen haben eine eigene Berechtigung. Wer sie nicht hat, sieht weder Stunden noch Kosten, Aufschlag oder Marge.

1. Öffne **Vertrieb → Kalkulationen** und wähle **Neue Kalkulation**. Ein Kunde ist dafür noch nicht nötig.
2. Lege mit **Paket hinzufügen** an, was der Kunde bekommt, zum Beispiel „Greifer und Werkzeugwechsel“. Jedes Paket wird eine Position im Angebot.
3. Füge im Paket **Material, Arbeit oder Kosten** hinzu. Material kann von einem Artikel oder aus einer Stückliste kommen, auch aus einem Entwurf. Dienstleistungsartikel bringen ihre Stundensätze mit.
4. Kosten für das ganze Projekt, etwa Projektleitung oder Reise, trägst du unter **Projektweite Kosten** ein. Sie werden nach Stunden oder nach Wert auf die Pakete verteilt.
5. Unter **Vom Einkauf zum Preis** siehst du, wie aus Material, Aufschlag, Arbeit und Reserve der Preis entsteht. Dort änderst du **Materialaufschlag**, **Reserve** und **Rundung je Paket**. Nach dem Speichern sind Preis und **Marge** neu berechnet.

Fehlt noch eine Menge oder ein Preis, steht es dabei. Haben sich Einkaufspreise seit der letzten Berechnung geändert, wählst du **Neu berechnen** oder **Preise behalten**.

Aus früheren Kalkulationen schlägt der Assistent fehlende Posten und Stunden vor und nennt das Angebot, aus dem sie stammen. Das geht auch ohne KI-Modell. Pakete aus einer Kundenanfrage oder Texte vorschlagen kann er nur, wenn ein [Modell angebunden](../ai-model/) ist.

## Das Angebot erzeugen

**Angebot erzeugen** übernimmt die Pakete, Texte und Preise. Unter **Angebot für den Kunden** siehst du genau das, was der Kunde sieht. Die Kalkulation bleibt intern: Sie steht nicht im Angebot und nicht im PDF für den Kunden. Für dich gibt es das **Interne PDF**.

Den Kunden brauchst du spätestens beim Ausgeben. **Angebot ausgeben** fragt nach der Gültigkeit und vergibt die Nummer. An den Kunden geht dabei nichts; das PDF verschickst du mit **An Kunden senden** oder selbst.

## Positionen und Texte

- **Artikel** findest du beim Tippen nach Name oder Nummer. Statt des Katalogpreises kannst du einen eigenen Preis eintragen.
- **Dienstleistungen** rechnest du nach Stunden oder pauschal ab, je nachdem, wie der Artikel angelegt ist.
- **Freie Positionen** brauchen keinen Artikel, nur Bezeichnung und Preis.
- Mit **Text hinzufügen** beschreibst du eine Position: Absätze, fett, kursiv und Listen. Du kannst den **Verkaufstext des Artikels** oder einen deiner letzten Texte übernehmen. Der Text steht auch in Auftrag und Rechnung.
- Rabatte gibt es je Position und für das ganze Angebot.

## Der Kunde will etwas anderes

Wähle im ausgegebenen Angebot **Neue Version beginnen**. Version 2 startet als Kopie unter derselben Nummer. Version 1 gilt weiter, bis du Version 2 ausgibst. Danach kann der Kunde nur noch Version 2 annehmen; Version 1 bleibt lesbar.

Unter **Versionen** siehst du, was sich zwischen zwei Versionen geändert hat, und öffnest das PDF jeder Version. Wer Kalkulationen lesen darf, sieht dort auch die internen Gründe.

## Auftrag ohne Angebot

Nicht jeder Auftrag beginnt mit einem Angebot. Unter **Vertrieb → Aufträge** legst du einen Auftrag direkt an: mit Artikeln, Dienstleistungen, freien Positionen, eigenen Preisen, Rabatten und Liefertermin.

Dienstleistungen meldest du im Auftrag mit **Als erledigt markieren**. Danach kannst du sie berechnen, auch ohne Lieferschein.

Weiter: [Mit dem Workspace arbeiten](../using-nabs/).
