document.addEventListener('DOMContentLoaded', () => {
    const confirmButton = document.getElementById('confirm-button');
    const registerButton = document.getElementById('register-button');
    const statusMessage = document.getElementById('status-message');

    if (confirmButton) {
        confirmButton.addEventListener('click', () => {
            statusMessage.textContent = 'Botão Confirmar clicado!';
            console.log('Botão Confirmar clicado!');
            // Adicione aqui a lógica para o botão Confirmar
        });
    }

    if (registerButton) {
        registerButton.addEventListener('click', () => {
            statusMessage.textContent = 'Botão Cadastrar clicado!';
            console.log('Botão Cadastrar clicado!');
            // Adicione aqui a lógica para o botão Cadastrar
        });
    }

    // Exemplo de como você pode adicionar mais lógica aqui, se necessário.
    // Por exemplo, se você quiser manter alguma funcionalidade de login antiga ou adicionar nova.
});
