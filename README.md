# Extensão de Campos de Segmentação - ChatLabel

Extensão para gerenciar atributos de contatos integrada ao ChatLabel. Permite criar, consultar e editar campos de segmentação de forma simples e eficiente.

---

## 🚀 Primeiros Passos

### 1️⃣ Clonar o Repositório

```bash
git clone git@github.com:kroliktec/extensao-campo-de-segmentacao.git
cd extensao-campo-de-segmentacao
```

### 2️⃣ Rodar com Docker Compose

```bash
docker-compose up
```

**Pronto!** A aplicação estará rodando em `http://localhost:48016`

### 3️⃣ (Opcional) Alterar Porta

Se precisar usar outra porta, edite o arquivo `docker-compose.yml`:

```yaml
services:
  app:
    ports:
      - "8080:80" # Mude 8080 para sua porta desejada
```

Depois reinicie:

```bash
docker-compose up --build
```

Agora acesse em `http://localhost:8080`

---

## ⚡ Quick Start (Desenvolvimento Local)

Se preferir desenvolver sem Docker:

```bash
pnpm install
pnpm dev
```

Acesse `http://localhost:5173`

---

## 📦 Build & Deploy

### Desenvolvimento + Build

```bash
# Build otimizado
pnpm build

# Gerar .zip para upload
pnpm build-zip
```

O arquivo `dist.zip` é criado pronto para upload.

### 🐳 Docker & Docker Compose

#### Usando Docker Compose

```bash
docker-compose up
```

Acessa em `http://localhost:48016`

**Alterar porta no docker-compose.yml:**

```yaml
services:
  app:
    ports:
      - "8080:80" # Altere 8080 para a porta desejada
```

Depois execute novamente:

```bash
docker-compose up --build
```

#### Build Manual com Docker

```bash
# Build da imagem
docker build -t campos-segmentacao:latest .

# Rodar container com porta customizada
docker run -d -p 8080:80 --name campos-seg campos-segmentacao:latest
```

Acessa em `http://localhost:8080`

#### Parar/Remover Container

```bash
# Parar
docker-compose down

# Ou manualmente
docker stop campos-seg
docker rm campos-seg
```

---

## 🎯 Como Usar

### Listar Atributos

Os atributos do contato são carregados automaticamente na tela inicial:

```tsx
import { useAttendance } from "./context/AttendanceContext";

function MyComponent() {
  const { attendance } = useAttendance();

  return <p>Contato: {attendance?.contato.id}</p>;
}
```

### Criar Novo Atributo

Acesse `/create-attribute` ou clique em "Novo Atributo" na tela principal.

Sistema evita duplicação - atributos com chave existente são sobrescritos.

### Context Global

Use `useAttendance()` para acessar dados do atendimento em qualquer componente:

- `attendance` - dados do cliente e atendimento
- `isOpen` - se há atendimento ativo

---

## 📁 Estrutura

```
src/
├── api/
│   ├── chatlabel/        # ChatLabel attendance API
│   └── wl-client/        # ChatLabel utilities
├── components/
│   ├── ContactAttributes # Lista de atributos
│   └── extension/        # Inicialização e navbar
├── pages/
│   └── CreateAttribute   # Formulário de criação
├── context/              # AttendanceContext
├── utils/                # Helpers (validation, format, etc)
└── main.tsx              # Router e providers
```

---

## 🔧 Configuração

### Variáveis de Ambiente (.env)

```env
# Token ChatLabel (opcional)
VITE_CHATLABEL_TOKEN_KEY=user.goalfy.token
```

### Adicionar Rotas

Edite `src/main.tsx`:

```typescript
const knownRoutes = ["/create-attribute", "/nova-rota"];
```

### Customizar Navbar

Edite `src/components/extension/Extension.ts`:

```typescript
navbar: [
  {
    id: "novo-botao",
    type: "item",
    text: "Botão",
    callback: () => navigateTo("nova-rota"),
  },
];
```

---

## 📚 Stack

- **React 19** + TypeScript
- **Vite** - Build rápido
- **Material-UI** - Componentes
- **React Router** - Navegação
- **Docker** + Nginx - Deploy
