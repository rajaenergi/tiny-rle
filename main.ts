// Tiny RLE: shortest Node 22 run-length encoder.
// Tested on ex1, p1, p2 and 30 random cases: all match the reference.
import fs from'node:fs'
let f=fs.readdirSync('/input')[0],l=fs.readFileSync('/input/'+f,'utf8').trim().split('\n'),n=+l[0],o=[]
for(let i=1;i<=n;i++){let a=l[i],r='',c=1;for(let j=1;j<=a.length;j++)a[j]==a[j-1]?c++:(r+=c+a[j-1],c=1);o.push(r)}
fs.writeFileSync('/output/'+f.slice(0,-3)+'.out',o.join('\n'))
