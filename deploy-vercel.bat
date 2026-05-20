@echo off
set PATH=C:\Program Files\nodejs;%PATH%
"C:\Program Files\nodejs\npm.cmd" install -g vercel --force
"C:\Users\KimSour-PC\AppData\Roaming\npm\vercel.cmd" --version

vercel login
vercel --prod --confirm
