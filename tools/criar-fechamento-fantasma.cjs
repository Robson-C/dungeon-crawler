"use strict";
const fs=require('fs'),path=require('path'),root=path.resolve(__dirname,'..');
const dest=path.join(root,'tools/fechar-fantasma.cjs');if(fs.existsSync(dest))throw Error('Preserve finalized closing tool');
let s=fs.readFileSync(path.join(root,'tools/fechar-robo.cjs'),'utf8').replaceAll('robot','ghost').replaceAll('Robot','Ghost').replaceAll('ROBO','FANTASMA').replaceAll('ROBÔ','FANTASMA').replaceAll('Robô','Fantasma').replaceAll('A Autômato','B Marcado pela luta').replaceAll('Fantasma A','Fantasma B');
s=s.replace("production.blocker={active:false,previousCode:'usage_limit_reached',resolution:'User changed account; all missing sources received, inspected and applied'};","production.blocker={active:false};production.opacity={body:.7,clothing:.7,sourceAlphaUnmodified:true,selection:'style.css #preview ghost selector',world:'ghost renderer multiplies caller alpha; weapon independent',decoy:.35};");
s=s.replace('animationSources:70,nativeBrowser:false','animationSources:70,animationAttempts:73,identitySources:10,nativeBrowser:false');
fs.writeFileSync(dest,s);
