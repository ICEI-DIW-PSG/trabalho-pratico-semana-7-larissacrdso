// Estrutura de dados dos livros
const livros = [
    {
        titulo: "A Hipótese do Amor",
        imagem: "a hipotese.jpg",
        descricao: "Um namoro de mentira entre cientistas onde todas as teorias calculadas sobre o amor são postas à prova.",
        detalhes: "Olive Smith, aluna do doutorado em Biologia da Universidade Stanford, acredita na ciência, não em algo incontrolável como o amor..."
    },
    {
        titulo: "A Razão do Amor",
        imagem: "a razao.jpg",
        descricao: "Dois rivais do xadrez frente a frente, pondo em jogo o coração deles.",
        detalhes: "A carreira de Bee Königswasser está indo de mal a pior. Quando surge um processo seletivo para liderar um projeto..."
    },
    {
        titulo: "Amor Teoricamente",
        imagem: "amor teori.jpg",
        descricao: "Dois físicos rivais colidem em meio a disputas acadêmicas e namoros de mentira.",
        detalhes: "Elsie Hannaway é uma física teórica que passou anos de sua vida moldando diferentes versões de si mesma..."
    }
];

// --- Código para a página inicial ---
const containerLivros = document.querySelector('.row');

if(containerLivros) {
    containerLivros.innerHTML = ''; // Limpa qualquer conteúdo repetido

    livros.forEach(livro => {
        const col = document.createElement('div');
        col.className = 'col-lg-4 col-md-6 col-sm-10 d-flex justify-content-center mx-auto';
        col.innerHTML = `
            <div class="card h-100 shadow-sm border-0">
                <img src="${livro.imagem}" class="card-img-top rounded" alt="${livro.titulo}" style="height:400px; object-fit:cover;">
                <div class="card-body text-center">
                    <h5 class="card-title fw-bold">${livro.titulo}</h5>
                    <p class="card-text">${livro.descricao}</p>
                    <a href="detalhes.html?titulo=${encodeURIComponent(livro.titulo)}" class="btn btn-dark btn-lg">Ver detalhes</a>
                </div>
            </div>
        `;
        containerLivros.appendChild(col);
    });
}
