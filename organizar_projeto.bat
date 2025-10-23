@echo off

REM ================================================================================
REM SCRIPT DE ORGANIZAÇÃO DO PROJETO FIREBASE (WINDOWS)
REM ================================================================================

REM IMPORTANTE: ANTES DE EXECUTAR ESTE SCRIPT:
REM 1. Certifique-se de que a pasta 'MeuProjetoFirebase' já existe na sua Área de Trabalho.
REM 2. Baixe TODOS os arquivos que eu te forneci e coloque-os DIRETAMENTE DENTRO da pasta 'MeuProjetoFirebase'.
REM    (Ou seja, os arquivos como index.html, app.js, firebase.json, deploy.bat, etc., devem estar soltos dentro de 'MeuProjetoFirebase').


echo ================================================================================
echo INICIANDO A ORGANIZACAO DA ESTRUTURA DO PROJETO FIREBASE
echo ================================================================================

REM Define o caminho da pasta do projeto na Área de Trabalho
SET PROJECT_ROOT="%USERPROFILE%\Desktop\MeuProjetoFirebase"

IF NOT EXIST %PROJECT_ROOT% (
    echo ERRO: A pasta %PROJECT_ROOT% nao foi encontrada.
    echo Por favor, crie a pasta 'MeuProjetoFirebase' na sua Area de Trabalho e coloque os arquivos dentro dela.
    pause
    exit /b 1
)

cd %PROJECT_ROOT%
IF %ERRORLEVEL% NEQ 0 (
    echo ERRO: Nao foi possivel acessar a pasta %PROJECT_ROOT%.
    pause
    exit /b 1
)

echo Navegou para: %CD%

REM 1. Criar as pastas public e functions se não existirem
echo.
echo Criando pastas 'public' e 'functions'...
mkdir public >nul 2>&1
mkdir functions >nul 2>&1
echo Pastas criadas ou ja existentes.

REM 2. Mover arquivos para a pasta public
echo.
echo Movendo arquivos do frontend para a pasta 'public'...
move index.html public\ >nul 2>&1
move payment.html public\ >nul 2>&1
move success.html public\ >nul 2>&1
move style.css public\ >nul 2>&1
move app.js public\ >nul 2>&1
move payment.js public\ >nul 2>&1
move success.js public\ >nul 2>&1
move firebase-config.js public\ >nul 2>&1
echo Arquivos do frontend movidos.

REM 3. Mover arquivos para a pasta functions
echo.
echo Movendo arquivos do backend para a pasta 'functions'...
move functions\index.js functions\ >nul 2>&1
move functions\package.json functions\ >nul 2>&1
move functions\.gitignore functions\ >nul 2>&1
echo Arquivos do backend movidos.

REM 4. Remover o arquivo deploy_firebase.sh (se existir, pois estamos no Windows)
REM echo.
REM echo Removendo deploy_firebase.sh (se existir)...
REM del deploy_firebase.sh >nul 2>&1

echo.
echo ================================================================================
echo ORGANIZACAO DA ESTRUTURA DO PROJETO CONCLUIDA!
echo ================================================================================

echo Agora, voce pode prosseguir com as edicoes manuais e o deploy.
pause

