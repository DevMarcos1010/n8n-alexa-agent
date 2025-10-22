# 🤖 Alexa AI Agent com n8n  

Este projeto é um **agente de IA integrado com a Alexa**, onde:  
- A **skill da Alexa** funciona apenas como interface de input/output com o usuário.  
- A **lógica e inteligência** são processadas no **n8n** (usando workflows e integração com LLMs).  
- O **ngrok** é utilizado para expor o servidor local e permitir a comunicação da Alexa com o agente.  

🚀 Com isso, você pode conversar com sua Alexa como se fosse o **J.A.R.V.I.S.**, totalmente customizado!  

---

## 📌 Estrutura do Projeto  

- `alexa-package.json` → Configuração do projeto Node.js da skill.  
- `alexa-index.js` → Código da skill da Alexa (input/output + integração com n8n).  
- `n8n-import.json` → Workflow do n8n (contendo o agente, formatação SSML e integração com APIs externas).  

---

## 🛠 Tecnologias Utilizadas  

- [Alexa Skills Kit (ASK SDK)](https://developer.amazon.com/en-US/docs/alexa/ask-overviews/what-is-the-alexa-skills-kit.html)  
- [Node.js](https://nodejs.org/)  
- [n8n](https://n8n.io/)  
- [Ngrok](https://ngrok.com/)  
- [LangChain](https://www.langchain.com/) (dentro do n8n)  
- [Gemini / LLMs](https://ai.google.dev/) (ou outros modelos configuráveis)  

---

## ⚙️ Como Funciona  

1. O usuário ativa a **skill da Alexa**.  
2. A pergunta é enviada via **ngrok** para o **workflow no n8n**.  
3. O workflow processa a entrada com um agente de IA (ex: Gemini, GPT ou outro modelo).  
4. O n8n retorna a resposta já formatada em **SSML** para a Alexa.  
5. A Alexa fala a resposta ao usuário.  

Fluxo resumido:  

```
Usuário → Alexa Skill → Ngrok → n8n Workflow → IA → n8n → Alexa → Usuário
```

---

## 📂 Instalação e Uso  

### 1. Clonar o repositório  
- Sinta-se à vontade para clonar o repositório, dar um fork ou instalar em sua máquina.

### 2. Instalar o n8n para funcionar localmente na sua máquina 
- Acompanhe [aqui](https://docs.n8n.io/hosting/) a documentação para instalar seu n8n gratuitamente na sua máquina.

### 3. Instalar o ngrok
- Para instalar o ngrok, siga o passo a passo na documentação oficial [aqui](https://ngrok.com/download/linux).

### 4. Configurar o ngrok  
```bash
ngrok http 5678
```
- OBS: Aqui é importante que você coloque a mesma porta que é aberta no seu n8n localmente, por padrão é o http 5678.
- Pegue a URL gerada (ex: `https://xxxx.ngrok-free.app`) e substitua no código `alexa-index.js`.  

### 5. Importar o workflow no n8n  
- Acesse seu painel do n8n.  
- Vá em **Import Workflow** e selecione o arquivo `n8n-import.json`.  
- Ative o workflow (O workflow só vai funcionar com o ngrok se ele estiver ativo).

### 6. Configurar a Skill no Alexa Developer Console  
- Crie uma nova skill. 
    - Escolha um nome e a língua.
    - Selecione **Other** > **Custom** > **Alexa-hosted(Node.js)**.
    - Selecione **Start from Scratch**.
    - Revise o que você selecionou e clique em **Build Skill**.
- Configure as intents (ex: `AgentIntent` com slot `pergunta`).  
    - Na aba **Build**, no menu lateral, clique em **Intents**.
    - Clique em **Add Intent**.
    - Escreva o nome da nossa Intent `AgentIntent`.
    - Dentro da intent 'AgentIntent', na seção **Intent Slots**, crie o slot `pergunta` e selecione `AMAZON.SearchQuery`.
- Aponte o endpoint HTTPS para a URL do **ngrok** no `alexa-index.js`.
    - Adicione-o no `LaunchRequestHandler`.
    - E no `AgentIntentHandler`, também.

---

## 🧩 Exemplos de Uso  

- **Usuário**: "Alexa, abra o Jarvis e faça a varredura orbital"  
- **Alexa (via n8n)**: "Senhor, A varredura orbital detectou vários objetos na órbita, entre eles..."  

- **Usuário**: "Alexa, pergunte ao Jarvis qual é o Pokémon número 25."  
- **Alexa**: "Senhor, trata-se de Pikachu, um Pokémon do tipo elétrico."  

---

## 🚀 Próximos Passos  

- [ ] Realocar o workflow para a nuvem.
- [ ] Encurtar o caminho entre o workflow e a alexa, sem o ngrok.
- [ ] Melhorar memória de contexto no workflow.  
- [ ] Adicionar integrações com APIs domésticas (IoT, segurança, etc).  

---

## 📜 Licença  

Este projeto está sob a licença **MIT**.
Os arquivos da skill da Alexa estão sob a licença **Apache 2.0** – veja o arquivo [LICENSE](LICENSE) para mais detalhes.  
