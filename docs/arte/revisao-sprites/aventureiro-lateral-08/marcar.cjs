'use strict';
const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto');
const rig=require('../humano-esqueleto-01/rig.js'),obs=require('./observacoes.json');
const hash=f=>crypto.createHash('sha256').update(fs.readFileSync(path.join(__dirname,f))).digest('hex');
// Leitura da prancha sem arma. Mão distante oculta nos extremos.
const poses={},regions={cabelo:[],couro:[],manga:[],capa:[]};
const grips=rig.cycle.map(p=>[...p.near.hand,p.angle]);
for(const {i} of rig.cycle){
 const q=obs.poses['5:'+i],phase=i%4;
 const hip=[[159,142],[160,154],[159,142],[159,140]][phase];
 const shoulder=[[166,90],[171,104],[173,90],[176,87],[178,89],[178,102],[174,90],[171,88]][i];
 const elbow=[[150,120],[154,134],[164,124],[169,123],[175,125],[172,136],[162,123],[153,121]][i];
 const free=[null,null,[132,151],[119,137],[116,136],[126,150],[132,149],null][i];
 const support=phase===0?'flight':i<4?'near':'far';
 poses['5:'+i]={phase:i,support,sole:[null,[209,263],[158,263],null][phase],hip,shoulder,elbow,free,
  kneeNear:q.near.knee,kneeFar:q.far.knee,near:q.near.boot,far:q.far.boot};
 const dy=[0,12,0,-2][phase];
 regions.cabelo.push([161,30+dy,32,18]);
 regions.couro.push([Math.round(grips[i][0])-21,Math.round(grips[i][1])-5,14,12]);
 regions.manga.push([elbow[0]-7,elbow[1]-22,16,10]);
 regions.capa.push([143,73+dy,31,13]);
}
fs.writeFileSync(path.join(__dirname,'marcos.json'),JSON.stringify({id:'human-adventurer',sha256:hash('previa-50.webp'),fullHash:hash('previa.webp'),poses,grips,regions},null,2)+'\n');
