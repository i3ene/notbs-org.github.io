---
title: Ein KI-Modell anbinden
description: Was der Assistent ohne Modell kann und wie du ein lokales oder entferntes Modell über das eingebaute Modell-Gateway anbindest.
locale: de
slug: ai-model
translationKey: ai-model
order: 3
---

Registry erreicht das **Modell-Gateway** über TLS mit einem von `nabsctl init` erzeugten Schlüssel. Der Browser braucht keinen Anbieterschlüssel.

## Ohne KI: der Standard

Ohne eigenen KI-Anbieter läuft kein Modell. Auf freie Fragen sagt der Assistent, dass die Modellassistenz aus ist, und nennt Beispiele, die trotzdem gehen: feste Fragen wie „Welche Angebote sind offen?“, Aufträge wie „Auftrag 42 versenden“ und Dateien mit klar beschrifteten Angaben, etwa eine Kundenanfrage mit „4 x SPR-2001“. Auch Stunden aus früheren Kalkulationen schlägt er ohne Modell vor.

Alles andere funktioniert ebenfalls: Datensuche und direkte Navigation, Mails werden nach Regeln einsortiert, und die Dokumentsuche ordnet nach Stichworten.

Diese Seite betrifft den Assistenten im Workspace. Ein KI-Programm, das jemand über MCP anbindet, nutzt sein eigenes Modell: [Dein eigenes KI-Programm anbinden](../using-nabs/#dein-eigenes-ki-programm-anbinden).

Das deterministische Testmodell früherer Releases läuft nur noch, wenn du es für Tests und Entwicklung ausdrücklich wählst (`NABS_MODEL_GATEWAY_CONFIG=./infrastructure/local-services/models.mock.yaml`). Installationen, die es bisher standardmäßig nutzten, verlieren es beim nächsten `nabsctl update`; das wird einmal gemeldet.

Mit Coolify oder Portainer läuft kein Modell; für einen eigenen KI-Anbieter installierst du vorerst mit `nabsctl`.

## Ein Modell anbinden

Das Gateway spricht mit einem kompatiblen Endpunkt für Chat-Anfragen: einem Anbieter im Internet oder einem Modellserver in deinem eigenen Netz. Not Another Business System nutzt vier Modellrouten; du legst fest, welches deiner Modelle jede bedient:

| Route       | Wofür                                                                                                       |
| ----------- | ----------------------------------------------------------------------------------------------------------- |
| `assistant` | Der Assistent im Workspace                                                                                  |
| `reasoning` | Längere Schlussfolgerungen des Assistenten                                                                  |
| `fast`      | Mail-Analyse in Documents: Art, Priorität, eine Zeile Zusammenfassung. Ein kleines, günstiges Modell reicht |
| `embedding` | Suche nach Bedeutung in Documents. Optional: ohne sie ordnet die Suche nach Stichworten                     |

1. **Kopiere die Beispielkonfiguration** in das Deployment-Verzeichnis, das Git ignoriert:

   ```sh
   cp infrastructure/local-services/models.provider.example.yaml .nabs/models.yaml
   chmod 644 .nabs/models.yaml
   ```

2. **Bearbeite `.nabs/models.yaml`.** Setze in jedem Eintrag `model` auf deine Modell-ID mit dem Präfix aus der Vorlage und `api_base` auf deinen Endpunkt, zum Beispiel `https://llm.example.com/v1`. Lass die Werte von `model_name` stehen: Der Assistent fragt unter diesen Namen an. Schreib den Schlüssel nie in diese Datei.

   Für einen Modellserver in deinem Netz nimmst du seine Adresse, zum Beispiel `http://192.0.2.10:8000/v1`. Das Gateway läuft in einem Container: Ein Server auf demselben Rechner muss auf einer Adresse lauschen, die Container erreichen, nicht nur auf `127.0.0.1`.

   Für `assistant` und `reasoning` wählst du Modelle, die mindestens 32.768 Token Eingabe annehmen. Nimmt deins weniger, senkst du `max_input_tokens` hier und in `workspace-models.json` (Schritt 5).

3. **Leg den Schlüssel in einer Datei ab.** Erstelle `.nabs/model-provider.key` mit einem Texteditor und schreib nur den Schlüssel hinein, damit er nicht in deiner Shell-History landet. Braucht dein Server keinen Schlüssel, schreib einen beliebigen Platzhalter. Dann:

   ```sh
   chmod 644 .nabs/model-provider.key
   ```

   Die Container lesen diese Dateien als anderer Benutzer, deshalb `0644`. Das Verzeichnis `.nabs/` selbst bleibt privat (`0700`).

4. **Verweise den Stack auf beide Dateien und erlaube ausgehenden Verkehr.** Ergänze in `.nabs/stack/compose.env`, mit absoluten Pfaden:

   ```sh
   NABS_MODEL_GATEWAY_CONFIG=/srv/platform/.nabs/models.yaml
   NABS_MODEL_PROVIDER_KEY_FILE=/srv/platform/.nabs/model-provider.key
   NABS_MODEL_EGRESS_INTERNAL=false
   ```

5. **Starte den Stack**, mit deinen üblichen Optionen:

   ```sh
   nabsctl up
   ```

   `nabsctl` startet jetzt das Modell-Gateway und ergänzt die Modelleinstellungen in `.nabs/stack/workspace-models.json`.

6. **Trage dort Preise und Budget ein**, unter `cost` je Route, in Mikro-Euro pro Million Token. `budget.monthly_limit_micro_eur` legt das Monatsbudget fest (`20000000` sind 20 EUR); `calls_per_minute` begrenzt die Anfragerate. Starte dann `nabsctl up` noch einmal.

Fragen und die Geschäftsdaten, die zur Antwort nötig sind, gehen an das eingerichtete Modell. Wähle einen Anbieter, der deine Datenschutzanforderungen erfüllt, oder einen Server im eigenen Netz. Die Gateway-Konfiguration schaltet das Protokollieren von Nachrichten, Telemetrie und Caching ab.

Hast du mehrere Firmen, nutzt zunächst nur die Firma der Installation das Modell. Trage die IDs weiterer Firmen in `workspace-models.json` unter `model.scope.organizations` ein und starte `nabsctl up`. Alle eingetragenen Firmen teilen sich das Monatsbudget; Daten, Rechte und Gespräche bleiben je Firma getrennt.

Um das Modell wieder auszuschalten, entferne die drei Zeilen aus `compose.env` und starte `nabsctl up`.

Weiter: [Dokumentenspeicher](../documents-storage/).
