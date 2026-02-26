# Template Base - Extensão ChatLabel

Template base para criar extensões de atendimento integradas ao ChatLabel.

## 📋 Sobre

Este projeto é uma base reutilizável para desenvolver extensões que estendem funcionalidades do ChatLabel. Já inclui:

- ✅ Context de atendimento global
- ✅ Integração com eventos do ChatLabel
- ✅ Navegação entre rotas dinâmica
- ✅ Sistema de variáveis de ambiente
- ✅ API de integração estruturada

---

## 🛠️ Configuração Inicial

### Pré-requisitos

- Node.js e npm (ou yarn/pnpm) instalados

### Instalação

1. **Clone o repositório:**

   ```bash
   git clone <url-do-repositorio>
   cd extensao-chatlabel
   ```

2. **Instale as dependências:**

   ```bash
   npm install
   # ou
   yarn install
   # ou
   pnpm install
   ```

3. **Configure as variáveis de ambiente:**
   Edite o arquivo `.env` na raiz do projeto:
   ```env
   VITE_CHATLABEL_TOKEN_KEY=user.goalfy.token
   VITE_TINTIM_API_URL=https://s.tintim.app/api/v1
   ```

---

## 🎨 Customização

### 1. Configurar Botões da Navbar

Os botões e menus exibidos no ChatLabel são configurados em:
**`src/components/extension/Extension.ts`**

```typescript
navbar: [
  {
    id: "19123",
    icon_url: "http://localhost/docs/shopping.png",
    text: "Integração Tintim",
    type: "group",
    parentId: "modules",
  },
  {
    id: "config",
    type: "item",
    icon_url: "http://localhost/docs/info.png",
    text: "Configurações",
    parentId: "19123",
    callback: () => {
      navigateTo("configs");
    },
  },
];
```

**Para adicionar novos botões:**

- Adicione objetos ao array `navbar`
- `type: "group"` = grupo/categoria
- `type: "item"` = botão clicável
- Use `callback` para definir a ação ao clicar

### 2. Adicionar Novas Rotas

Edite `src/main.tsx` para adicionar rotas:

```typescript
const knownRoutes = ["/configs", "/nova-rota"];

const router = createBrowserRouter([
  { path: "/", element: <App /> },
  { path: "/configs", element: <ConfigureExtension /> },
  { path: "/nova-rota", element: <NovaPage /> },
]);
```

### 3. Usar o Context de Atendimento

Em qualquer componente:

```typescript
import { useAttendance } from "./context/AttendanceContext";

function MeuComponente() {
  const { attendance, isOpen } = useAttendance();

  if (!attendance) return <p>Sem atendimento</p>;

  return <p>Cliente: {attendance.clienteName}</p>;
}
```

---

## 🚀 Build para Produção

### Gerar arquivos otimizados

```bash
npm run build
# ou
yarn build
# ou
pnpm build
```

### Gerar arquivo .zip

Após o build, você pode gerar automaticamente um arquivo `.zip` pronto para upload:

```bash
npm run zip
# ou
yarn zip
# ou
pnpm zip
```

**Atalho (build + zip em um comando):**

```bash
npm run build-zip
# ou
yarn build-zip
# ou
pnpm build-zip
```

O arquivo `dist.zip` será criado dentro da pasta `dist/`, contendo todos os arquivos necessários para deploy.

Após o build, a pasta `dist/` conterá todos os arquivos estáticos:

```
dist/
├── index.html
├── assets/
│   ├── main-xxxxxxxx.css
│   └── main-yyyyyyyy.js
└── ...
```

### Deploy

1. Faça upload da pasta `dist/` completa para o servidor de hospedagem
2. Crie a extensão no painel administrativo do ChatLabel
3. Configure a URL da extensão apontando para `index.html`

---

## 📁 Estrutura do Projeto

```
src/
├── api/               # Integrações com APIs externas
│   ├── chatlabel/     # API ChatLabel
│   ├── tintim/        # API Tintim (exemplo)
│   └── wl-client/     # Utilitários do cliente
├── components/
│   └── extension/     # ⚠️ Configuração da extensão (navbar, eventos)
├── context/           # Context global (atendimento)
├── pages/             # Páginas/rotas da extensão
├── utils/             # Utilitários (navegação, helpers)
├── config/            # Configurações e variáveis de ambiente
└── main.tsx           # Entry point - rotas e providers
```

---

## 🔧 Desenvolvimento

```bash
npm run dev
# ou
yarn dev
# ou
pnpm dev
```

Acesse: `http://localhost:5173`

---

## 📝 Notas Importantes

- **Basename dinâmico**: A extensão funciona em qualquer diretório (ex: `sunchat.com.br/extensoes/minha-extensao`)
- **Eventos**: Todos os eventos do ChatLabel são escutados no `Extension.ts`
- **Evita duplicação**: O sistema impede que a extensão inicialize mais de uma vez
- **Context isolado**: Cada componente acessa dados do atendimento via `useAttendance()`

---

## 🤝 Suporte

Se precisar de ajuda ou encontrar problemas, entre em contato.
