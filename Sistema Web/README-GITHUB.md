# Sistema Empresarial Completo 🚀

Sistema de gestão empresarial completo desenvolvido com HTML5, CSS3, JavaScript e SQLite3. Ideal para pequenas e médias empresas.

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Python](https://img.shields.io/badge/python-3.7+-blue.svg)](https://www.python.org/downloads/)
[![JavaScript](https://img.shields.io/badge/javascript-ES6+-yellow.svg)](https://developer.mozilla.org/pt-BR/docs/Web/JavaScript)

## 📸 Screenshots

![Dashboard](https://via.placeholder.com/800x400/667eea/ffffff?text=Dashboard+Principal)
![Clientes](https://via.placeholder.com/800x400/10b981/ffffff?text=Gestão+de+Clientes)
![Relatórios](https://via.placeholder.com/800x400/f59e0b/ffffff?text=Relatórios+Gerenciais)

## ✨ Funcionalidades

### 👥 Gestão de Clientes
- ✅ Cadastro completo com 30+ campos
- ✅ Busca avançada (nome, telefone, email)
- ✅ Histórico de movimentações
- ✅ Conta corrente individual
- ✅ Controle de débitos e créditos
- ✅ Registro de pagamentos

### 📅 Agenda e Atendimentos
- ✅ Calendário mensal interativo
- ✅ Agendamento de atendimentos
- ✅ Múltiplos status (agendado, confirmado, concluído, cancelado)
- ✅ Notificações e lembretes
- ✅ Filtros por período e status

### 💰 Controle Financeiro
- ✅ Caixa (entradas e saídas)
- ✅ Gestão de despesas
- ✅ Múltiplas formas de pagamento
- ✅ Categorização automática
- ✅ Fluxo de caixa detalhado

### 📊 Relatórios Gerenciais
- ✅ Relatório Financeiro
- ✅ Relatório de Clientes
- ✅ Relatório de Despesas
- ✅ Relatório de Atendimentos
- ✅ Relatório Geral
- ✅ Exportação e impressão

### 🔧 Configurações e Perfil
- ✅ Dados da empresa
- ✅ Preferências do sistema
- ✅ Perfil do usuário
- ✅ Segurança (alteração de senha)
- ✅ Backup e restauração

## 🛠️ Tecnologias Utilizadas

### Frontend
- **HTML5** - Estrutura semântica
- **CSS3** - Estilização moderna com Flexbox e Grid
- **JavaScript (ES6+)** - Lógica e interatividade
- **Chart.js 4.4.0** - Gráficos interativos
- **Font Awesome 6.5.1** - Ícones

### Backend (Opcional)
- **Python 3.7+** - Linguagem backend
- **Flask 3.0.0** - Framework web
- **SQLite3** - Banco de dados
- **JWT** - Autenticação

## 🚀 Instalação

### Opção 1: Uso Local (Mais Simples)

1. **Clone o repositório:**
```bash
git clone https://github.com/seu-usuario/sistema-empresarial.git
cd sistema-empresarial
```

2. **Abra no navegador:**
```bash
# Basta abrir o arquivo index-empresa.html no navegador
# Ou use um servidor local:
python -m http.server 8000
# Acesse: http://localhost:8000
```

3. **Crie uma conta e comece a usar!**

### Opção 2: Com API REST (Recomendado para Produção)

1. **Clone o repositório:**
```bash
git clone https://github.com/seu-usuario/sistema-empresarial.git
cd sistema-empresarial
```

2. **Instale as dependências Python:**
```bash
pip install -r requirements.txt
```

3. **Inicialize o banco de dados:**
```bash
python init_database.py
```

4. **Inicie a API:**
```bash
python api.py
```

5. **Acesse o sistema:**
```
http://localhost:8000
```

## 📖 Documentação

- [Documentação Completa](README.md)
- [Documentação da API](README-API.md)
- [Queries SQL Úteis](QUERIES-SQL.md)
- [Guia Rápido de Uso](GUIA-RAPIDO-USO.txt)

## 🎯 Guia Rápido

### Primeiro Acesso

1. **Criar Conta:**
   - Abra `index-empresa.html`
   - Clique em "Criar Conta Grátis"
   - Preencha os dados
   - Clique em "Criar Conta"

2. **Fazer Login:**
   - Email: seu email cadastrado
   - Senha: sua senha
   - Clique em "Entrar"

3. **Configurar Empresa:**
   - Menu → Configurações
   - Preencha os dados da empresa
   - Salve

### Fluxo de Trabalho

```
Cadastrar Clientes → Agendar Atendimentos → Registrar Pagamentos → Controlar Caixa → Gerar Relatórios
```

## 📁 Estrutura do Projeto

```
sistema-empresarial/
├── index-empresa.html          # Login
├── criar-conta.html            # Cadastro
├── sistema-principal.html      # Dashboard
├── sistema.js                  # API JavaScript principal
├── loading-system.js           # Sistema de loading
├── api-client.js               # Cliente da API REST
│
├── Módulos/
│   ├── clientes-sistema.html      # Gestão de clientes
│   ├── conta_clientes.html        # Conta corrente
│   ├── atendimento.html           # Agendamentos
│   ├── agenda.html                # Calendário
│   ├── caixa.html                 # Controle de caixa
│   ├── dispesas.html              # Despesas
│   ├── relatorios.html            # Relatórios
│   ├── conta-sistema.html         # Configurações
│   └── perfil-sistema.html        # Perfil do usuário
│
├── Backend/
│   ├── api.py                     # API REST Flask
│   ├── database.sql               # Script do banco
│   ├── init_database.py           # Inicializador
│   └── requirements.txt           # Dependências Python
│
└── Documentação/
    ├── README.md                  # Este arquivo
    ├── README-API.md              # Documentação da API
    ├── QUERIES-SQL.md             # Queries úteis
    └── LICENSE                    # Licença MIT
```

## 🎨 Capturas de Tela

### Dashboard Principal
![Dashboard](docs/screenshots/dashboard.png)

### Gestão de Clientes
![Clientes](docs/screenshots/clientes.png)

### Agenda
![Agenda](docs/screenshots/agenda.png)

### Relatórios
![Relatórios](docs/screenshots/relatorios.png)

## 🔐 Segurança

- ✅ Autenticação JWT
- ✅ Senhas hasheadas (SHA-256)
- ✅ Tokens com expiração (24h)
- ✅ CORS configurável
- ✅ SQL Injection protegido (prepared statements)
- ✅ XSS protegido

## 🌐 Deploy

### Netlify (Frontend)

```bash
# Build
npm run build

# Deploy
netlify deploy --prod
```

### Heroku (API)

```bash
# Login
heroku login

# Criar app
heroku create seu-app-nome

# Deploy
git push heroku main

# Variáveis de ambiente
heroku config:set SECRET_KEY=sua-chave-secreta
```

### Vercel

```bash
vercel --prod
```

## 📊 Banco de Dados

### Tabelas Principais

- `usuarios` - Usuários do sistema
- `clientes` - Cadastro de clientes
- `movimentos_clientes` - Débitos e créditos
- `pagamentos_clientes` - Pagamentos recebidos
- `atendimentos` - Agendamentos
- `caixa` - Movimentação financeira
- `despesas` - Controle de despesas
- `empresa` - Dados da empresa

### Views

- `v_saldo_clientes` - Saldo devedor por cliente
- `v_resumo_financeiro` - Resumo financeiro geral
- `v_atendimentos_hoje` - Atendimentos do dia

## 🤝 Contribuindo

Contribuições são bem-vindas! Por favor:

1. Fork o projeto
2. Crie uma branch (`git checkout -b feature/NovaFuncionalidade`)
3. Commit suas mudanças (`git commit -m 'Adiciona nova funcionalidade'`)
4. Push para a branch (`git push origin feature/NovaFuncionalidade`)
5. Abra um Pull Request

## 🐛 Reportar Bugs

Encontrou um bug? [Abra uma issue](https://github.com/seu-usuario/sistema-empresarial/issues/new)

## 📝 Licença

Este projeto está sob a licença MIT. Veja o arquivo [LICENSE](LICENSE) para mais detalhes.

## 👨‍💻 Autor

**Seu Nome**
- GitHub: [@seu-usuario](https://github.com/seu-usuario)
- Email: seu@email.com

## 🌟 Mostre seu apoio

Dê uma ⭐️ se este projeto ajudou você!

## 📞 Contato e Suporte

- 📧 Email: suporte@sistema.com
- 💬 Discord: [Link do servidor]
- 📱 WhatsApp: [Seu número]

## 🎉 Agradecimentos

- [Chart.js](https://www.chartjs.org/) - Gráficos interativos
- [Font Awesome](https://fontawesome.com/) - Ícones
- [Flask](https://flask.palletsprojects.com/) - Framework backend

---

**Desenvolvido com ❤️ para facilitar a gestão do seu negócio**

**Sistema Empresarial** © 2026 - Todos os direitos reservados
