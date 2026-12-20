---
title: Coolify und Portainer
description: Not Another Business System aus dem Git-Repository in Coolify oder Portainer Community Edition bereitstellen, ohne nabsctl auf dem Server.
locale: de
slug: coolify-portainer
translationKey: coolify-portainer
order: 11
---

> **Frühe Entwicklung.** Es gibt noch kein Produktionsrelease. Nutze nur synthetische Daten.

Wenn du schon Coolify oder Portainer betreibst, stellst du Not Another Business System direkt aus dem [Platform-Repository](https://github.com/notbs-org/platform) bereit. Auf dem Server musst du sonst nichts installieren. [nabsctl](../install/) bleibt der empfohlene Weg: Nur damit gibt es Backups mit einem Befehl, geführte Updates, Demodaten und das Betriebspanel.

| Einstellung   | Wert                                                                          |
| ------------- | ----------------------------------------------------------------------------- |
| Repository    | `https://github.com/notbs-org/platform`                                       |
| Referenz      | Das neueste [Release-Tag](https://github.com/notbs-org/platform/releases)     |
| Compose-Datei | `deploy/compose.yaml`                                                         |
| Server        | Linux x86-64, Docker Engine 24 oder neuer, 8 GiB RAM, 2 Kerne, 20 GB Speicher |

Der erste Dienst, `nabs-init`, ist wie alle anderen ein fertiges, im Release festgelegtes Image: Auf deinem Server wird nichts gebaut. Er läuft vor jedem Start einmal: Beim ersten Mal erzeugt er alle Passwörter und Schlüssel und legt sie im Volume `nabs-state` ab, danach prüft er sie nur noch. Er hat kein Netzwerk und keinen Zugriff auf Docker.

Gemessen auf einer Testmaschine mit 4 Kernen und 16 GiB: Das erste Bereitstellen war nach etwa 1,5 Minuten gesund; alle Container zusammen brauchten nach der ersten Anmeldung etwa 0,9 GiB Speicher.

## Variablen

| Variable              | Standard    | Zweck                                                                                        |
| --------------------- | ----------- | -------------------------------------------------------------------------------------------- |
| `NABS_HOST`           | Pflicht     | Der Hostname, den Nutzer öffnen, zum Beispiel `erp.example.com`. Nach dem ersten Start fest. |
| `NABS_ADMIN_PASSWORD` | Pflicht     | Erstes Passwort des Benutzers `admin`, mindestens 12 Zeichen. Nur beim ersten Start genutzt. |
| `NABS_PORT`           | `443`       | Der Port in der Adresse, die Nutzer öffnen. Nach dem ersten Start fest.                      |
| `NABS_LISTEN`         | `127.0.0.1` | Die Adresse, an die die beiden folgenden Ports binden.                                       |
| `NABS_HTTP_PORT`      | `8081`      | Unverschlüsseltes HTTP für einen TLS-Proxy davor.                                            |
| `NABS_HTTPS_PORT`     | `8443`      | HTTPS mit dem eigenen Zertifikat der Installation.                                           |

Nur der Proxy veröffentlicht Ports; 80 und 443 bleiben frei. Dein DNS muss `NABS_HOST` auf den Server zeigen lassen.

## Coolify

1. Wähle in einem Projekt **Add Resource** → **Public Repository** und gib die Repository-URL ein.
2. **Branch**: das Release-Tag. **Build Pack**: Docker Compose. **Base Directory**: `/deploy`. **Docker Compose Location**: `/compose.yaml`.
3. Setze die Domain des Dienstes `proxy` auf `https://erp.example.com:8081`. Coolify stellt das Zertifikat aus und leitet an Port 8081 im Container weiter. Die anderen Dienste bekommen keine Domain.
4. Setze unter **Environment Variables** `NABS_HOST` (`erp.example.com`) und `NABS_ADMIN_PASSWORD`.
5. Klicke **Deploy**. Das erste Bereitstellen dauert einige Minuten.

## Portainer

1. Wähle **Stacks** → **Add stack** → **Repository**.
2. Gib die Repository-URL ein, als Referenz `refs/tags/` und dahinter das Release-Tag, als Compose-Pfad `deploy/compose.yaml`.
3. Setze unter **Environment variables** `NABS_HOST` und `NABS_ADMIN_PASSWORD`. Dann entweder:
   - **Hinter deinem Reverse-Proxy:** Lass die Standardwerte und leite `https://erp.example.com` an `http://127.0.0.1:8081` weiter. Der Proxy muss die Header `Host` und `X-Forwarded-Proto` weitergeben.
   - **Zum Ausprobieren ohne Proxy:** Setze `NABS_PORT=8443` und `NABS_LISTEN=0.0.0.0` und öffne `https://erp.example.com:8443`. Der Browser warnt vor dem eigenen Zertifikat der Installation.
4. Klicke **Deploy the stack**.

## Erste Anmeldung

Öffne `https://erp.example.com` und melde dich als `admin` mit `NABS_ADMIN_PASSWORD` an. Keycloak fragt sofort nach einem neuen Passwort; das erste gilt danach nicht mehr. Folge dann der Einrichtung im Workspace.

`NABS_ADMIN_PASSWORD` ist nur dieses erste Passwort und wird danach nicht mehr genutzt. Coolify gibt jede Variable an jeden Container weiter, dort ist sie also sichtbar; das ist harmlos, sobald du ein neues Passwort gewählt hast. Lass die Variable gesetzt: Jedes Bereitstellen braucht sie.

## Updates

Mach zuerst ein Backup. Stelle dann den Branch (Coolify) oder die Referenz (Portainer) auf das neue Release-Tag und stelle erneut bereit; in Portainer mit **Pull and redeploy**. Passwörter und Daten bleiben.

## Backups

Die Daten liegen in den Volumes `nabs-state`, `mongo-data`, `jetstream-data`, `object-data`, `keycloak-db`, `identity-keys`, `identity-principals` und `registry-ledger`. Coolify stellt den Namen die Ressourcen-ID voran. Die Volumes `config-*` werden bei jedem Start neu befüllt und brauchen kein Backup. Die eigenen Backups von Coolify und Portainer erfassen diese Volumes nicht.

1. Stoppe den Stack.
2. Kopiere jedes Volume, zum Beispiel: `docker run --rm -v VOLUME:/v -v "$PWD":/b alpine tar -C /v -czf /b/VOLUME.tgz .`
3. Starte den Stack wieder und bewahre die Dateien außerhalb des Servers auf.

Zum Wiederherstellen stellst du dasselbe Release mit denselben `NABS_HOST` und `NABS_PORT` bereit, stoppst es, entpackst jede Datei in ihr leeres Volume und startest es. Nutzer melden sich mit den Passwörtern vom Zeitpunkt des Backups an.

Um zu einem früheren Release zurückzukehren, stellst du dessen Tag bereit und spielst das Backup von vor dem Update ein. Releases vor `2026.12.20.2` können neuere Daten nicht lesen.

## Fehlerbehebung

| Symptom                                                                        | Lösung                                                                                                                                              |
| ------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------- |
| Das Bereitstellen bricht mit `Set NABS_HOST` oder `Set NABS_ADMIN_PASSWORD` ab | Setze die Variable.                                                                                                                                 |
| `nabs-init` bricht mit `cannot change` ab                                      | `NABS_HOST` oder `NABS_PORT` weichen vom ersten Start ab. Setze die alten Werte wieder.                                                             |
| Die Anmeldung schlägt fehl oder dreht sich im Kreis                            | Nutzer müssen genau `https://NABS_HOST` öffnen (mit `:NABS_PORT`, wenn nicht 443). Ein Proxy davor muss `Host` und `X-Forwarded-Proto` weitergeben. |
| Ein Dienst wird nicht gesund                                                   | Prüfe sein Log. Beim ersten Start brauchen die Datenbanken und Keycloak bis zu zwei Minuten.                                                        |

Der Assistent ist aus: Es gibt kein KI-Modell, und der Workspace sagt das, statt zu antworten. Alles andere funktioniert ohne ihn; die Suche arbeitet mit Stichworten. Für einen eigenen KI-Anbieter installierst du vorerst mit [nabsctl](../install/). Außerdem nicht enthalten: das Betriebspanel und Demodaten. Die Keycloak-Administrationskonsole wird nicht veröffentlicht.
