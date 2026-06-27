const articles = document.querySelectorAll("article");

articles.forEach((article, index) => {
  const likeButton = article.querySelector(".like-button");
  const dislikeButton = article.querySelector(".dislike-button");

  // Rastrear voto do post
  let userVote = null; // 'like', 'dislike', ou null

  likeButton.addEventListener("click", () => {
    handleVote(index, "like", likeButton, dislikeButton, () => {
      userVote = userVote === "like" ? null : "like";
    });
  });

  dislikeButton.addEventListener("click", () => {
    handleVote(index, "dislike", likeButton, dislikeButton, () => {
      userVote = userVote === "dislike" ? null : "dislike";
    });
  });
});

function handleVote(
  postIndex,
  voteType,
  likeButton,
  dislikeButton,
  updateVote,
) {
  const likeSpan = likeButton.querySelector("span");
  const dislikeSpan = dislikeButton.querySelector("span");
  const currentLikes = Number(likeSpan.textContent);
  const currentDislikes = Number(dislikeSpan.textContent);

  // Detectar voto anterior baseado no estado visual dos botões
  const isLikeActive = likeButton.classList.contains("voted");
  const isDislikeActive = dislikeButton.classList.contains("voted");

  if (voteType === "like") {
    if (isLikeActive) {
      // Remover like
      likeSpan.textContent = currentLikes - 1;
      likeButton.classList.remove("voted");
    } else if (isDislikeActive) {
      // Trocar de dislike para like
      dislikeSpan.textContent = currentDislikes - 1;
      dislikeButton.classList.remove("voted");
      likeSpan.textContent = currentLikes + 1;
      likeButton.classList.add("voted");
    } else {
      // Adicionar like
      likeSpan.textContent = currentLikes + 1;
      likeButton.classList.add("voted");
    }
  } else if (voteType === "dislike") {
    if (isDislikeActive) {
      // Remover dislike
      dislikeSpan.textContent = currentDislikes - 1;
      dislikeButton.classList.remove("voted");
    } else if (isLikeActive) {
      // Trocar de like para dislike
      likeSpan.textContent = currentLikes - 1;
      likeButton.classList.remove("voted");
      dislikeSpan.textContent = currentDislikes + 1;
      dislikeButton.classList.add("voted");
    } else {
      // Adicionar dislike
      dislikeSpan.textContent = currentDislikes + 1;
      dislikeButton.classList.add("voted");
    }
  }
}

const btnTemaEscuro = document.querySelector(".btn-tema-escuro");

btnTemaEscuro.addEventListener("click", mudaTema);

function mudaTema() {
  document.body.classList.toggle("tema-escuro");
}
