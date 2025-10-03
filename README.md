[![Open in Visual Studio Code](https://classroom.github.com/assets/open-in-vscode-2e0aaae1b6195c2367325f4f02e2d04e9abb55f0b24a779b69b11b9e10269abc.svg)](https://classroom.github.com/online_ide?assignment_repo_id=20876073&assignment_repo_type=AssignmentRepo)
# Trabalho Prático 05 - Semanas 7 e 8

**Páginas de detalhes dinâmicas**

Nessa etapa, vamos evoluir o trabalho anterior, acrescentando a página de detalhes, conforme o  projeto escolhido. Imagine que a página principal (home-page) mostre um visão dos vários itens que existem no seu site. Ao clicar em um item, você é direcionado pra a página de detalhes. A página de detalhe vai mostrar todas as informações sobre o item do seu projeto. seja esse item uma notícia, filme, receita, lugar turístico ou evento.

Leia o enunciado completo no Canvas. 

**IMPORTANTE:** Assim como informado anteriormente, capriche na etapa pois você vai precisar dessa parte para as próximas semanas. 

**IMPORTANTE:** Você deve trabalhar e alterar apenas arquivos dentro da pasta **`public`,** mantendo os arquivos **`index.html`**, **`styles.css`** e **`app.js`** com estes nomes, conforme enunciado. Deixe todos os demais arquivos e pastas desse repositório inalterados. **PRESTE MUITA ATENÇÃO NISSO.**

## Informações Gerais

- Nome: Larissa Cardoso Soares 
- Matricula: 902511 
- Proposta de projeto escolhida: Pessoas e Produções 
- Breve descrição sobre seu projeto: O projeto fala sobre a escritora Ali Hazelwood e suas obras.

## Print da Home-Page

![home page](image.png)

## Print da página de detalhes do item

![detalhes](image-1.png)

## Cole aqui abaixo a estrutura JSON utilizada no app.js

```javascript
const livros = [
    {
        titulo: "A Hipótese do Amor",
        imagem: "a hipotese.jpg",
        descricao: "Um namoro de mentira entre cientistas onde todas as teorias calculadas sobre o amor são postas à prova.",
        detalhes: "Olive Smith, aluna do doutorado em Biologia da Universidade Stanford, acredita na ciência, não em algo incontrolável como o amor. Depois de sair algumas vezes com Jeremy, ela percebe que sua melhor amiga gosta dele e decide juntá-los. Para mostrar que está feliz com essa escolha, Olive precisa ser convincente: afinal, cientistas exigem provas.Sem muitas opções, ela resolve inventar um namoro de mentira e, num momento de pânico, beija o primeiro homem que vê pela frente. O problema é que esse homem é Adam Carlsen, um jovem professor de prestígio – conhecido por levar os alunos às lágrimas. Por isso, Olive fica chocada quando o tirano dos laboratórios concorda em levar adiante a farsa e fingir ser seu namorado. De repente, seu pequeno experimento parece perigosamente próximo da combustão e aquela pequena possibilidade científica, que era apenas uma hipótese sobre o amor, transforma-se em algo totalmente inesperado."
    },
    {
        titulo: "A Razão do Amor",
        imagem: "a razao.jpg",
        descricao: "Dois rivais do xadrez frente a frente, pondo em jogo o coração deles.",
        detalhes: "A carreira de Bee Königswasser está indo de mal a pior. Quando surge um processo seletivo para liderar um projeto de neuroengenharia da Nasa, ela se faz a pergunta que sempre guiou sua vida: o que Marie Curie faria? Participaria, é claro. Depois de conquistar a vaga, Bee descobre que precisará trabalhar com Levi Ward é um desafio que a mãe da física moderna nunca precisou enfrentar. Tudo bem, Levi é alto e lindo, com olhos verdes incríveis. E, aparentemente, está sempre pronto para salvá-la quando ela mais precisa. Mas ele também deixou bastante claro o que pensa de Bee quando os dois estavam no doutorado: rivais trabalham melhor quando estão cada um em sua própria galáxia, muito, muito distantes. Quando o projeto começa a ficar conturbado, Bee não sabe se é seu córtex cerebral lhe pregando peças, mas pode jurar que Levi está apoiando suas decisões, endossando suas ideias... e devorando-a com aqueles olhos. Só de pensar nas possibilidades, ela já fica com os neurônios em polvorosa. Quando chega a hora de se decidir e arriscar seu coração, só há uma pergunta que realmente importa: o que Bee Königswasser fará?"
    },
    {
        titulo: "Amor Teoricamente",
        imagem: "amor teori.jpg",
        descricao: "Dois físicos rivais colidem em meio a disputas acadêmicas e namoros de mentira.",
        detalhes: "Elsie Hannaway é uma física teórica que passou anos de sua vida moldando diferentes versões de si mesma. Em alguns dias, ela trabalha como professora adjunta, na esperança de conseguir um emprego melhor. Em outros, compensa seu ridículo salário oferecendo serviços de namorada de mentira, aproveitando sua habilidade de se adaptar exatamente ao que os outros querem dela. Apesar das dificuldades, ela consegue equilibrar bem seu cuidadoso “Elsie-verso”... até que ele começa a desabar. E o culpado é Jack Smith, o irritante e atraente irmão mais velho de seu cliente favorito, que acaba se revelando um importante físico experimental e um possível obstáculo para o emprego dos sonhos de Elsie. Ela está pronta para uma guerra declarada de sabotagens acadêmicas, mas não está nem um pouco preparada para aqueles olhares demorados e penetrantes. E logo ela percebe que não precisa fingir ser outra pessoa quando está com Jack. Será que ser atraída pela órbita de um cientista vai enfim fazê-la colocar em prática suas mais secretas teorias sobre o amor?"
    }
];

// --- Código para index.html ---
const containerIndex = document.getElementById('livrosContainer');
if (containerIndex) {
    containerIndex.innerHTML = livros.map(livro => `
        <div class="col-lg-4 col-md-6 col-sm-10 d-flex justify-content-center mx-auto">
            <div class="card h-100 shadow-sm border-0">
                <img src="${livro.imagem}" class="card-img-top rounded" alt="${livro.titulo}" style="height:400px; object-fit:cover;">
                <div class="card-body text-center">
                    <h5 class="card-title fw-bold">${livro.titulo}</h5>
                    <p class="card-text">${livro.descricao}</p>
                    <a href="detalhes.html?titulo=${encodeURIComponent(livro.titulo)}" class="btn btn-dark btn-lg">Ver detalhes</a>
                </div>
            </div>
        </div>
    `).join('');
}

// --- Código para detalhes.html ---
const detalheContainer = document.getElementById('detalheLivro');
if (detalheContainer) {
    const params = new URLSearchParams(window.location.search);
    const titulo = params.get('titulo');
    const livro = livros.find(l => l.titulo === titulo);

    if (livro) {
        detalheContainer.innerHTML = `
            <h1 class="display-4 fw-bold mb-4">${livro.titulo}</h1>
            <img src="${livro.imagem}" alt="${livro.titulo}" class="img-fluid rounded mb-4" style="max-height:500px; object-fit:cover;">
            <p class="lead">${livro.detalhes}</p>
            <a href="index.html" class="btn btn-dark btn-lg mt-3">Voltar</a>
        `;
    } else {
        detalheContainer.innerHTML = `
            <h2>Livro não encontrado</h2>
            <a href="index.html" class="btn btn-dark btn-lg mt-3">Voltar</a>
        `;
    }
}
```