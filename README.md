# 🎵 LnX Store Bot

Um bot Discord completo para uma loja virtual que vende bots de música e geradores personalizados. O bot oferece um sistema de carrinho de compras, gerenciamento de estoque e suporte ao cliente integrado.

## ✨ Funcionalidades

### 🛒 Sistema de Vendas
- **Catálogo de Produtos**: Bot de música e geradores com preços e estoque dinâmicos
- **Carrinho de Compras**: Sistema de pedidos automático com canais privados
- **Gerenciamento de Estoque**: Comandos para adicionar/remover produtos do estoque
- **Controle de Preços**: Sistema dinâmico para atualizar preços dos produtos

### 🎛️ Sistema de Atendimento
- **Tickets Automáticos**: Criação automática de canais privados para cada pedido
- **Sistema de IDs**: Geração única de IDs para cada pedido para controle e reembolso
- **Transcripts**: Sistema de logs para histórico de conversas
- **Notificações Admin**: Alertas automáticos para administradores

### 🔧 Comandos Administrativos
- `!!musica` - Atualiza o catálogo de bot de música
- `!!add <produto> <quantidade>` - Adiciona produtos ao estoque
- `!!remove <produto> <quantidade>` - Remove produtos do estoque
- `!!preco <produto> <valor>` - Atualiza preços dos produtos
- `logs! <channelId>` - Gera transcript de um canal

## 🚀 Instalação

### Pré-requisitos
- Node.js (versão 16 ou superior)
- npm ou yarn
- Bot Discord configurado no Discord Developer Portal

### Passos para Instalação

1. **Clone o repositório**
```bash
git clone https://github.com/GuilhermeHeron/discord-lnxVendas.git
cd lnxVendas
```

2. **Instale as dependências**
```bash
npm install
```

3. **Configure as variáveis de ambiente**
```bash
cp .env.example .env
```
Edite o arquivo `.env` com suas configurações:
```env
TOKEN=seu_token_do_bot_discord
```

4. **Configure o arquivo config.json**
```json
{
    "musicChannelId": "ID_DO_CANAL_DE_MUSICA",
    "adminChannelId": "ID_DO_CANAL_ADMIN",
    "mPrefix": "!!musica"
}
```

5. **Execute o bot**
```bash
# Desenvolvimento
npm run dev

# Produção
npm start
```

## 📁 Estrutura do Projeto

```
lnx-store-bot/
├── config.json          # Configurações do bot
├── index.js             # Arquivo principal
├── package.json         # Dependências e scripts
├── .env                 # Variáveis de ambiente (não versionado)
├── .env.example         # Exemplo de variáveis de ambiente
├── .gitignore           # Arquivos ignorados pelo Git
├── transcripts/         # Pasta para logs de conversas
└── img/                 # Imagens e assets
    ├── Atendimento.png
    ├── bem-vindo.png
    ├── produtos.png
    └── logo-linuxhero.png
```

## ⚙️ Configuração

### Permissões do Bot
O bot precisa das seguintes permissões no Discord:
- `Send Messages` - Enviar mensagens
- `Manage Channels` - Gerenciar canais (para criar tickets)
- `Embed Links` - Enviar embeds
- `Attach Files` - Anexar arquivos (para transcripts)
- `Use Slash Commands` - Usar comandos slash

### Configuração dos Canais
1. **Canal de Música**: Onde os produtos são exibidos
2. **Canal Admin**: Para notificações administrativas
3. **Categoria de Tickets**: Onde os canais de pedido são criados

### Variáveis de Ambiente Necessárias
- `TOKEN`: Token do seu bot Discord

## 🛠️ Uso

### Para Usuários
1. Acesse o canal de música no servidor
2. Clique no botão "COMPRAR" no produto desejado
3. Um canal privado será criado automaticamente
4. Aguarde o atendimento da equipe

### Para Administradores
- Use `!!musica` para atualizar o catálogo
- Use `!!add musica 10` para adicionar 10 unidades ao estoque
- Use `!!preco musica 25.00` para alterar o preço
- Use `logs! <channelId>` para gerar transcript

## 🔒 Segurança

- Todas as operações administrativas requerem permissão de Administrador
- Canais de pedido são privados e visíveis apenas ao cliente e administradores
- Sistema de IDs únicos para controle de pedidos
- Transcripts automáticos para auditoria

## 📝 Licença

Este projeto está licenciado sob a Licença ISC - veja o arquivo [LICENSE.md](LICENSE.md) para detalhes.

## 🤝 Contribuição

Contribuições são bem-vindas! Por favor, leia o arquivo [CONTRIBUTING.md](CONTRIBUTING.md) para detalhes sobre nosso código de conduta e o processo de submissão de pull requests.

## 📞 Suporte

Para suporte técnico ou dúvidas:
- Abra uma issue no GitHub
- Entre em contato através do Discord: [Seu Discord]

## 🏷️ Versões

- **v1.0.0** - Versão inicial com sistema básico de vendas
  - Sistema de carrinho de compras
  - Gerenciamento de estoque
  - Sistema de tickets
  - Transcripts automáticos

## 🔮 Roadmap

- [ ] Sistema de pagamento integrado
- [ ] Dashboard web para administração
- [ ] Sistema de avaliações
- [ ] Suporte a mais produtos
- [ ] Sistema de cupons de desconto
- [ ] Integração com APIs de pagamento

---

**Desenvolvido com ❤️ pela equipe LnX**
