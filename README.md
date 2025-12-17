Sapori del Mondo | Website Completo de Pizzaria
🌎 Visão Geral do Projeto

Este projeto é um website completo e responsivo, desenvolvido para uma pizzaria fictícia chamada "Sapori del Mondo" (Sabores do Mundo). O objetivo principal é fornecer uma experiência de usuário limpa e funcional, integrando informações institucionais, um menu detalhado, formulários de contato e, o mais importante, um sistema de pedidos automatizado via formulário com cálculos e direcionamento para o WhatsApp.
✨ Tecnologias Utilizadas

O projeto é baseado nas tecnologias fundamentais do desenvolvimento web front-end:

    HTML5: Estrutura semântica e acessível das páginas.

    CSS3: Estilização moderna, responsividade (Media Queries) e aplicação do design system baseado nas cores da bandeira italiana (verde, vermelho e branco).

    JavaScript: Implementação da lógica de cálculo dinâmico na página de pedidos.

🔑 Principais Funcionalidades

O site é dividido em quatro páginas principais, cada uma com foco em uma etapa da jornada do cliente:
1. Página Inicial (index.html)

    Apresentação: Cabeçalho de impacto com o nome e slogan.

    Navegação: Links claros para todas as áreas do site.

    Destaques do Menu: Seção de cards promocionais para atrair o cliente a ver o menu completo.

2. Menu Completo (menu.html)

    Organização: Cardápio abrangente dividido em categorias (Pizzas, Especiais da Casa, Esfihas, Doces e Bebidas).

    Nomenclatura Criativa: Pizzas com nomes ligados ao conceito "Sabores do Mundo" (ex: Rota do Ouro, Mar Mediterrâneo).

    Navegação Rápida: Índice de links internos para saltar entre as categorias.

3. Contato e Localização (contato.html)

    Suporte: Formulário de contato para dúvidas, reservas e feedback.

    Localização: Detalhes de endereço, telefone e horários de funcionamento.

    Mapa Interativo: Incorporação do Google Maps (<iframe>) para fácil localização do estabelecimento.

4. Sistema de Pedidos (pedido.html e pedido.js)

    Formulário Abrangente: Coleta de dados do cliente (cadastro para pedidos futuros) e detalhes de entrega.

    Lógica de Cálculo (JavaScript):

        Soma dinâmica dos preços dos itens selecionados (checkboxes e inputs de quantidade).

        Cálculo fictício da Taxa de Entrega baseado no Bairro/CEP informado.

        Cálculo do Total a Pagar (Subtotal + Taxa).

    Conversão: Ao finalizar, o sistema compila todos os dados em uma única mensagem e direciona o usuário para o WhatsApp da pizzaria, garantindo um processo de pedido rápido e eficiente.

📦 Como Visualizar o Projeto

Para rodar este projeto localmente, siga os passos:

    Clone o Repositório:
    Bash

git clone [https://alianorafael-ti.github.io/pizzaria-sapori-del-mondo/]

