export function analyze(prices) {
  if (!Array.isArray(prices)||prices.length<3||prices.length>2000||prices.some(x=>typeof x!=="number"||!Number.isFinite(x)||x<=0)) throw new Error("Use 3–2000 positive finite prices.");
  const returns=prices.slice(1).map((p,i)=>p/prices[i]-1);
  if(returns.some(x=>!Number.isFinite(x)))throw new Error("Price ratios exceed numeric limits.");
  const logs=prices.slice(1).map((p,i)=>Math.log(p)-Math.log(prices[i]));
  const mean=returns.reduce((a,b)=>a+b,0)/returns.length;
  const volatility=Math.sqrt(returns.reduce((a,b)=>a+(b-mean)**2,0)/(returns.length-1));
  let peak=prices[0];const drawdowns=prices.map(p=>{peak=Math.max(peak,p);return p/peak-1});
  const cumulative=prices.map(p=>p/prices[0]-1);
  if(![mean,volatility,...cumulative].every(Number.isFinite))throw new Error("Metrics exceed numeric limits.");
  return {returns,logs,mean,volatility,drawdowns,cumulative,total:cumulative.at(-1),maxDrawdown:Math.min(...drawdowns)};
}
