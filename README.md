# Meu Blog de Games 🎮

Um site simples para mostrar resenhas, sinopses e dicas dos meus jogos favoritos.

## 📋 Sobre o Projeto

Este projeto foi feito para a atividade do **Curso Técnico em Desenvolvimento de Sistemas** (2º trimestre). Usei apenas **HTML, CSS e JavaScript puro** para criar um blog bonito, fácil de mexer e de colocar novos jogos.

## ✨ O que o site faz?

- 📱 **Funciona no celular**: O visual se adapta a telas menores.
- 🌓 **Modo Escuro**: Dá para mudar a cor do site para o tema escuro clicando em um botão.
- 👍 **Botão de Curtir**: Sistema para votar se gostou ou não do jogo.
- 🎨 **Cards**: Os jogos ficam organizados em caixas separadas e bonitas.

## 🚀 Como Usar e Colocar Novos Jogos

### Como abrir o site

Basta dar dois cliques no arquivo `index.html` para ele abrir no seu navegador.

### Como adicionar um jogo novo:

1. Abra o arquivo `index.html` no seu editor de código (como o VS Code).
2. Procure pela parte que tem as caixas dos jogos (procure pela linha `<section id="posts" class="post-grid">`).
3. Copie o código de um `<article>` que já existe e cole logo abaixo.
4. Mude as informações do seu jogo:
   - Troque a imagem na tag `<img>`
   - Mude o nome da categoria e o título do jogo no `<h2>`
   - Escreva o texto e a dica nos parágrafos `<p>`

**Exemplo do código de um jogo:**

```html
<article>
  <img src="./sua-imagem.png" alt="Nome do jogo" />
  <div class="post-content">
    <span class="post-categoria">Ação</span>
    <h2>Nome do Jogo</h2>
    <p class="post-autor">Por: Seu Nome</p>
    <p class="post-texto">Resumo curto sobre o jogo.</p>
    <p class="dicas"><strong>Dica:</strong> Um conselho para o jogador.</p>
    <div class="actions">
      <button class="like-button">👍 <span>0</span></button>
      <button class="dislike-button">👎 <span>0</span></button>
    </div>
  </div>
</article>
```

## 📁 Estrutura do Projeto

Aqui está como os arquivos estão organizados na pasta:

ed_digital_2_trimestre/
├── index.html # Toda a estrutura e os textos do site
├── style.css # Cores, fontes e o visual (design)
├── script.js # Onde fica a lógica do modo escuro e dos botões
├── README.md # Este arquivo de explicação
└── imagens/ # Pasta onde ficam salvas as fotos dos jogos

## 🎮 Como o Sistema de Votação Funciona

Um voto por jogo: Você pode dar apenas 1 curtida OU 1 descurtida por caixa de jogo.
Mudar o voto: Se você clicou em curtir, pode clicar em descurtir para mudar sua escolha na hora.
Tirar o voto: Se clicar de novo no botão que você já tinha escolhido, o voto some.
Cor diferente: O botão que você clicou ganha uma cor de destaque para mostrar que está ativo.

## 🌓 Tema Escuro

O blog tem um botão com o ícone 🌓 no canto superior direito. Quando o usuário clica nele, o JavaScript adiciona uma classe no site que muda todas as cores para tons escuros na mesma hora, sem precisar atualizar a página.

## 🛠️ Tecnologias Usadas

HTML5: Para criar os textos, imagens e a estrutura das caixas.
CSS3: Para deixar o site bonito, colorido e organizado.
JavaScript: Para fazer o botão de curtir e a troca de tema funcionarem de verdade.

## 📝 Aluno

Bruno Conte Ferreira Curso Técnico em Desenvolvimento de Sistemas | 1º Ano - 2º Trimestre
