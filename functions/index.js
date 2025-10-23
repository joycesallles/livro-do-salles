/**
 * Este código roda no SERVIDOR (Firebase Cloud Functions) 
 * e pode acessar seu banco de dados e usuários com privilégios de administrador.
 */
const functions = require('firebase-functions');
const admin = require('firebase-admin');

// 1. INICIALIZAÇÃO DO ADMIN SDK
// No ambiente Cloud Functions, o Firebase autentica a função automaticamente.
admin.initializeApp();


// 2. EXPORTAR UMA FUNÇÃO DE EXEMPLO (Chamada por URL)
// Esta é uma função HTTPS que você pode chamar de qualquer lugar, 
// como um teste simples para garantir que o Admin SDK funcione.
exports.adminTeste = functions.https.onRequest(async (request, response) => {
    
    // --- Exemplo de Lógica de Servidor ---
    // Você pode usar 'admin.firestore()' para ler dados 
    // ou 'admin.auth()' para gerenciar usuários.
    
    try {
        const db = admin.firestore();
        // Acessa o Firestore com privilégios de administrador
        const clientesSnapshot = await db.collection('clientes').limit(1).get();
        
        if (!clientesSnapshot.empty) {
            response.status(200).send("Admin SDK funcionando! Conseguiu acessar o Firestore.");
        } else {
            response.status(200).send("Admin SDK funcionando! Tabela 'clientes' está vazia.");
        }
        
    } catch (error) {
        // Se houver qualquer erro de acesso ou permissão, ele será capturado aqui.
        response.status(500).send(`ERRO NO SERVIDOR: ${error.message}`);
    }
});