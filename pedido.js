document.addEventListener('DOMContentLoaded', () => {
    const orderForm = document.getElementById('orderForm');
    
    // Elementos de cálculo e resumo
    const itemInputs = document.querySelectorAll('.item-input, .item-input-qty');
    const subtotalDisplay = document.getElementById('subtotal');
    const taxaEntregaDisplay = document.getElementById('taxa-entrega');
    const totalPagarDisplay = document.getElementById('total-pagar');
    const bairroInput = document.getElementById('bairro');
    
    // Definição fictícia das taxas de entrega por bairro (Para a lógica)
    const taxasEntrega = {
        "Centro": 8.00,
        "Jardim Europa": 12.50,
        "Bairro Mundial": 5.00, // Nosso bairro fictício
        "Periferia Sul": 15.00,
        // Bairro Padrão caso não encontre
        "DEFAULT": 10.00 
    };

    /**
     * Calcula o subtotal dos produtos no formulário
     */
    function calcularSubtotal() {
        let subtotal = 0;
        
        itemInputs.forEach(input => {
            const isCheckbox = input.type === 'checkbox';
            const isQty = input.classList.contains('item-input-qty');
            
            if (isCheckbox && input.checked) {
                // Para checkboxes (Pizzas Grandes)
                subtotal += parseFloat(input.value);
            } else if (isQty) {
                // Para inputs de quantidade (Bebidas, Esfihas)
                const quantidade = parseInt(input.value) || 0;
                const precoUnitario = parseFloat(input.getAttribute('data-price'));
                subtotal += quantidade * precoUnitario;
            }
        });
        
        return subtotal;
    }

    /**
     * Calcula a taxa de entrega baseada no bairro
     */
    function calcularTaxaEntrega(bairro) {
        if (!bairro) return taxasEntrega.DEFAULT;
        
        // Normaliza o bairro para comparação (remove acentos, caixa baixa)
        const bairroNormalizado = bairro
            .normalize("NFD")
            .replace(/[\u0300-\u036f]/g, "")
            .toLowerCase()
            .trim();
        
        // Tenta encontrar uma correspondência exata
        for (const key in taxasEntrega) {
            const keyNormalizado = key.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
            if (bairroNormalizado.includes(keyNormalizado)) {
                return taxasEntrega[key];
            }
        }
        
        return taxasEntrega.DEFAULT;
    }

    /**
     * Atualiza todos os valores na tela
     */
    function atualizarResumo() {
        const subtotal = calcularSubtotal();
        const bairro = bairroInput.value;
        const taxa = calcularTaxaEntrega(bairro);
        const total = subtotal + taxa;
        
        subtotalDisplay.textContent = `R$ ${subtotal.toFixed(2).replace('.', ',')}`;
        taxaEntregaDisplay.textContent = `R$ ${taxa.toFixed(2).replace('.', ',')}`;
        totalPagarDisplay.textContent = `R$ ${total.toFixed(2).replace('.', ',')}`;
    }

    // Adiciona o listener para recalcular o resumo sempre que um campo de item ou bairro mudar
    itemInputs.forEach(input => {
        input.addEventListener('change', atualizarResumo);
        input.addEventListener('input', atualizarResumo); // Para inputs de quantidade
    });
    
    // Adiciona listener específico para o bairro (para recalcular a taxa)
    bairroInput.addEventListener('input', atualizarResumo);

    // Chama a função ao carregar a página para mostrar R$ 0,00 inicial
    atualizarResumo();


    /**
     * Lógica de envio ao WhatsApp
     */
    orderForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // 1. Coleta de dados
        const nome = document.getElementById('nome').value;
        const telefone = document.getElementById('telefone').value;
        const endereco = document.getElementById('endereco').value;
        const bairro = document.getElementById('bairro').value;
        const complemento = document.getElementById('complemento').value;
        const pagamento = document.getElementById('pagamento').value;
        const observacoes = document.getElementById('observacoes').value;
        
        // 2. Coleta de Itens e Resumo
        let itensPedidos = "";
        let subtotal = 0;
        
        itemInputs.forEach(input => {
            const isCheckbox = input.type === 'checkbox';
            const isQty = input.classList.contains('item-input-qty');
            
            if (isCheckbox && input.checked) {
                // Pizza
                const itemNome = input.parentElement.textContent.trim();
                itensPedidos += `1x ${itemNome}\n`;
                subtotal += parseFloat(input.value);
            } else if (isQty) {
                // Item com Quantidade
                const quantidade = parseInt(input.value) || 0;
                if (quantidade > 0) {
                    const precoUnitario = parseFloat(input.getAttribute('data-price'));
                    const itemNome = input.parentElement.textContent.trim().split('(')[0].trim();
                    itensPedidos += `${quantidade}x ${itemNome}\n`;
                    subtotal += quantidade * precoUnitario;
                }
            }
        });

        // Verifica se há itens no pedido
        if (subtotal === 0) {
            alert("Seu pedido está vazio! Por favor, selecione ao menos um item.");
            return;
        }

        const taxa = calcularTaxaEntrega(bairro);
        const total = subtotal + taxa;
        
        // 3. Montagem da Mensagem para WhatsApp
        const mensagem = `*🍕 NOVO PEDIDO - SAPORI DEL MONDO 🌎*\n\n` +
                         `*Dados do Cliente:*\n` +
                         `Nome: ${nome}\n` +
                         `Telefone: ${telefone}\n\n` +
                         `*Endereço de Entrega:*\n` +
                         `Rua: ${endereco}, N° ${complemento ? complemento : ''}\n` +
                         `Bairro: ${bairro}\n\n` +
                         `*Itens do Pedido:*\n` +
                         `${itensPedidos}\n` +
                         `*Observações:* ${observacoes || 'Nenhuma'}\n\n` +
                         `-----------------------------\n` +
                         `Subtotal: R$ ${subtotal.toFixed(2).replace('.', ',')}\n` +
                         `Taxa de Entrega: R$ ${taxa.toFixed(2).replace('.', ',')}\n` +
                         `*TOTAL: R$ ${total.toFixed(2).replace('.', ',')}*\n` +
                         `*Pagamento:* ${pagamento}`;
        
        // 4. Envio (SUBSTITUA AQUI PELO NÚMERO DA PIZZARIA)
        const numeroWhatsapp = "5511999999999"; // Exemplo: 55 (código país) 11 (DDD) 999999999 (número)
        const linkWhatsapp = `https://wa.me/${numeroWhatsapp}?text=${encodeURIComponent(mensagem)}`;
        
        // Abre o link em nova aba
        window.open(linkWhatsapp, '_blank');

        alert("Pedido enviado para o WhatsApp! Aguarde a confirmação.");
        
        // Opcional: Limpar formulário após envio (descomente se quiser)
        // orderForm.reset(); 
    });
});