# TinyLlama host on Oracle Cloud

> The portfolio lives at heyimfuaad.is-a.dev. The Ollama host is reached at `https://157-151-241-88.sslip.io`; sslip.io resolves that hostname to the VM IP without extra DNS.

Runs Ollama with `tinyllama:1.1b` on an Always Free Ampere VM. This is the only place TinyLlama runs; there is no local Ollama setup.

The public `/api/chat` route answers from site data in production. TinyLlama on this host is only for the preview experiment (`CHAT_TINYLLAMA_EXPERIMENT=true`) and the admin `/api/ai` path. Set `OLLAMA_BASE_URL`, `OLLAMA_API_KEY`, and `OLLAMA_MODEL` on Preview (and Production if `/api/ai` should use the host). Do not set `CHAT_TINYLLAMA_EXPERIMENT=true` on Production.

```text
Vercel (/api/ai, /api/chat) --HTTPS + bearer token--> Caddy (443) -> Ollama (127.0.0.1:11434)
```

- Ollama is never reachable from the internet. Caddy only forwards `POST /api/chat` with the correct token and returns `404` for everything else.
- The model stays loaded (`OLLAMA_KEEP_ALIVE=-1`), so there are no cold starts.
- If this host is down, `/api/ai` falls back to Gemini and public chat returns the fixed abstention reply.

**Current host:** VM `tinyllama` (Ashburn AD-1, `VM.Standard.A1.Flex` 2 OCPU / 12 GB) at `https://157-151-241-88.sslip.io`.

Measured on that VM:

- About 20 tokens/s generation.
- After restarts, the first request per slot takes about 13s to process the prompt. Later requests reuse Ollama's prompt cache, so replies start in about 0.5s.

## 1. Create the VM

OCI Console → **Compute → Instances → Create instance**

| Setting | Value |
| --- | --- |
| Image | Canonical Ubuntu 24.04 |
| Shape | `VM.Standard.A1.Flex`, 2 OCPU, 12 GB memory (Always Free allows up to 4 OCPU / 24 GB in total) |
| Networking | Public subnet, assign a public IPv4 address |
| SSH keys | Upload your public key |

If you see "Out of host capacity", try another availability domain or retry later.

## 2. Open HTTPS in the cloud firewall

Instance → subnet → **Security List → Add Ingress Rules**:

| Source CIDR | Protocol | Destination port |
| --- | --- | --- |
| `0.0.0.0/0` | TCP | 80 |
| `0.0.0.0/0` | TCP | 443 |

Port 80 is only used for the HTTPS certificate challenge and redirect. Consider restricting SSH (22) to your own IP.

## 3. Hostname

Use the VM's sslip.io name: `<dashed-ip>.sslip.io` (current host `157-151-241-88.sslip.io`). Caddy uses that `DOMAIN` for HTTPS.

## 4. Run the setup script

From the repo root on your computer:

```bash
scp deploy/oracle-ollama/setup.sh ubuntu@<VM_IP>:~
ssh ubuntu@<VM_IP> 'sudo DOMAIN=157-151-241-88.sslip.io bash setup.sh'
```

The script installs Ollama and Caddy, pulls the model, generates the token, opens ports 80/443 in the VM's own firewall (Oracle images block them), and runs a local smoke test. It's safe to re-run.

Get the token:

```bash
ssh ubuntu@<VM_IP> 'sudo grep OLLAMA_API_KEY /etc/caddy/ollama.env'
```

## 5. Verify from your computer

```bash
TOKEN=<token>
HOST=https://157-151-241-88.sslip.io

# Both should print 404: other APIs and missing tokens are rejected
curl -s -o /dev/null -w '%{http_code}\n' $HOST/api/tags
curl -s -o /dev/null -w '%{http_code}\n' -X POST $HOST/api/chat -d '{}'

# Should stream a reply
curl -N -X POST $HOST/api/chat \
  -H "Authorization: Bearer $TOKEN" -H "Content-Type: application/json" \
  -d '{"model":"tinyllama:1.1b","messages":[{"role":"user","content":"Say hello"}]}'
```

## 6. Connect Vercel

Project `fuaad-portfolio` → **Settings → Environment Variables**:

| Name | Value | Environment |
| --- | --- | --- |
| `OLLAMA_BASE_URL` | `https://157-151-241-88.sslip.io` | Production (admin `/api/ai`), Preview |
| `OLLAMA_API_KEY` | the token from `/etc/caddy/ollama.env` on the Oracle VM | Production, Preview |
| `OLLAMA_MODEL` | `tinyllama:1.1b` | Production, Preview |
| `CHAT_TINYLLAMA_EXPERIMENT` | `true` | Preview only |

Redeploy. On Preview with the experiment enabled, model replies have the `X-Chat-Source: tinyllama` response header. Production `/api/chat` never returns that source.

## Maintenance

- **Rotate the token:** `sudo rm /etc/caddy/ollama.env && sudo DOMAIN=157-151-241-88.sslip.io bash setup.sh`, then update `OLLAMA_API_KEY` in Vercel and redeploy.
- **Change model:** `sudo OLLAMA_MODEL=<model> DOMAIN=157-151-241-88.sslip.io bash setup.sh`, then set `OLLAMA_MODEL` in Vercel to match.
- **Logs:** `journalctl -u ollama -f` and `journalctl -u caddy -f`

## Chat verification

Run `pnpm exec vitest run app/api/chat components/chat app/api/mock-ai` for isolated tests that mock the upstream fetch, including production routing, conversation history, streaming and failures. Browser tests may intercept `/api/chat`; the widget always calls the real route. `/api/mock-ai` returns 404 in production.

Without the preview experiment, chat answers from site content and abstains when a question is undocumented. Production never calls TinyLlama. A configured but unreachable experiment model also returns the abstention reply. Provider credentials stay on the server.

After enabling the preview experiment, open the chat, ask a project question, then ask an undocumented follow-up. Confirm the `/api/chat` response has `X-Chat-Source: tinyllama` (or `cache` on a repeat), and test Stop response, Retry response after a network failure, and New chat. Generated answers use a grounded prompt but still need factual review, particularly with small models.
