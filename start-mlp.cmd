@echo off
powershell.exe -NoProfile -ExecutionPolicy RemoteSigned -File "%~dp0start-mlp.ps1" %*
exit /b %ERRORLEVEL%
