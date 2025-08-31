document.addEventListener('DOMContentLoaded', () => {
    const isUserLoggedIn = () => {
        return localStorage.getItem('user') !== null;
    };


    // ===== LÓGICA DO CARRINHO DE COMPRAS =====

    const addToCartButtons = document.querySelectorAll('.add-to-cart-btn');
    const cartCounter = document.getElementById('cart-counter');

    let cart = JSON.parse(localStorage.getItem('cart')) || [];

    const updateCartCounter = () => {
        const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
        cartCounter.textContent = totalItems;
    };
    
    const saveCart = () => {
        localStorage.setItem('cart', JSON.stringify(cart));
    };

    const addToCart = (product) => {
        const existingProductIndex = cart.findIndex(item => item.id === product.id);

        if (existingProductIndex > -1) {
            cart[existingProductIndex].quantity += 1;
        } else {
            cart.push({ ...product, quantity: 1 });
        }
        
        saveCart();
        updateCartCounter();
        
        console.log(`${product.name} foi adicionado ao carrinho.`);
        alert(`${product.name} foi adicionado ao carrinho!`);
    };

    // Adiciona o evento de clique a cada botão
    addToCartButtons.forEach(button => {
        button.addEventListener('click', (event) => {
            
            // ===== A NOVA CONDIÇÃO ESTÁ AQUI =====
            if (isUserLoggedIn()) {
                // Se o utilizador estiver logado, continua a lógica normal
                const productCard = event.target.closest('.product-card');

                const product = {
                    id: productCard.dataset.id,
                    name: productCard.dataset.name,
                    price: parseFloat(productCard.dataset.price),
                    image: productCard.dataset.image
                };

                addToCart(product);
            } else {
                alert("Por favor, faça login para adicionar produtos ao carrinho.");
                window.location.href = 'login.html'; // Redireciona para a página de login
            }
        });
    });

    // Inicia o contador com os valores já salvos ao carregar a página
    updateCartCounter();

}); // Fim do 'DOMContentLoaded'