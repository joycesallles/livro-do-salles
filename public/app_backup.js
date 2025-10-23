// Importações do Firebase
import { initializeApp } from "https://www.gstatic.com/firebasejs/9.1.0/firebase-app.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/9.1.0/firebase-analytics.js";
import { getAuth, signInWithEmailAndPassword, createUserWithEmailAndPassword, sendPasswordResetEmail } from "https://www.gstatic.com/firebasejs/9.1.0/firebase-auth.js";
import { getFirestore, doc, getDoc, setDoc } from "https://www.gstatic.com/firebasejs/9.1.0/firebase-firestore.js";

// Configuração do Firebase
const firebaseConfig = {
  apiKey: "AIzaSyDbhjGOIczvCUMvjjU0PUWgY-u5_DwpwXg",
  authDomain: "livro-do-salles.firebaseapp.com",
  projectId: "livro-do-salles",
  storageBucket: "livro-do-salles.firebasestorage.app",
  messagingSenderId: "656574024497",
  appId: "1:656574024497:web:b92b53adf3e80389cefe10",
  measurementId: "G-0PD42CRE25"
};

// Inicialização do Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const auth = getAuth(app);
const db = getFirestore(app);

// Variável de mensagem
const msg = document.getElementById("mensagem");

// 🔹 Função de login
function entrar() {
    const email = document.getElementById("email").value;
    const senha = document.getElementById("senha").value;
    const ADMIN_EMAIL = "cosmesallles17@gmail.com";

    signInWithEmailAndPassword(auth, email, senha)
        .then(({ user }) => {
            if (user.emailVerified) {
                if (user.email === ADMIN_EMAIL) {
                    msg.style.color = "green";
                    msg.innerText = "Login de Administrador confirmado! Redirecionando...";
                    setTimeout(() => {
                        window.location.href = "https://meuslivrossalles.netlify.app/";
                    }, 1500);
                    return;
                }

                const docRef = doc(db, "clientes", user.uid);
                getDoc(docRef).then((docSnap) => {
                    const status = docSnap.exists() ? docSnap.data().status_pagamento : 'false';
                    if (status.toLowerCase() === 'pago' || status.toLowerCase() === 'pag') {
                        msg.style.color = "green";
                        msg.innerText = "Login confirmado! Redirecionando...";
                        setTimeout(() => {
                            window.location.href = "https://meuslivrossalles.netlify.app/";
                        }, 1500);
                    } else {
                        msg.style.color = "orange";
                        msg.innerText = "Acesso Negado. Redirecionando para pagamento.";
                        setTimeout(() => {
                            window.location.href = "pagar.html";
                        }, 1500);
                    }
                });

            } else {
                msg.style.color = "orange";
                msg.innerText = "Verifique seu e-mail antes de continuar.";
            }
        })
        .catch(err => {
            msg.style.color = "red";
            msg.innerText = "Erro: " + err.message;
        });
}

// 🔹 Função de cadastro
function cadastrar() {
    const email = document.getElementById("email").value;
    const senha = document.getElementById("senha").value;

    createUserWithEmailAndPassword(auth, email, senha)
        .then(async ({ user }) => {
            await setDoc(doc(db, "clientes", user.uid), {
                email: user.email,
                status_pagamento: "pendente",
                createdAt: new Date()
            });

            msg.style.color = "green";
            msg.innerText = "Cadastro realizado com sucesso! Verifique seu e-mail.";
        })
        .catch(err => {
            msg.style.color = "red";
            msg.innerText = "Erro no cadastro: " + err.message;
        });
}

// 🔹 Função de recuperação de senha
function recuperarSenha() {
    const email = document.getElementById("email").value;
    if (!email) {
        msg.style.color = "orange";
        msg.innerText = "Por favor, digite seu e-mail para recuperar a senha.";
        return;
    }

    sendPasswordResetEmail(auth, email)
        .then(() => {
            msg.style.color = "green";
            msg.innerText = "E-mail de recuperação de senha enviado para " + email + ".";
        })
        .catch(err => {
            msg.style.color = "red";
            msg.innerText = "Erro ao enviar e-mail de recuperação: " + err.message;
        });
}

// 🔹 Event Listeners
const cadastrarButton = document.getElementById("cadastrarButton");
const entrarButton = document.getElementById("entrarButton");
const recuperarSenhaButton = document.getElementById("recuperarSenhaButton");
const togglePassword = document.getElementById("togglePassword");
const senhaInput = document.getElementById("senha");

if (cadastrarButton) cadastrarButton.addEventListener("click", cadastrar);
if (entrarButton) entrarButton.addEventListener("click", entrar);
if (recuperarSenhaButton) recuperarSenhaButton.addEventListener("click", recuperarSenha);
if (togglePassword && senhaInput) {
    togglePassword.addEventListener("click", () => {
        const type = senhaInput.getAttribute("type") === "password" ? "text" : "password";
        senhaInput.setAttribute("type", type);
        togglePassword.innerText = type === "password" ? "👁️" : "🙈";
    });
}
// Importações do Firebase
import { initializeApp } from "https://www.gstatic.com/firebasejs/9.1.0/firebase-app.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/9.1.0/firebase-analytics.js";
import { getAuth, signInWithEmailAndPassword, createUserWithEmailAndPassword, sendPasswordResetEmail } from "https://www.gstatic.com/firebasejs/9.1.0/firebase-auth.js";
import { getFirestore, doc, getDoc, setDoc } from "https://www.gstatic.com/firebasejs/9.1.0/firebase-firestore.js";

// Configuração do Firebase
const firebaseConfig = {
  apiKey: "AIzaSyDbhjGOIczvCUMvjjU0PUWgY-u5_DwpwXg",
  authDomain: "livro-do-salles.firebaseapp.com",
  projectId: "livro-do-salles",
  storageBucket: "livro-do-salles.firebasestorage.app",
  messagingSenderId: "656574024497",
  appId: "1:656574024497:web:b92b53adf3e80389cefe10",
  measurementId: "G-0PD42CRE25"
};

// Inicialização do Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const auth = getAuth(app);
const db = getFirestore(app);

// Variável de mensagem
const msg = document.getElementById("mensagem");

// 🔹 Função de login
function entrar() {
    const email = document.getElementById("email").value;
    const senha = document.getElementById("senha").value;
    const ADMIN_EMAIL = "cosmesallles17@gmail.com";

    signInWithEmailAndPassword(auth, email, senha)
        .then(({ user }) => {
            if (user.emailVerified) {
                if (user.email === ADMIN_EMAIL) {
                    msg.style.color = "green";
                    msg.innerText = "Login de Administrador confirmado! Redirecionando...";
                    setTimeout(() => {
                        window.location.href = "https://meuslivrossalles.netlify.app/";
                    }, 1500);
                    return;
                }

                const docRef = doc(db, "clientes", user.uid);
                getDoc(docRef).then((docSnap) => {
                    const status = docSnap.exists() ? docSnap.data().status_pagamento : 'false';
                    if (status.toLowerCase() === 'pago' || status.toLowerCase() === 'pag') {
                        msg.style.color = "green";
                        msg.innerText = "Login confirmado! Redirecionando...";
                        setTimeout(() => {
                            window.location.href = "https://meuslivrossalles.netlify.app/";
                        }, 1500);
                    } else {
                        msg.style.color = "orange";
                        msg.innerText = "Acesso Negado. Redirecionando para pagamento.";
                        setTimeout(() => {
                            window.location.href = "pagar.html";
                        }, 1500);
                    }
                });

            } else {
                msg.style.color = "orange";
                msg.innerText = "Verifique seu e-mail antes de continuar.";
            }
        })
        .catch(err => {
            msg.style.color = "red";
            msg.innerText = "Erro: " + err.message;
        });
}

// 🔹 Função de cadastro
function cadastrar() {
    const email = document.getElementById("email").value;
    const senha = document.getElementById("senha").value;

    createUserWithEmailAndPassword(auth, email, senha)
        .then(async ({ user }) => {
            await setDoc(doc(db, "clientes", user.uid), {
                email: user.email,
                status_pagamento: "pendente",
                createdAt: new Date()
            });

            msg.style.color = "green";
            msg.innerText = "Cadastro realizado com sucesso! Verifique seu e-mail.";
        })
        .catch(err => {
            msg.style.color = "red";
            msg.innerText = "Erro no cadastro: " + err.message;
        });
}

// 🔹 Função de recuperação de senha
function recuperarSenha() {
    const email = document.getElementById("email").value;
    if (!email) {
        msg.style.color = "orange";
        msg.innerText = "Por favor, digite seu e-mail para recuperar a senha.";
        return;
    }

    sendPasswordResetEmail(auth, email)
        .then(() => {
            msg.style.color = "green";
            msg.innerText = "E-mail de recuperação de senha enviado para " + email + ".";
        })
        .catch(err => {
            msg.style.color = "red";
            msg.innerText = "Erro ao enviar e-mail de recuperação: " + err.message;
        });
}

// 🔹 Event Listeners
const cadastrarButton = document.getElementById("cadastrarButton");
const entrarButton = document.getElementById("entrarButton");
const recuperarSenhaButton = document.getElementById("recuperarSenhaButton");
const togglePassword = document.getElementById("togglePassword");
const senhaInput = document.getElementById("senha");

if (cadastrarButton) cadastrarButton.addEventListener("click", cadastrar);
if (entrarButton) entrarButton.addEventListener("click", entrar);
if (recuperarSenhaButton) recuperarSenhaButton.addEventListener("click", recuperarSenha);
if (togglePassword && senhaInput) {
    togglePassword.addEventListener("click", () => {
        const type = senhaInput.getAttribute("type") === "password" ? "text" : "password";
        senhaInput.setAttribute("type", type);
        togglePassword.innerText = type === "password" ? "👁️" : "🙈";
    });
}
