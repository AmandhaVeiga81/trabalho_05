// Função para abrir e fechar modais
function toggleModal(modalId) {
    const modal = document.getElementById(modalId);
    modal.style.display = (modal.style.display === "block") ? "none" : "block";
}

// Fechar modal ao clicar fora dele
window.onclick = function(event) {
    if (event.target.className === 'modal') {
        event.target.style.display = "none";
    }
}

// Função para as sessões de menu
function openSection(name) {
    alert("Abrindo " + name + "... Aqui você veria a lista de produtos!");
}

// Sistema de Avaliação por Estrelas
const stars = document.querySelectorAll('.star');
let selectedRating = 0;

stars.forEach(star => {
    star.addEventListener('click', () => {
        selectedRating = star.getAttribute('data-value');
        updateStars(selectedRating);
    });
});

function updateStars(rating) {
    stars.forEach(star => {
        if (star.getAttribute('data-value') <= rating) {
            star.classList.add('active');
        } else {
            star.classList.remove('active');
        }
    });
}

function sendReview() {
    if (selectedRating === 0) {
        alert("Por favor, selecione uma estrela antes de enviar!");
    } else {
        alert("Obrigado pela sua avaliação de " + selectedRating + " estrelas!");
    }
}