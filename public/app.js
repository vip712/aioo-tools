const $=id=>document.getElementById(id);
const cfg=()=>window.AIOO_CONFIG||{wallets:{},contact:{},walletList:[]};
let LANG='en';
const T={
 en:{updated:'Updated ',liveFail:'Live prices unavailable; tools still calculate with sample rates. Check your exchange.',loading:'Loading…',feeFail:'Could not load fees. Try again, or open mempool.space.',gasFail:'Public node unavailable. Try again shortly.',fast:'Fast (about 10 min)',mid:'Medium (about 30 min)',slow:'Slow (about 1 hour)',economy:'Economy',minimum:'Minimum',perTx:'typical transfer about ',gasNow:'Current gas price',transfer:'Plain transfer (21,000 gas) about ',pasteFirst:'Paste an address first.',fillAll:'Fill in buy price, sell price and quantity.',profit:'Profit',loss:'Loss',change:'change',copied:'Copied',copy:'Copy address',notConfigured:'payment address not configured for this network.',sendTo:'Send',saveTxid:'After sending, keep the TxID and message it to Telegram support',forConfirm:'for confirmation.',otherNets:'Other networks: see the Pay section (EVM, BTC, XMR).',consult:'consultation',lowestFee:'TRC-20, lowest network fee',wlSaved:'Saved in this browser: ',wlNote:'The waitlist backend is being connected. Message @aiiox_bot on Telegram to register now, and you will hear first at launch.',qrAlt:'QR code',payQrAlt:'Payment QR code',walletQr:'receiving QR code',checkNet:'Scan or copy the address. Check the network matches before sending; keep the TxID for confirmation.',resultHere:'Result appears here.'},
 zh:{updated:'更新于 ',liveFail:'实时价格加载失败；工具仍可用示例价格计算，请以交易所为准。',loading:'加载中…',feeFail:'费率加载失败，请稍后重试，或访问 mempool.space。',gasFail:'公共节点暂不可用，请稍后重试。',fast:'快（约 10 分钟）',mid:'中（约 30 分钟）',slow:'慢（约 1 小时）',economy:'经济',minimum:'最低',perTx:'普通转账约 ',gasNow:'当前 Gas 价格',transfer:'普通转账（21,000 gas）约 ',pasteFirst:'先粘贴地址。',fillAll:'请填完买入价、卖出价与数量。',profit:'盈利',loss:'亏损',change:'涨跌幅',copied:'已复制',copy:'复制地址',notConfigured:'该网络收款地址未配置。',sendTo:'请转',saveTxid:'转完保存 TxID，发送给 Telegram 客服',forConfirm:'确认。',otherNets:'其他网络付款请看下方付款区（EVM / BTC / XMR 均可）。',consult:'咨询',lowestFee:'TRC-20，网络费最低',wlSaved:'已保存在此浏览器：',wlNote:'候补名单后端正在接入。现在可通过 Telegram @aiiox_bot 登记，上线时第一时间通知你。',qrAlt:'二维码',payQrAlt:'收款二维码',walletQr:'收款二维码',checkNet:'扫码或复制地址转账，务必核对网络一致；转账后保存 TxID 以便确认。',resultHere:'结果显示在这里。'}
};
const WL={
 USDT_TRC20:{en:['USDT · TRC-20 (Tron)','Lowest network fee. Send on TRC-20 only.'],zh:['USDT · TRC-20（波场）','手续费最低，推荐优先使用。转账时务必选 TRC-20 网络。']},
 EVM:{en:['USDT / USDC / ETH · EVM chains','One address for Ethereum, BNB Chain, Polygon, Arbitrum and Optimism. Send on the chain your wallet is on; the wrong chain can lose funds.'],zh:['USDT / USDC / ETH · EVM 多链','同一地址适用于 Ethereum、BNB Chain、Polygon、Arbitrum、Optimism。务必选与你钱包一致的网络，选错可能丢币。']},
 BTC_SEGWIT:{en:['Bitcoin · BTC (SegWit bc1)','Preferred address, lower fees.'],zh:['Bitcoin · BTC（SegWit bc1）','优先使用，手续费更低。']},
 BTC_LEGACY:{en:['Bitcoin · BTC (Legacy)','Older address format; receives normally.'],zh:['Bitcoin · BTC（Legacy）','旧格式地址，同样可正常收款。']},
 XMR:{en:['Monero · XMR','Send on the Monero network to this address.'],zh:['Monero · XMR（门罗币）','请使用 XMR 网络直接转到此地址。']}
};
let prices={BTC:97000,ETH:3400,USDT:1,USDC:1,USD:1,CNY:7.2,EUR:0.92};
let btcFees=null,ethGwei=null;
const t=()=>T[LANG];
const fmt=(n,d)=>Number(n).toLocaleString('en-US',{maximumFractionDigits:d==null?2:d});
const stamp=()=>t().updated+new Date().toLocaleTimeString(LANG==='zh'?'zh-CN':'en-GB');
async function loadPrices(){
  try{
    const r=await fetch("https://api.coingecko.com/api/v3/simple/price?ids=bitcoin,ethereum,tether,usd-coin&vs_currencies=usd,cny,eur&include_24hr_change=true");
    const d=await r.json();
    prices={BTC:d.bitcoin.usd,ETH:d.ethereum.usd,USDT:d.tether.usd,USDC:d["usd-coin"].usd,USD:1,CNY:d.tether.cny||7.2,EUR:d.tether.eur||0.92};
    window._rates={USD:1,CNY:d.bitcoin.cny/d.bitcoin.usd,EUR:d.bitcoin.eur/d.bitcoin.usd};
    $("pxBtc").textContent='$'+fmt(d.bitcoin.usd,0); $("pxEth").textContent='$'+fmt(d.ethereum.usd,0);
    const cb=d.bitcoin.usd_24h_change,ce=d.ethereum.usd_24h_change;
    const chg=v=>{ const a=Math.abs(v).toFixed(2); return (a==='0.00'?'· ':v>=0?'▲ ':'▼ ')+a+'% 24h'; };
    $("chgBtc").textContent=chg(cb); $("chgBtc").className='chg '+(cb>=0?'up':'down');
    $("chgEth").textContent=chg(ce); $("chgEth").className='chg '+(ce>=0?'up':'down');
    $("livePrice").textContent=stamp();
    heroConvert(); renderFeeUsd(); renderGasUsd();
  }catch(e){ $("livePrice").textContent=t().liveFail; }
}
function rate(sym){ if(["USD","CNY","EUR"].includes(sym)) return window._rates?window._rates[sym]:prices[sym]/prices.USD; return prices[sym]; }
function doConvert(amt,f,to){
  let usdVal=["USD","CNY","EUR"].includes(f)? amt/(window._rates?window._rates[f]:1) : amt*prices[f];
  return ["USD","CNY","EUR"].includes(to)? usdVal*(window._rates?window._rates[to]:1) : usdVal/prices[to];
}
function convertPrice(){ const amt=parseFloat($("convAmount").value)||0,f=$("convFrom").value,to=$("convTo").value;
  $("convResult").innerHTML=`<b>${fmt(amt,6)} ${f} ≈ ${fmt(doConvert(amt,f,to),6)} ${to}</b>`; }
function heroConvert(){ const el=$("heroConvOut"); if(!el) return; const amt=parseFloat($("heroConvAmt").value)||0,f=$("heroConvFrom").value,to=$("heroConvTo").value;
  el.textContent=`${fmt(amt,6)} ${f} ≈ ${fmt(doConvert(amt,f,to),6)} ${to}`; }
function txUsd(satvb){ return satvb*140/1e8*prices.BTC; }
function renderFeeUsd(){ if(!btcFees) return;
  $("heroBtcFee").textContent=btcFees.fastestFee+' sat/vB'; $("heroBtcFeeUsd").textContent='≈ $'+fmt(txUsd(btcFees.fastestFee));
  $("heroBtcFeeSlow").textContent=btcFees.hourFee+' sat/vB'; $("heroBtcFeeSlowUsd").textContent='≈ $'+fmt(txUsd(btcFees.hourFee));
  $("btcFee").innerHTML=`<b>${t().fast}: ${btcFees.fastestFee} sat/vB</b> · ${t().perTx}$${fmt(txUsd(btcFees.fastestFee))}<br><b>${t().mid}: ${btcFees.halfHourFee} sat/vB</b> · ${t().perTx}$${fmt(txUsd(btcFees.halfHourFee))}<br><b>${t().slow}: ${btcFees.hourFee} sat/vB</b> · ${t().perTx}$${fmt(txUsd(btcFees.hourFee))}<br>${t().economy}: ${btcFees.economyFee} · ${t().minimum}: ${btcFees.minimumFee} sat/vB`;
  $("btcFeeStamp").textContent=stamp()+' · mempool.space';
}
async function loadBtcFee(){ try{ const r=await fetch("https://mempool.space/api/v1/fees/recommended"); btcFees=await r.json(); renderFeeUsd(); }
  catch(e){ $("btcFee").textContent=t().feeFail; } }
function renderGasUsd(){ if(ethGwei==null) return; const eth=ethGwei*21000/1e9;
  $("heroGas").textContent=ethGwei.toFixed(2)+' Gwei'; $("heroGasUsd").textContent='≈ $'+fmt(eth*prices.ETH);
  $("ethGas").innerHTML=`${t().gasNow}: <b>${ethGwei.toFixed(2)} Gwei</b><br>${t().transfer}<b>${eth.toFixed(6)} ETH</b> · ≈ $${fmt(eth*prices.ETH)}`;
  $("ethGasStamp").textContent=stamp()+' · ethereum-rpc.publicnode.com';
}
async function loadEthGas(){ try{ const r=await fetch("https://ethereum-rpc.publicnode.com",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({jsonrpc:"2.0",method:"eth_gasPrice",params:[],id:1})}); const d=await r.json(); ethGwei=parseInt(d.result,16)/1e9; renderGasUsd(); }
  catch(e){ $("ethGas").textContent=t().gasFail; } }
async function loadSpark(){
  const c=$("spark"); if(!c) return; const ctx=c.getContext('2d');
  const draw=pts=>{ const w=c.width,h=c.height; ctx.clearRect(0,0,w,h); if(!pts||pts.length<2) return;
    const min=Math.min(...pts),max=Math.max(...pts),pad=(max-min)*.12||1;
    const X=i=>i/(pts.length-1)*(w-8)+4, Y=v=>h-6-((v-min+pad)/(max-min+2*pad))*(h-14);
    ctx.beginPath(); pts.forEach((v,i)=>i?ctx.lineTo(X(i),Y(v)):ctx.moveTo(X(i),Y(v)));
    ctx.strokeStyle='#c9a45a'; ctx.lineWidth=2; ctx.stroke();
    ctx.lineTo(X(pts.length-1),h); ctx.lineTo(X(0),h); ctx.closePath();
    ctx.fillStyle='rgba(201,164,90,.12)'; ctx.fill();
    ctx.beginPath(); ctx.arc(X(pts.length-1),Y(pts[pts.length-1]),3.5,0,7); ctx.fillStyle='#c9a45a'; ctx.fill(); };
  try{ const r=await fetch("https://api.coingecko.com/api/v3/coins/bitcoin/market_chart?vs_currency=usd&days=1"); const d=await r.json(); draw(d.prices.map(p=>p[1])); }
  catch(e){ ctx.clearRect(0,0,c.width,c.height); ctx.beginPath(); ctx.setLineDash([5,6]); ctx.moveTo(4,c.height/2); ctx.lineTo(c.width-4,c.height/2); ctx.strokeStyle='rgba(201,164,90,.4)'; ctx.lineWidth=1.5; ctx.stroke(); }
}
function qrUrl(data,size){ return `https://api.qrserver.com/v1/create-qr-code/?size=${size||200}x${size||200}&data=${encodeURIComponent(data)}`; }
function makeQr(){ const tx=$("qrText").value.trim(); if(!tx){ $("qrResult").textContent=t().pasteFirst; return; }
  $("qrResult").innerHTML=`<img src="${qrUrl(tx,200)}" alt="${t().qrAlt}" width="180" height="180"><br><small>${tx.slice(0,64)}${tx.length>64?'…':''}</small>`; }
function calcProfit(){ const b=parseFloat($("buyPrice").value),s=parseFloat($("sellPrice").value),q=parseFloat($("qty").value);
  if(!b||!s||!q){ $("profitResult").textContent=t().fillAll; return; }
  const pnl=(s-b)*q,pct=((s-b)/b*100).toFixed(2);
  $("profitResult").innerHTML=`${pnl>=0?t().profit:t().loss}: <b style="color:${pnl>=0?'var(--p-green)':'var(--p-red)'}">${pnl>=0?'+':''}${fmt(pnl)}</b> · ${t().change} ${pct}%`; }
function walletFor(net){ return cfg().wallets[net]||""; }
function uriPrefixFor(net){
  if(net==="BTC"||net==="BTC_SEGWIT"||net==="BTC_LEGACY") return "bitcoin:";
  if(net==="XMR") return "monero:";
  if(net==="ETH"||net==="EVM"||String(net).includes("ERC20")||String(net).includes("BEP20")||String(net).includes("POLYGON")||String(net).includes("ARBITRUM")||String(net).includes("OPTIMISM")) return "ethereum:";
  return "";
}
function payData(net,addr){ const p=uriPrefixFor(net); return p? p+addr : addr; }
function copyAddr(text,btn){ const done=()=>{ if(btn){ const old=btn.textContent; btn.textContent=t().copied; setTimeout(()=>btn.textContent=old,1600);} };
  if(navigator.clipboard&&navigator.clipboard.writeText){ navigator.clipboard.writeText(text).then(done).catch(()=>prompt(t().copy+':',text)); }
  else prompt(t().copy+':',text); }
function makePayment(){ const amt=$("payAmount").value,net=$("payNetwork").value,addr=walletFor(net);
  if(!addr){ $("payResult").innerHTML=`<b>${amt} · ${net}</b><br>${t().notConfigured}`; return; }
  const data=payData(net,addr);
  $("payResult").innerHTML=`<img src="${qrUrl(data,220)}" alt="${t().payQrAlt}" width="180" height="180"><br><b>${amt} · ${net}</b><span class="addr">${addr}</span><button type="button" class="btn btn--sm" onclick="copyAddr('${addr}',this)">${t().copy}</button><br><small>${t().checkNet}</small>`; }
function quickPay(amt){ const netEl=$("payNetwork"); if(netEl) netEl.value="USDT_TRC20"; if($("payAmount")) $("payAmount").value=amt;
  const addr=walletFor("USDT_TRC20");
  if(!addr){ $("quickPayResult").innerHTML=`<b>${amt} USDT ${t().consult}</b>: ${t().notConfigured}`; return; }
  $("quickPayResult").innerHTML=`${t().sendTo} <b>${amt} USDT (${t().lowestFee})</b><br><img src="${qrUrl(addr,220)}" alt="${t().payQrAlt}" width="180" height="180"><span class="addr">${addr}</span><button type="button" class="btn btn--sm" onclick="copyAddr('${addr}',this)">${t().copy}</button><br><small>${t().otherNets} ${t().saveTxid} <a href="https://t.me/aiiox_bot" target="_blank" rel="noopener">@aiiox_bot</a> ${t().forConfirm}</small>`;
  $("quickPayResult").scrollIntoView({behavior:"smooth",block:"center"}); }
function renderWallets(){ const grid=$("walletGrid"); if(!grid) return; const list=cfg().walletList||[];
  grid.innerHTML=list.map(w=>{ const addr=walletFor(w.key); if(!addr) return "";
    const meta=(WL[w.key]&&WL[w.key][LANG])||[w.label,w.note||""];
    const data=(w.uriPrefix||"")+addr;
    return `<div class="card center"><h3 style="margin-top:0">${meta[0]}</h3><img class="wallet-qr" src="${qrUrl(data,220)}" alt="${meta[0]} ${t().walletQr}" width="200" height="200" loading="lazy"><div class="addr">${addr}</div><button type="button" class="btn btn--sm" onclick="copyAddr('${addr}',this)">${t().copy}</button><p class="muted" style="font-size:13.5px;margin-top:12px">${meta[1]}</p></div>`; }).join(""); }
function joinWaitlist(e){ e.preventDefault(); const c=$("wlContact").value.trim(); if(!c) return;
  try{ localStorage.setItem("aioo_waitlist",c); }catch(err){}
  $("wlResult").innerHTML=`<b>${t().wlSaved}${c}</b><br>${t().wlNote}`; }
function setLang(l){ LANG=l; document.documentElement.lang=l==='zh'?'zh-CN':'en';
  try{ localStorage.setItem('cr-lang',l); }catch(e){}
  ['langEn','langEnM'].forEach(id=>{const el=$(id); if(el) el.setAttribute('aria-pressed',l==='en');});
  ['langZh','langZhM'].forEach(id=>{const el=$(id); if(el) el.setAttribute('aria-pressed',l==='zh');});
  document.title=l==='zh'?'AIOO · 加密工具，费率逐项核实 — 免费计算器、费率对比、USDT 咨询':'AIOO · The Crypto Toolkit with Verified Fees — Free Calculators, Fee Comparison, USDT Consultation';
  document.querySelectorAll('[data-member-link]').forEach(a=>a.href='/members/?lang='+l);
  const mc=$("memberCta"); if(mc) mc.href='/members/?lang='+l;
  renderWallets(); renderFeeUsd(); renderGasUsd(); heroConvert();
  if($("livePrice")&&btcFees) $("livePrice").textContent=stamp();
}
document.querySelectorAll('.chip').forEach(ch=>ch.addEventListener('click',()=>{
  document.querySelectorAll('.chip').forEach(c=>c.setAttribute('aria-pressed','false'));
  ch.setAttribute('aria-pressed','true');
  const f=ch.dataset.filter;
  document.querySelectorAll('#toolGrid .card').forEach(card=>{ card.hidden=!(f==='all'||card.dataset.cat===f); });
}));
const menuBtn=$("menuBtn"),mobileMenu=$("mobileMenu");
menuBtn.addEventListener('click',()=>{ const open=mobileMenu.hidden; mobileMenu.hidden=!open; menuBtn.setAttribute('aria-expanded',open); });
mobileMenu.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{ mobileMenu.hidden=true; menuBtn.setAttribute('aria-expanded','false'); }));
['heroConvAmt','heroConvFrom','heroConvTo'].forEach(id=>{ const el=$(id); el.addEventListener('input',heroConvert); el.addEventListener('change',heroConvert); });
(function(){ let saved='en'; try{ saved=localStorage.getItem('cr-lang')||'en'; }catch(e){} setLang(saved.indexOf('zh')===0?'zh':'en'); })();
window.addEventListener("load",()=>{ loadPrices(); loadBtcFee(); loadEthGas(); loadSpark(); setInterval(loadPrices,60000); });
