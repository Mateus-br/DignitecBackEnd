document.addEventListener('DOMContentLoaded', () => {
  const form = document.querySelector('form');

  form.addEventListener('submit', async (event) => {
    event.preventDefault(); // Impede o recarregamento da página

    // Pega os dados do formulário
    const formData = new FormData(form);

    // Cria um objeto com os dados
    const data = {
      nomeProjeto: formData.get('nomeProjeto'),
      categoria: formData.get('categoria'),
      descricao: formData.get('descricao'),
      localizacao: formData.get('localizacao'),
      contato: formData.get('contato'),
      imagemCapa: formData.get('imagemCapa')?.name || null // só o nome da imagem
    };

    // Envia para o servidor
    try {
      const response = await fetch('http://localhost:3000/anuncios', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      });

      const result = await response.json();
      alert(result.message);
      form.reset(); // limpa o formulário
    } catch (error) {
      console.error('Erro ao cadastrar:', error);
      alert('Erro ao cadastrar o anúncio.');
    }
  });
});

async function pegarDados() {
  try{
    const resposta = await fetch("http://localhost:3000/anuncios", { method: "GET" });
    const conteudo = await resposta.json();
    console.log(conteudo);

    const container = document.querySelector("#lista-anuncios");
    container.innerHTML = conteudo.map(anuncio => `
      <div class="anuncio">
        <h2 class="nome-projeto">${anuncio.nomeProjeto}</h2>
        <p>${anuncio.descricao}</p>
        <p><strong>Categoria:</strong> ${anuncio.categoria}</p>
        <p><strong>Contato:</strong> ${anuncio.contato}</p>
      </div>
    `).join("");
  } catch (error) {
    console.error("Erro ao buscar anúncios:", error);
  }
}

pegarDados();