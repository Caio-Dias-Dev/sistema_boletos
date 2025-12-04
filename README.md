# sistema_boletos
🧾 Sistema Simples de Login e Geração de Boleto

Este projeto demonstra um fluxo básico de autenticação e geração de boletos, ideal para estudos, testes funcionais e validação de requisitos. O sistema simula o processo completo desde o login até a emissão do boleto, permitindo que o usuário interaja com todas as etapas principais de forma simples e objetiva.

🚀 Funcionalidades

Login com e-mail e senha
O usuário acessa o sistema mediante autenticação. Credenciais válidas liberam a tela principal; credenciais inválidas resultam em mensagens de erro.

Tela principal com ação de geração de boleto
Após a autenticação, o usuário pode solicitar um boleto através de um botão dedicado.

Validação de dados
O sistema simula a validação das informações necessárias para gerar o boleto.

Exibição e simulação de download de boleto
Quando a validação é concluída com sucesso, o boleto é exibido na interface e disponibilizado para download simulado.

🎯 Objetivo do Projeto

O objetivo é fornecer um ambiente simples para:

Realizar testes funcionais dos principais fluxos do sistema.

Estudar cenários positivos e negativos comuns em sistemas de autenticação e emissão de documentos.

Compreender e validar um fluxo básico de interação entre usuário e sistema.

Praticar o uso de HTML, CSS e JavaScript em um projeto modular e organizado.

🧪 Casos de Teste Funcionais

O sistema foi projetado para permitir a avaliação de diferentes situações relacionadas ao login e à geração de boletos. A seguir estão os cinco casos de teste funcionais contemplados:

✔ 1. Login bem-sucedido

Verifica se o sistema autentica corretamente o usuário quando e-mail e senha válidos são informados.

❌ 2. Login com senha incorreta

Garante que o sistema bloqueia o acesso quando as credenciais são inválidas e exibe mensagem de erro.

⚠ 3. Acesso à geração de boleto sem login

Testa se o sistema impede que o usuário acesse a funcionalidade de geração de boleto sem estar autenticado.

🧾 4. Geração de boleto válida

Confirma que o sistema valida os dados corretamente e exibe o boleto quando tudo está conforme esperado.

❌ 5. Falha na geração de boleto por dados inválidos

Simula erro de validação para verificar se o sistema impede a emissão do boleto e apresenta uma mensagem adequada.

Esses casos de teste cobrem tanto cenários positivos quanto negativos, permitindo validar o comportamento geral do sistema em diferentes condições de uso.

🛠️ Tecnologias Utilizadas

HTML5 – Estrutura das telas

CSS3 – Estilização e layout

JavaScript – Regras de negócio e validações simuladas

Não há backend real; todas as validações são realizadas no frontend para manter a simplicidade e foco nos testes funcionais.

📌 Como Executar

Faça o download ou clone este repositório.

Garanta que os arquivos index.html, style.css e script.js estejam na mesma pasta.

Abra o arquivo index.html diretamente no navegador.

Utilize as credenciais de teste:

E-mail: teste@empresa.com

Senha: 123456
