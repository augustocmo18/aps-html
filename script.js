// Troca a cidade exibida na página "Como Descartar".
// Esconde todas as <section class="cidade"> e mostra apenas a selecionada.
function trocarCidade(select) {
    var cidades = document.querySelectorAll('.cidade');
    for (var i = 0; i < cidades.length; i++) {
        cidades[i].classList.remove('ativa');
    }

    var cidadeSelecionada = document.getElementById(select.value);
    if (cidadeSelecionada) {
        cidadeSelecionada.classList.add('ativa');
    }
}
