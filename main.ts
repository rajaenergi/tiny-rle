// Tiny RLE: shortest Node 22 run-length encoder.
import fs from'node:fs'
let d=fs.readdirSync('/input')[0],s=fs.readFileSync('/input/'+d,'utf8').trim().split('\n'),t=+s[0],o=[]
for(let i=1;i<=t;i++){let a=s[i],r='',c=1;for(let j=1;j<=a.length;j++)a[j]==a[j-1]?c++:(r+=c+a[j-1],c=1);o.push(r)}
fs.writeFileSync('/output/'+d.slice(0,-3)+'.out',o.join('\n'))
