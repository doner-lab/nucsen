@echo off
REM ============================================================
REM  Nucsen one-click deploy - double-click to run
REM  Bypasses PowerShell execution policy
REM ============================================================
powershell.exe -NoProfile -ExecutionPolicy Bypass -File "%~dp0publish.ps1"
