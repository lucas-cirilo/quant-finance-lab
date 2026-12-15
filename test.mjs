import assert from 'node:assert/strict';
import {analyze} from './metrics.mjs';
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-12, a+' != '+b);
let a=analyze([100,110,100]);
near(a.total,0);near(a.returns[0],.1);near(a.returns[1],-1/11);near(a.maxDrawdown,-1/11);near(a.logs.reduce((s,x)=>s+x,0),0);near(a.volatility,Math.abs(.1+1/11)/Math.sqrt(2));
a=analyze([50,50,50]);near(a.volatility,0);near(a.maxDrawdown,0);
a=analyze([100,90,80,120]);near(a.maxDrawdown,-.2);near(a.total,.2);
for(const invalid of [[1,0,2],[1,2],[1,NaN,2],[1,-2,3]])assert.throws(()=>analyze(invalid));
console.log('All metric tests passed.');
