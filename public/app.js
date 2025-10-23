echo       if (status === "pago" ^|^| status === "pag") {
echo         showMsg("Pagamento confirmado! Redirecionando...", "green");
echo         setTimeout(() => (window.location.href = "pagina-protegida.html"), 1200);
echo       } else {
echo         showMsg("Pagamento pendente. Redirecionando ao Mercado Pago...", "orange");
echo         setTimeout(() => (window.location.href = MERCADO_PAGO_LINK), 2000);
echo       }
echo     } catch (err) {
echo       if (err.code === "auth/user-not-found") {
echo         showMsg("Usuário não encontrado. Cadastre-se.", "orange");
echo       } else {
echo         showMsg("Erro: " + err.message, "red");
echo       }
echo     }
echo   });
echo }
echo.
echo // CADASTRO
echo if (registerBtn) {
echo   registerBtn.addEventListener("click", async () => {
echo     const email = emailInput.value.trim();
echo     const senha = senhaInput.value.trim();
echo     if (!email ^|^| !senha) return showMsg("Preencha e-mail e senha.", "red");
echo.
echo     try {
echo       const { user } = await createUserWithEmailAndPassword(auth, email, senha);
echo       await sendEmailVerification(user);
echo       showMsg("Cadastro feito! Verifique seu e-mail e efetue o pagamento.", "green");
echo       setTimeout(() => (window.location.href = MERCADO_PAGO_LINK), 2000);
echo     } catch (err) {
echo       showMsg("Erro no cadastro: " + err.message, "red");
echo     }
echo   });
echo }
echo.
echo // RECUPERAÇÃO DE SENHA
echo if (recuperarBtn) {
echo   recuperarBtn.addEventListener("click", async () => {
echo     const email = emailInput.value.trim();
echo     if (!email) return showMsg("Digite seu e-mail.", "red");
echo     try {
echo       await sendPasswordResetEmail(auth, email);
echo       showMsg("Link de redefinição enviado!", "green");
echo     } catch (err) {
echo       showMsg("Erro ao enviar link: " + err.message, "red");
echo     }
echo   });
echo }
) >> public\app.js
