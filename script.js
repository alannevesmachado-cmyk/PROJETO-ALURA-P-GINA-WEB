// Seleciona todas as barras de interação de todos os posts
const barrasInteracao = document.querySelectorAll('.interaction-bar');

barrasInteracao.forEach(barra => {
    const btnLike = barra.querySelector('.btn-like');
    const btnDislike = barra.querySelector('.btn-dislike');
    
    const countLike = btnLike.querySelector('.count');
    const countDislike = btnDislike.querySelector('.count');

    // Evento de clique no botão LIKE
    btnLike.addEventListener('click', () => {
        const jaCurtiu = btnLike.classList.contains('active');
        const jaDescurtiu = btnDislike.classList.contains('active');

        if (jaCurtiu) {
            // Remove o like se clicar novamente
            btnLike.classList.remove('active');
            countLike.textContent = parseInt(countLike.textContent) - 1;
        } else {
            // Adiciona o like
            btnLike.classList.add('active');
            countLike.textContent = parseInt(countLike.textContent) + 1;

            // Se o dislike estava marcado, remove automaticamente
            if (jaDescurtiu) {
                btnDislike.classList.remove('active');
                countDislike.textContent = parseInt(countDislike.textContent) - 1;
            }
        }
    });

    // Evento de clique no botão DISLIKE
    btnDislike.addEventListener('click', () => {
        const jaDescurtiu = btnDislike.classList.contains('active');
        const jaCurtiu = btnLike.classList.contains('active');

        if (jaDescurtiu) {
            // Remove o dislike se clicar novamente
            btnDislike.classList.remove('active');
            countDislike.textContent = parseInt(countDislike.textContent) - 1;
        } else {
            // Adiciona o dislike
            btnDislike.classList.add('active');
            countDislike.textContent = parseInt(countDislike.textContent) + 1;

            // Se o like estava marcado, remove automaticamente
            if (jaCurtiu) {
                btnLike.classList.remove('active');
                countLike.textContent = parseInt(countLike.textContent) - 1;
            }
        }
    });
});