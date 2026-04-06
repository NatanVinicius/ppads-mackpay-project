MACKPAY CHECKOUT - SISTEMA DE PAGAMENTO

--------------------------------------------------

1. DESCRIÇÃO DO PROJETO

O MackPay Checkout é uma aplicação web desenvolvida para simular um fluxo real de pagamento online utilizando a plataforma Braintree (PayPal) em ambiente sandbox.

A aplicação permite realizar pagamentos utilizando:

- Cartão de crédito (Hosted Fields)
- Google Pay integrado via Braintree
- 3D Secure (validação adicional de segurança)
- Backend em Node.js (Express)

O sistema foi desenvolvido como atividade prática acadêmica com foco em integração de APIs, segurança e arquitetura web.

--------------------------------------------------

2. TECNOLOGIAS UTILIZADAS

- Node.js
- Express
- Braintree SDK (Sandbox)
- HTML / CSS / JavaScript
- Google Pay API (Sandbox - via Braintree)

--------------------------------------------------

3. COMO EXECUTAR O PROJETO

IMPORTANTE:
O projeto está configurado exclusivamente para ambiente sandbox da Braintree.
As credenciais já estão configuradas, não sendo necessário alterar o arquivo .env.

PASSOS:

1. Baixar o projeto (ZIP ou repositório)

2. Abrir o terminal na pasta do projeto

3. Instalar as dependências:

npm install

4. Iniciar o servidor:

npm start

5. Acessar no navegador:

http://localhost:3000

--------------------------------------------------

4. COMO UTILIZAR A APLICAÇÃO

OPÇÃO 1 - PAGAMENTO COM CARTÃO:

Utilize os dados abaixo:

Número do cartão:
4111 1111 1111 1111

Validade:
12/30

CVV:
123

Valor sugerido:
150.00

PASSOS:

1. Preencher os dados do cartão
2. Informar o valor da transação
3. Clicar em "Pagar com cartão"

Fluxo executado:

- Tokenização do cartão (Hosted Fields)
- Validação de segurança (3D Secure)
- Envio da transação para o backend
- Processamento via Braintree (Sandbox)

--------------------------------------

OPÇÃO 2 - PAGAMENTO COM GOOGLE PAY:

PASSOS:

1. Clicar no botão "Google Pay"
2. Selecionar um método de pagamento salvo
3. Confirmar a transação

Fluxo executado:

- Inicialização do Google Pay via SDK do Braintree
- Criação do Payment Data Request
- Tokenização do pagamento pelo Google Pay
- Recebimento de nonce (paymentMethodNonce)
- Envio da transação para o backend
- Processamento via Braintree (Sandbox)

--------------------------------------------------

5. ARQUITETURA DA SOLUÇÃO

A aplicação segue o modelo cliente-servidor:

[ Navegador ]
        ↓
[ Frontend (HTML/CSS/JS) ]
        ↓
[ Backend Node.js (Express) ]
        ↓
[ API Braintree Sandbox ]

Componentes:

Frontend:
Responsável pela interface do usuário e integração com o SDK da Braintree (Hosted Fields + Google Pay)

Backend:
Responsável por gerar o client token e processar a transação

Braintree:
Gateway de pagamento (sandbox) responsável pela validação, tokenização e simulação da autorização

--------------------------------------------------

6. SEGURANÇA

A aplicação utiliza boas práticas de segurança:

- Hosted Fields: iFrames seguros injetados pelo SDK do Braintree para coleta de dados sensíveis
- Google Pay: os dados de pagamento são processados diretamente pelo Google, sem exposição ao frontend ou backend
- Tokenização de dados sensíveis (nonce)
- 3D Secure 2.0 para autenticação do usuário
- Integração com gateway seguro (sandbox)

--------------------------------------------------

7. FUNCIONALIDADES IMPLEMENTADAS

- Pagamento com cartão de crédito (Hosted Fields)
- Pagamento com Google Pay (via Braintree)
- Integração com Braintree (Sandbox)
- Autenticação 3D Secure (3DS)
- Tokenização segura de dados (nonce)
- Validação de campos
- Interface responsiva
- Backend com Node.js

--------------------------------------------------

8. PERSISTÊNCIA DE DADOS

Atualmente a aplicação não utiliza banco de dados.

Como evolução acadêmica futura, pode-se implementar:

- Armazenamento de transações
- Histórico de pagamentos
- Integração com banco de dados (MongoDB, SQLite, etc.)

--------------------------------------------------

9. CONTROLE DE VERSÃO

O projeto utiliza Git para versionamento de código.

Sugestão de versionamento para entrega:

git tag v1.0

--------------------------------------------------

10. TESTES REALIZADOS

- Teste com cartão sandbox da Braintree
- Teste de fluxo com Google Pay (Sandbox)
- Execução do fluxo completo de pagamento
- Validação de respostas de sucesso e erro
- Testes de usabilidade da interface

--------------------------------------------------

11. INTEGRANTES DO GRUPO

- Victor de Oliveira Semedo
- Nome do aluno 2
- Nome do aluno 3

--------------------------------------------------

12. CONSIDERAÇÕES FINAIS

O projeto demonstra na prática a integração com um gateway de pagamento moderno utilizando múltiplos métodos de pagamento em ambiente sandbox, abordando:

- Segurança de dados
- Arquitetura cliente-servidor
- Integração com APIs externas (Braintree e Google Pay)
- Experiência do usuário

A aplicação encontra-se funcional e pronta para apresentação acadêmica.

--------------------------------------------------