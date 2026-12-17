@echo off
chcp 65001 >nul
title Jianshu Site Starter - 24001011008

echo ============================================
echo   Jianshu Site (San Ji Xiang Mu)
echo   24001011008 Wan Chao Ran
echo ============================================
echo.

cd /d "%~dp0jianshu-site"

echo [1/2] Starting backend server (port 3000)...
start /min cmd /c "npm start"

echo [2/2] Opening pages in 3 seconds...
timeout /t 3 /nobreak >nul
start "" http://localhost:8008
start "" http://localhost:8008/admin/admin.html

echo.
echo Started!
echo   Front-end : http://localhost:8008
echo   Admin     : http://localhost:8008/admin/admin.html
echo   Login     : admin / admin123
echo.
echo (Keep the minimized window open. Close it to stop the server.)
pause
