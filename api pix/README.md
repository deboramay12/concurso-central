# Módulo de Integração PIX - Nitro Pagamentos

Este módulo facilita a criação de pagamentos via PIX utilizando a API da Nitro Pagamentos Hub. Ele encapsula a lógica de formatação de dados, geração de cobrança e consulta de status.

## Como Usar

### 1. Incluir o Script

Adicione o arquivo `pix_service.js` ao seu projeto e importe-o no seu HTML antes do seu script principal.

```html
<script src="../../api pix/pix_service.js"></script>
```

### 2. Inicializar o Serviço

No seu script JavaScript, instancie a classe `PixService` com sua chave pública e privada.

```javascript
const pixService = new PixService('SUA_PUBLIC_KEY', 'SUA_PRIVATE_KEY');
```

### 3. Criar uma Transação

Chame o método `createTransaction` passando os dados do cliente e do produto.

```javascript
async function gerarPix() {
    const customerData = {
        name: "João da Silva",
        email: "joao@email.com",
        cpf: "123.456.789-00",
        phone: "(11) 99999-9999"
    };

    const productData = {
        title: "Nome do Produto",
        price: "R$ 39,90" // Aceita string formatada ou número
    };

    try {
        const result = await pixService.createTransaction(customerData, productData);
        
        if (result.success && result.data && result.data.pix_code) {
            const pixCode = result.data.pix_code;
            const transactionId = result.data.id;
            
            console.log("Código PIX:", pixCode);
            console.log("ID da Transação:", transactionId);
            
            // Iniciar monitoramento
            iniciarMonitoramento(transactionId);
        }
    } catch (error) {
        alert("Erro: " + error.message);
    }
}
```

### 4. Consultar Status

Você pode verificar se o pagamento foi realizado usando o ID da transação.

```javascript
async function iniciarMonitoramento(id) {
    const checkInterval = setInterval(async () => {
        const statusData = await pixService.getTransactionStatus(id);
        if (statusData && statusData.success && statusData.data.status === 'pago') {
            clearInterval(checkInterval);
            alert("Pagamento Confirmado!");
            window.location.href = "sucesso.html";
        }
    }, 5000);
}
```

## Dependências

Este módulo não possui dependências externas para funcionar (apenas `fetch` nativo do navegador).
Para gerar a imagem do QR Code visualmente, você pode usar uma API externa ou a biblioteca `qrcode.js`.

---
**Atualizado em: 09/04/2026**
