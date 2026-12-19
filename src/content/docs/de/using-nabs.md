---
title: Not Another Business System benutzen
description: Was der Workspace heute kann, wie ein Auftrag durchläuft, wie du mit dem Assistenten arbeitest und wo du die Administration findest.
locale: de
slug: using-nabs
translationKey: using-nabs
order: 7
audience: user
---

Über die Suche oben (**Strg K**) findest du **Artikel** nach Name oder **Artikelnr.**, öffnest einen Auftrag oder stellst dem Assistenten eine Frage. Für den direkten Weg wählst du in der linken Seitenleiste ein Modul und darunter einen Bereich. Auf dem Handy öffnest du das **Menü**. Der Browser-Tab zeigt die aktuelle Seite, etwa „Arbeitsbereich · NABS“.

Du siehst nur Module und Bereiche, die deine Rolle erlaubt.

## Die Startseite

Die Startseite (**Arbeitsbereich**) zeigt, was heute ansteht.

- **Heute** zählt, was Aufmerksamkeit braucht, zum Beispiel „Angebote, die in 7 Tagen ablaufen“ oder „Artikel zum Nachbestellen“. Jede Zeile führt zur passenden, gefilterten Liste. Ist nichts offen, steht dort „Gerade braucht nichts deine Aufmerksamkeit.“
- **Meine Aufgaben** listet die nächsten Schritte, die bei dir liegen, mit Termin und Hinweis auf überfällige. Ein Klick öffnet den Vorgang. Einen „Erledigt“-Knopf gibt es nicht: Sobald du den Schritt machst, verschwindet die Aufgabe.

Teilst du einen Bereich mit Kollegen, siehst du zusätzlich **Offen in meinem Bereich** mit **Übernehmen** und, eingeklappt, **Bei Kollegen**. Eine übernommene Aufgabe gibst du mit **An den Bereich zurückgeben** wieder ab.

Bist du nicht da, wähle im Kontomenü **Abwesend …** und dann **Abwesend melden**, optional mit dem letzten Abwesenheitstag. Der Menüpunkt erscheint, wenn du einen Bereich mit anderen teilst. Deine übernommenen Aufgaben sind dann wieder im Bereich offen. Mit **Ich bin zurück** beendest du die Abwesenheit. Administratoren können unter **Administration → Benutzer** auch andere abwesend melden.

## Wo du was findest

| Modul             | Bereiche                                                                                                        |
| ----------------- | --------------------------------------------------------------------------------------------------------------- |
| Arbeitsbereich    | Startseite mit **Heute** und **Meine Aufgaben**                                                                 |
| Auftragsdurchlauf | Alle offenen Kundenaufträge als Board, nach Stufe                                                               |
| Stammdaten        | Artikel, Artikelklassen, Geschäftspartner, Import                                                               |
| Vertrieb          | Angebote, Aufträge, Rechnungen                                                                                  |
| Fertigung         | Materialbedarf, Stücklisten-Explorer, Lagerfähige Fertigungsläufe                                               |
| Bestellungen      | Bestellungen, Lieferantenrechnungen, Nachbestellen, Neue Bestellung für das Lager                               |
| Finanzen          | Offene Posten, Export für den Steuerberater                                                                     |
| Lagerverwaltung   | Lagerverwaltung, [Wareneingänge](../goods-receipt/), Kanban-Nachschub, Bestand korrigieren, Bestand importieren |
| Dokumente         | Dokumente, Posteingang                                                                                          |
| Administration    | Siehe [unten](#administration)                                                                                  |

## Ein Auftrag von Anfang bis Ende

1. **Angebot:** Öffne unter **Vertrieb → Angebote** ein Angebot, prüfe Positionen und Preise und stelle es aus.
2. **Auftrag:** Wandle ein angenommenes Angebot in einen Auftrag um und bestätige ihn.
3. **Einkauf:** Prüfe im Auftrag, welche Mengen reserviert sind und was fehlt. Sieh die Einkaufsvorschläge je Lieferant durch und lege Entwürfe an. Das Ausstellen der Bestellung ist ein eigener Schritt.
4. **Wareneingang:** Vergleiche die Lieferung mit der Bestellung und buche die eingegangenen Mengen. Unter [Wareneingänge](../goods-receipt/) siehst du jede Buchung und den offenen Rest.
5. **Versand:** Versende die bereitstehenden Mengen. Gib bei Artikeln mit Seriennummernpflicht die Nummern beim Versand ein. Öffne den Lieferschein zur Sendung.
6. **Rechnung:** Wähle im Auftrag **Rechnung erstellen**, dann die zu berechnenden Lieferscheine, die USt. je Position und optional ein Zahlungsziel. Mit **Rechnung ausstellen** entsteht die Rechnung.
7. **Zahlung:** Öffne die Rechnung unter **Vertrieb → Rechnungen** und wähle **Zahlung erfassen**. Eine Teilzahlung lässt den Rest offen.

Auf der Rechnung findest du außerdem **PDF öffnen**, **E-Rechnung herunterladen (XML)** und **An Kunden senden**. Die Rechnungsliste filtert nach **Offen**, **Überfällig** und **Bezahlt**.

Im Datensatz bleiben Pfad und Prozessleiste (Angebot → Auftrag → Reservierung → Versand → Rechnung) oben sichtbar. Auf breiten Bildschirmen stehen die Arbeitsschritte neben dem Inhalt, auf schmalen darüber.

## Auftragsdurchlauf und Auftragsakte

**Auftragsdurchlauf** in der Seitenleiste zeigt alle offenen Kundenaufträge über die volle Breite, eine Spalte je Stufe, etwa Beschaffung, Versand oder Fakturierung. Gefährdete und blockierte Aufträge sind markiert und als Zahl oben gezählt. Du filterst nach **Liefertermin** und mit **Hängt bei** nach dem Bereich, bei dem es klemmt: **Vertrieb**, **Einkauf**, **Lager** oder **Finanzen**. Statt **Board** kannst du die **Liste** wählen.

Ein Klick auf eine Karte öffnet die **Auftragsakte**. Vom Auftrag aus kommst du mit **Auftragsakte öffnen** dorthin. Die Akte zeigt:

- die Prozessleiste und die **Verknüpften Vorgänge**, etwa Bestellungen und Wareneingänge,
- die **Chronik** mit allem, was passiert ist, die **Positionen** und die **Dokumente** zum Herunterladen,
- bei Problemen eine Karte **Termin gefährdet** oder **Blockiert** mit den Gründen und dem **Nächsten Schritt**, mit Link zum passenden Vorgang.

## Mail im Arbeitsschritt

Eingehende Mail landet bei dem Schritt, zu dem sie gehört. Die Listen Angebote, Aufträge, Bestellungen, Lieferantenrechnungen und Wareneingänge zeigen oben einen Block **Neu per Mail**. Angebot, Auftrag, Rechnung, Bestellung und Lieferantenrechnung haben einen Abschnitt **Mail** mit dem Gesprächsverlauf. Dort kannst du **Antworten**, eine Mail als **Erledigt** markieren, die **Priorität** setzen oder sie **Löschen**. Eine nicht zugeordnete Mail ordnest du mit **Zuordnen** einem Vorgang zu.

Mit **Vorbereiten** bereitet der Assistent den nächsten Schritt aus der Mail vor: aus einer Kundenanfrage einen Angebotsentwurf, aus einer Kundenbestellung den Auftrag zum Angebot, aus einer Lieferantenbestätigung die Termine an der Bestellung. Du prüfst den Vorschlag und bestätigst ihn. Alle Mails siehst du unter **Dokumente → Posteingang**.

## Lieferantenrechnungen prüfen

Unter **Bestellungen → Lieferantenrechnungen** lädst du mit **Rechnung hochladen** eine XML-E-Rechnung oder ein ZUGFeRD-PDF hoch. Eine E-Rechnung aus dem Posteingang übernimmst du mit **Als Lieferantenrechnung prüfen**. Die Rechnung wird mit der Bestellung und dem Wareneingang verglichen; Abweichungen bei Preis oder Menge sind Zeile für Zeile markiert.

Danach entscheidest du: **Freigeben**, mit Begründung **Beanstanden** oder später **Als bezahlt markieren**. Bei Abweichungen gibst du an, warum du sie akzeptierst. Gebucht wird nichts.

## Offene Posten und Export für den Steuerberater

**Finanzen → Offene Posten** zeigt unbezahlte Kundenrechnungen (**Forderungen**) und freigegebene, noch nicht bezahlte Lieferantenrechnungen (**Verbindlichkeiten**). Kacheln fassen die Beträge nach Tagen über Fälligkeit zusammen: **Nicht fällig**, **1–30 Tage**, **31–60 Tage**, **Über 60 Tage**. Ein Klick filtert die Liste.

Unter **Finanzen → Export für den Steuerberater** wählst du **Neuen Export erstellen**, den Zeitraum (etwa **Letzter Monat**) und Ausgangs- oder Eingangsrechnungen. Du bekommst einen Buchungsstapel (CSV) und ein ZIP mit allen Rechnungsbelegen. Wurde der Zeitraum schon exportiert, wählst du, ob nur neue Rechnungen oder alle noch einmal exportiert werden.

Not Another Business System führt keine Buchhaltung. Die Beträge kommen direkt aus den Rechnungen und Zahlungen; die Buchführung macht dein Steuerberater.

## Artikel, Preise und Seriennummern

Ein Artikel zeigt Dateien, Stückliste und unter **Preise und Lieferant** die Preise. Mit **Preise und Lieferant bearbeiten** und **Mengenpreis hinzufügen** legst du Preise nach Menge fest, also einen anderen Stückpreis ab einer Menge. In Angeboten und Aufträgen steht dann an der Position „Preis ab …“. Einkaufsvorschläge weisen darauf hin, wenn eine etwas größere Menge insgesamt günstiger ist.

Ausgelieferte Geräte findest du über ihre Seriennummer: Tippe sie in die Suche oder folge dem Link im Versand des Auftrags. Die Seite zeigt **Aktuell verbaut**, **Wie ausgeliefert** und **Service und Umbauten**. Mit **Service erfassen** trägst du eine Wartung oder einen Teiletausch ein. Am Artikel listet der Reiter **Ausgelieferte Maschinen**, in welchen Geräten er steckt.

## Mit dem Assistenten arbeiten

Das Eingabefeld oben auf jeder Seite nimmt Suchen und Fragen in deinen Worten an. **Strg+Enter** (Mac: **Cmd+Enter**) schickt den Text direkt an den Assistenten. Beispiele:

- „Was steht heute an?“
- „Was kommt morgen an?“
- „Überfällige Rechnungen“
- „Umsatz diesen Monat“
- „Top-Kunden“

Der Assistent antwortet mit einem kurzen Satz und einer kleinen Tabelle, nennt die verwendeten Datensätze und bietet Anschlussfragen an. Er sieht nur, was du sehen darfst. Soll sich etwas ändern, etwa eine Bestellung, bereitet er die Aktion vor und **du bestätigst** sie. Ohne einen Menschen ändert sich nichts. Alles geht auch ohne Assistent über die Seitenleiste.

## Administration

Administratoren finden diese Bereiche unter **Administration**:

| Bereich      | Was du dort tust                                                                                 |
| ------------ | ------------------------------------------------------------------------------------------------ |
| Benutzer     | Personen anlegen, Konten sperren, letzte Anmeldung sehen, Abwesenheit melden.                    |
| Rollen       | Eine Matrix, was jede Rolle darf. Berechtigungen, die mit einem Release neu sind, sind markiert. |
| Firmen       | Deine Berechtigungen je Firma und Organisation prüfen.                                           |
| Briefkopf    | Firmenname, Adresse und Logo für die PDFs.                                                       |
| E-Mail       | Postfächer für eingehende (IMAP) und ausgehende (SMTP) Mail, jeweils mit Zweck.                  |
| KI & Modelle | Das Modellprofil für Alltags- und Detailfragen wählen; Status und Budget sehen.                  |
| System       | Prüfungen und Releases ansehen. Mit Diagnose und Host-Agent ein Update mit Sicherung bestätigen. |

Der Release-Name in der Fußzeile, etwa `2026.12.19.4`, öffnet den Stand jedes Dienstes und was neu ist. Wie Updates und Sicherungen auf dem Server laufen: [Updates und Sicherungen](../updates-and-backups/).
