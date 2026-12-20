---
title: Coolify and Portainer
description: Deploy Not Another Business System from the Git repository in Coolify or Portainer Community Edition, without nabsctl on the server.
locale: en
slug: coolify-portainer
translationKey: coolify-portainer
order: 11
---

> **Early development.** There is no production release yet. Use synthetic data only.

If you already run Coolify or Portainer, deploy Not Another Business System from the [platform repository](https://github.com/notbs-org/platform). Nothing else needs to be installed on the server. [nabsctl](../install/) stays the recommended way: only it offers one-command backups, guided updates, demo data and the operator panel.

| Setting      | Value                                                                    |
| ------------ | ------------------------------------------------------------------------ |
| Repository   | `https://github.com/notbs-org/platform`                                  |
| Reference    | The newest [release tag](https://github.com/notbs-org/platform/releases) |
| Compose file | `deploy/compose.yaml`                                                    |
| Server       | Linux x86-64, Docker Engine 24 or newer, 8 GiB RAM, 2 cores, 20 GB disk  |

The first service, `nabs-init`, is a prebuilt image pinned in the release, like all others: nothing is built on your server. It runs once before every start: the first time it generates all passwords and keys and keeps them in the volume `nabs-state`, later it only checks them. It has no network and no access to Docker.

Measured on a test machine with 4 cores and 16 GiB: the first deploy was healthy after about 1.5 minutes; all containers together used about 0.9 GiB of memory after the first sign-in.

## Variables

| Variable              | Default     | Use                                                                                       |
| --------------------- | ----------- | ----------------------------------------------------------------------------------------- |
| `NABS_HOST`           | required    | The host name users open, such as `erp.example.com`. Fixed after the first start.         |
| `NABS_ADMIN_PASSWORD` | required    | First password of the user `admin`, at least 12 characters. Used on the first start only. |
| `NABS_PORT`           | `443`       | The port in the address users open. Fixed after the first start.                          |
| `NABS_LISTEN`         | `127.0.0.1` | The address the two ports below bind to.                                                  |
| `NABS_HTTP_PORT`      | `8081`      | Plain HTTP for a TLS proxy in front.                                                      |
| `NABS_HTTPS_PORT`     | `8443`      | HTTPS with the installation's own certificate.                                            |

Only the proxy publishes ports; ports 80 and 443 stay free. Your DNS must point `NABS_HOST` to the server.

## Coolify

1. In a project choose **Add Resource** → **Public Repository** and enter the repository URL.
2. **Branch**: the release tag. **Build Pack**: Docker Compose. **Base Directory**: `/deploy`. **Docker Compose Location**: `/compose.yaml`.
3. Set the domain of the service `proxy` to `https://erp.example.com:8081`. Coolify issues the certificate and forwards to port 8081 in the container. Leave the other services without a domain.
4. Under **Environment Variables** set `NABS_HOST` (`erp.example.com`) and `NABS_ADMIN_PASSWORD`.
5. Click **Deploy**. The first deploy takes a few minutes.

## Portainer

1. Choose **Stacks** → **Add stack** → **Repository**.
2. Enter the repository URL, as reference `refs/tags/` followed by the release tag, and as compose path `deploy/compose.yaml`.
3. Under **Environment variables** set `NABS_HOST` and `NABS_ADMIN_PASSWORD`. Then either:
   - **Behind your reverse proxy:** keep the defaults and forward `https://erp.example.com` to `http://127.0.0.1:8081`. The proxy must pass the headers `Host` and `X-Forwarded-Proto`.
   - **To try it without a proxy:** set `NABS_PORT=8443` and `NABS_LISTEN=0.0.0.0` and open `https://erp.example.com:8443`. The browser warns about the installation's own certificate.
4. Click **Deploy the stack**.

## First sign-in

Open `https://erp.example.com` and sign in as `admin` with `NABS_ADMIN_PASSWORD`. Keycloak asks for a new password right away; the first one stops working. Then follow the setup in the Workspace.

`NABS_ADMIN_PASSWORD` is only this first password and is not used again. Coolify passes every variable to every container, so it is visible there; that is harmless once you have chosen a new password. Keep the variable set: every deploy needs it.

## Updates

Back up first. Then set the branch (Coolify) or the reference (Portainer) to the new release tag and deploy again; in Portainer use **Pull and redeploy**. Passwords and data stay.

## Backups

The data is in the volumes `nabs-state`, `mongo-data`, `jetstream-data`, `object-data`, `keycloak-db`, `identity-keys`, `identity-principals` and `registry-ledger`. Coolify puts the resource ID in front of the names. The `config-*` volumes are filled again on every start and need no backup. Coolify's and Portainer's own backups do not cover these volumes.

1. Stop the stack.
2. Copy each volume, for example: `docker run --rm -v VOLUME:/v -v "$PWD":/b alpine tar -C /v -czf /b/VOLUME.tgz .`
3. Start the stack again and keep the files off the server.

To restore, deploy the same release with the same `NABS_HOST` and `NABS_PORT`, stop it, unpack each file into its empty volume and start it. Users sign in with the passwords from the time of the backup.

To go back to an earlier release, deploy its tag and restore the backup made before the update. Releases before `2026.12.20.2` cannot read newer data.

## Troubleshooting

| Symptom                                                            | Fix                                                                                                                                    |
| ------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------- |
| The deploy stops with `Set NABS_HOST` or `Set NABS_ADMIN_PASSWORD` | Set the variable.                                                                                                                      |
| `nabs-init` stops with `cannot change`                             | `NABS_HOST` or `NABS_PORT` differ from the first start. Set the old values again.                                                      |
| The sign-in fails or loops                                         | Users must open exactly `https://NABS_HOST` (with `:NABS_PORT` if not 443). A proxy in front must pass `Host` and `X-Forwarded-Proto`. |
| A service stays unhealthy                                          | Check its log. On the first start the databases and Keycloak take up to two minutes.                                                   |

The assistant is off: there is no AI model, and the Workspace says so instead of answering. Everything else works without it; search uses keywords. For your own AI provider, install with [nabsctl](../install/) for now. Also not included: the operator panel and demo data. The Keycloak administration console is not published.
