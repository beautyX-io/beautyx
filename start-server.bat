@echo off
echo KoreanTrend Shorts 웹 서버를 시작합니다...
echo.
echo 브라우저에서 http://localhost:8000 으로 접속하세요
echo.
echo 서버를 중지하려면 Ctrl+C를 누르세요
echo.

REM Python이 설치되어 있는지 확인
python --version >nul 2>&1
if %errorlevel% == 0 (
    echo Python을 사용하여 서버를 시작합니다...
    python -m http.server 8000
) else (
    echo Python이 설치되어 있지 않습니다.
    echo.
    echo 대안 방법:
    echo 1. Node.js가 설치되어 있다면: npx http-server -p 8000
    echo 2. VS Code Live Server 확장 사용
    echo 3. 다른 로컬 서버 도구 사용
    echo.
    pause
)
