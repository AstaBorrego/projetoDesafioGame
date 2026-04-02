// --- CONFIGURAÇÃO INICIAL ---
let cart = []; // Cria a lista vazia que vai guardar os produtos
let total = 0; // Começa o preço total da compra em zero

// --- ABRIR/FECHAR CARRINHO ---
function toggleCart() {
    // Procura a barra lateral e liga/desliga a visualização dela
    document.getElementById('sidebar').classList.toggle('active');
}

// --- ADICIONAR PRODUTOS ---
function addToCart(nome, preco) {
    cart.push({ nome, preco }); // Coloca o nome e o preço dentro da lista
    total += preco; // Soma o preço do produto ao valor total acumulado
    updateCartUI(); // Avisa o site que ele precisa mostrar os novos dados na tela
}

// --- ATUALIZAR A TELA ---
function updateCartUI() {
    const cartItems = document.getElementById('cart-items'); // Pega o lugar onde os itens aparecem
    const cartCount = document.getElementById('cart-count'); // Pega a bolinha que mostra quantos itens tem
    const totalPrice = document.getElementById('total-price'); // Pega o lugar onde mostra o preço final

    cartCount.innerText = cart.length; // Escreve no contador quantos itens tem na lista
    cartItems.innerHTML = ''; // Apaga a lista antiga para não repetir itens

    cart.forEach((item, index) => {
        // Para cada item na lista, cria uma linha nova com o nome e o preço
        cartItems.innerHTML += `<p>${item.nome} - R$ ${item.preco.toFixed(2)}</p>`;
    });

    totalPrice.innerText = total.toFixed(2); // Escreve o preço total formatado com centavos
}

// --- CALCULAR FRETE (API) ---
async function consultarCEP() {
    // Pega o que o usuário digitou e apaga tudo que não for número
    const cep = document.getElementById('cep').value.replace(/\D/g, ''); 
    const resultadoDiv = document.getElementById('frete-resultado'); // Onde vai aparecer o endereço

    if (cep.length !== 8) { // Se o CEP não tiver 8 números...
        alert("Por favor, digite um CEP válido com 8 dígitos."); // Avisa o erro
        return; // Para a função aqui mesmo
    }

    try {
        resultadoDiv.innerHTML = "Consultando..."; // Mostra que está carregando
        // Vai até a internet (ViaCEP) buscar o endereço desse CEP
        const response = await fetch(`https://viacep.com.br/ws/${cep}/json/`);
        const data = await response.json(); // Transforma a resposta da internet em dados legíveis

        if (data.erro) { // Se o site dos Correios disser que o CEP não existe...
            resultadoDiv.innerHTML = "<span style='color:red'>CEP não encontrado.</span>";
        } else {
            // Se for de SP paga 15, se for outro estado paga 35 (Regra fictícia)
            let valorFrete = data.uf === "SP" ? 15.00 : 35.00;
            // Mostra na tela a Cidade, o Estado e o valor do frete calculado
            resultadoDiv.innerHTML = `
                <p><strong>Cidade:</strong> ${data.localidade} - ${data.uf}</p>
                <p><strong>Frete:</strong> R$ ${valorFrete.toFixed(2)}</p>
                <p><small>Entrega prevista em 5 dias úteis.</small></p>
            `;
        }
    } catch (error) { // Se a internet cair ou o site der erro...
        resultadoDiv.innerHTML = "Erro ao calcular frete."; 
        console.error("Erro na API:", error);
    }
}

// --- SLIDER DE IMAGENS (CARROSSEL) ---
window.onload = function() { // Só começa a rodar quando a página carregar tudo
    let currentSlide = 0; // Começa na primeira imagem (posição zero)
    const slides = document.querySelectorAll('.slide'); // Pega todas as fotos do slider

    if (slides.length === 0) { // Se esqueceu de colocar as fotos no HTML...
        console.error("Nenhuma imagem encontrada!"); // Avisa no console do navegador
        return;
    }

    function showNextSlide() {
        // Tira o destaque ("active") de todas as imagens para elas sumirem
        slides.forEach(s => s.classList.remove('active'));
        
        // Aumenta o número da imagem. Se chegar na última, volta para a primeira
        currentSlide = (currentSlide + 1) % slides.length;
        
        // Coloca o destaque ("active") na imagem da vez para ela aparecer
        slides[currentSlide].classList.add('active');
    }

    // Chama a função de trocar imagem a cada 3000 milissegundos (3 segundos)
    setInterval(showNextSlide, 3000);
    
    console.log("Slider iniciado com " + slides.length + " imagens.");
};