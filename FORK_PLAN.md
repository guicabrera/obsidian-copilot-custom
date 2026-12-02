# obsidian-copilot-custom: plano do fork

Fork de `logancyang/obsidian-copilot` (AGPL-3.0). O branch `custom` guarda nossas mudanças; o `master` acompanha o upstream.

## Já feito (v0)

- `FORK_LOCAL_FEATURES` em `apps/obsidian/src/plusUtils.ts` libera sem licença as funções que rodam no cliente:
  `self_host` (busca web e YouTube com chaves próprias), `navigator`, `custom_agents` e `connectors`.
- Continuam travadas as que dependem do backend pago da Brevilabs: modelos Copilot Plus, `multi_agent`/uso, Miyo,
  rerank, url4llm, twitter4llm. Elas não funcionam sem o servidor deles; o plano é trocá-las por versões BYOK.

## Fase 1: independência do backend Brevilabs

| Serviço Brevilabs | Substituto BYOK/local |
|---|---|
| `webSearch` | já coberto pelo self-host (Firecrawl, Perplexity, Parallel, Exa); somar SearXNG/Brave |
| `url4llm` | fetch local + Readability/Turndown; Firecrawl opcional |
| `youtube4llm` | Supadata (já existe) ou legenda via `yt-dlp` local |
| `twitter4llm` | fetch do oEmbed/nitter, ou desligar |
| `rerank` | Cohere/Jina rerank com chave própria, ou rerank pelo próprio LLM |
| Modelos Copilot Plus | provedores diretos (Anthropic, OpenAI, OpenRouter, Ollama) já suportados |
| `getUsage`/licença | remover chamadas e telas de upsell quando o fork estiver ativo |

Entregável: uma chave `forkMode` nas configurações que redireciona todo o `BrevilabsClient` para um `LocalServicesClient`.

## Fase 2: melhorias específicas nossas

1. Integração com os plugins da casa: VS Code pane (contexto de código), Bases Calendar/Kanban Plus, DevOps sync.
2. Skills do vault (vault-task, vault-epic-project etc.) carregadas como skills nativas do Agent Mode.
3. Feedback de status em toda ação de UI (aviso imediato, etapas, erro em modal).
4. Controle de custo: limite por sessão e confirmação antes de rodar modelo caro em loop.
5. Português na interface.

## Fase 3: manutenção

- `git fetch upstream && git rebase upstream/master` no branch `custom`, toda semana; conflitos concentrados em `plusUtils.ts`.
- Script `scripts/deploy-vault.mjs` (como nos outros plugins) copiando `main.js`, `styles.css` e `manifest.json` para `.obsidian/plugins/copilot`.
- Releases no GitHub (`custom-vX.Y.Z`) para instalar via BRAT.
- Atenção: o upstream reescreve histórico às vezes; se o rebase quebrar, recriar o branch e fazer cherry-pick.
