// Otimização para compatibilidade com ecrãs táteis (Mobile/Tablet)
document.addEventListener('DOMContentLoaded', () => {
  const cards = document.querySelectorAll('.card');

  cards.forEach(card => {
    card.addEventListener('click', function(event) {
      // Impede a rotação indesejada caso o clique seja no link da pesquisa externa
      if (event.target.tagName === 'A') return;
      
      // Alterna a rotação no toque
      this.classList.toggle('is-flipped');
    });
  });
});