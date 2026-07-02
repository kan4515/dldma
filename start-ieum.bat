@echo off
cd /d "%~dp0"
echo.
echo 이음 홈페이지 미리보기를 시작합니다.
echo 이 창을 닫으면 홈페이지도 꺼집니다.
echo 잠시 뒤 브라우저가 자동으로 열립니다.
echo.
start "" cmd /c "timeout /t 8 >nul && start http://127.0.0.1:3000"
"C:\Users\user\.cache\codex-runtimes\codex-primary-runtime\dependencies\node\bin\node.exe" ".\node_modules\next\dist\bin\next" dev --hostname 127.0.0.1 --port 3000
pause
