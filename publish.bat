@echo off
REM ============================================================
REM  Nucsen 一键发布 — 双击这个文件即可
REM  绕过 PowerShell 执行策略限制
REM ============================================================
powershell.exe -ExecutionPolicy Bypass -File "%~dp0publish.ps1"
