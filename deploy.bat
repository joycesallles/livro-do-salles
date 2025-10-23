@echo off

REM ================================================================================
REM SCRIPT DE DEPLOY AUTOMATIZADO PARA PROJETO FIREBASE (WINDOWS)
REM ================================================================================

REM IMPORTANTE: ANTES DE EXECUTAR ESTE SCRIPT, CERTIFIQUE-SE DE TER FEITO O SEGUINTE:
REM 1. Baixou todos os arquivos fornecidos e os colocou na estrutura correta.
REM 2. Editou public/firebase-config.js com suas credenciais do Firebase.
REM 3. Editou .firebaserc com o ID do seu projeto Firebase.
REM 4. Editou functions/index.js com seu Access Token do Mercado Pago.
REM 5. Editou functions/index.js com seu E-MAIL e sua SENHA DE APP (NÃO A SENHA NORMAL) para o Nodemailer.
REM    (Se você não fez o passo 5, o envio de e-mails não funcionará!)


echo ================================================================================
echo INICIANDO O PROCESSO DE DEPLOY DO FIREBASE
echo ================================================================================

REM Navegar para a pasta functions e instalar dependências
echo.
echo ================================================================================
echo PASSO 1: INSTALANDO DEPENDENCIAS DAS FIREBASE FUNCTIONS
echo ================================================================================
cd functions
IF %ERRORLEVEL% NEQ 0 (
    echo ERRO: Nao foi possivel entrar na pasta 'functions'. Certifique-se de que ela existe.
    pause
    exit /b %ERRORLEVEL%
)

echo Executando npm install...
npm install
IF %ERRORLEVEL% NEQ 0 (
    echo ERRO: Falha ao instalar dependencias das Functions. Verifique sua conexao e o package.json.
    pause
    exit /b %ERRORLEVEL%
)
cd ..

echo Dependencias das Functions instaladas com sucesso!

echo.
echo ================================================================================
echo PASSO 2: REALIZANDO O DEPLOY DO PROJETO FIREBASE
echo ================================================================================

REM Fazer o deploy completo do projeto
echo Executando firebase deploy...
firebase deploy
IF %ERRORLEVEL% NEQ 0 (
    echo ERRO: Falha ao fazer o deploy do Firebase. Verifique as mensagens de erro acima.
    pause
    exit /b %ERRORLEVEL%
)

echo.
echo ================================================================================
echo DEPLOY CONCLUIDO COM SUCESSO!
echo ================================================================================

pause
