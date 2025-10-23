// Supondo que você esteja lidando com Firebase ou algo semelhante para verificar o status do pagamento
// A parte do Firebase pode variar de acordo com o seu código, então vou manter essa parte genérica

// Verificação do status de pagamento
const status = docSnap.exists() ? (docSnap.data().status_pagamento || "").toLowerCase() : "pendente";

// Condição para redirecionamento, verificando o status do pagamento
if (status === "pendente") {
    // Se o status for "pendente", avisamos ao usuário para completar o cadastro
    alert("Complete seu cadastro antes de prosseguir com o pagamento.");
    // Aqui você pode redirecionar o usuário para a tela de cadastro, caso queira
    // window.location.href = "/paginaCadastro"; // Descomente se quiser redirecionar para o cadastro
} else {
    // Se o status não for pendente, redireciona para a página de pagamento
    window.location.href = "/paginaPagamento";
}
