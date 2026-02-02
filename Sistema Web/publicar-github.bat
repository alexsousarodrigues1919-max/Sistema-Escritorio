@echo off
echo ========================================
echo   PUBLICAR NO GITHUB - SCRIPT RAPIDO
echo ========================================
echo.

echo [1/7] Verificando Git...
git --version
if errorlevel 1 (
    echo ERRO: Git nao esta instalado!
    echo Baixe em: https://git-scm.com/downloads
    pause
    exit
)
echo OK: Git instalado!
echo.

echo [2/7] Inicializando repositorio...
git init
echo.

echo [3/7] Adicionando arquivos...
git add .
echo.

echo [4/7] Fazendo commit inicial...
git commit -m "Initial commit: Sistema Empresarial completo"
echo.

echo [5/7] Configure o remote:
echo Digite a URL do seu repositorio GitHub:
echo Exemplo: https://github.com/seu-usuario/sistema-empresarial.git
set /p REPO_URL="URL: "
echo.

echo [6/7] Adicionando remote...
git remote add origin %REPO_URL%
git branch -M main
echo.

echo [7/7] Publicando no GitHub...
echo ATENCAO: Voce precisara autenticar!
echo Use seu usuario e Personal Access Token como senha
echo.
pause
git push -u origin main
echo.

echo ========================================
echo   PUBLICADO COM SUCESSO!
echo ========================================
echo.
echo Acesse seu repositorio em:
echo %REPO_URL%
echo.
pause
