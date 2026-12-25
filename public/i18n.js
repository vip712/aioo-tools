/* AIOO i18n: default English, toggle to Chinese. Dictionary maps zh -> en. */
window.AIOO_LANG = localStorage.getItem('aioo-lang') || 'en';
const AIOO_DICT = {
"会员注册 · 免费试用30天":"Sign up · 30-day free trial",
"会员登录":"Member login",
"免费工具":"Free tools","付费服务":"Services","价格":"Pricing",
"会员注册 · 免费30天":"Sign up · 30 days free","扫码付款":"Pay by QR",
"课程候补":"Course waitlist","Telegram 客服":"Telegram support",
"USDT 付款咨询 →":"Book with USDT →",
"一个工具，解决一个问题。":"One tool. One problem solved.",
"10秒用完，即走。":"Done in 10 seconds.",
"BTC 手续费估算、ETH Gas 实时、币价换算、钱包收款二维码、盈亏计算 — 全部免费、无需注册。":"BTC fee estimates, live ETH gas, price conversion, wallet QR codes, profit calculator — all free, no sign-up.",
"卡在更复杂的问题上？用 USDT / USDC 预约 1对1，把问题一次解决。":"Stuck on something harder? Book a 1-on-1 with USDT / USDC and get it solved in one go.",
"立即用免费工具 ↓":"Use free tools ↓","我有问题要咨询":"I need advice",
"✓ 无需注册":"✓ No sign-up","✓ 数据走公开API":"✓ Public APIs",
"✓ 支持 USDT / USDC / BTC / ETH":"✓ USDT / USDC / BTC / ETH","✓ 中英文":"✓ EN / 中文",
"正在加载实时价格 BTC / ETH / USDT ...":"Loading live prices BTC / ETH / USDT ...",
"🛠 免费工具矩阵":"🛠 Free Tool Matrix",
"每个工具都是获客入口：用户搜问题进来 → 免费解决小问题 → 遇到大问题自然付费咨询。这就是稳定流量模型。":"Each tool is an entry point: solve the small problem free, book help for the big one.",
"💱 币价换算器":"💱 Price Converter","金额":"Amount","从":"From","到":"To","换算":"Convert",
"输入后点击换算（实时 CoinGecko 价格）":"Enter an amount and convert (live CoinGecko prices)",
"⛽ BTC 手续费估算":"⛽ BTC Fee Estimate",
"当前网络推荐费率（mempool.space 实时）":"Current recommended network fees (live from mempool.space)",
"刷新费率":"Refresh fees","点击刷新获取：快 / 中 / 慢 三档 sat/vB":"Refresh for fast / medium / slow sat/vB tiers",
"🔥 ETH Gas 实时":"🔥 Live ETH Gas",
"通过公共 RPC 节点查询当前 Gas Price":"Current gas price via public RPC",
"刷新 Gas":"Refresh gas","点击刷新获取 Gwei 与普通转账预估成本":"Refresh for Gwei and estimated transfer cost",
"📷 钱包收款二维码":"📷 Wallet QR Code","钱包地址 / 任意文本":"Wallet address / any text",
"粘贴你的钱包地址":"Paste your wallet address","生成二维码":"Generate QR",
"二维码会显示在这里，可截图收款":"Your QR code will appear here — screenshot to receive payment",
"📈 盈亏计算器":"📈 Profit Calculator","买入价":"Buy price","卖出价":"Sell price","数量":"Quantity",
"计算盈亏":"Calculate","算算这笔赚了多少、涨幅 %":"See your profit and % change",
"💳 生成 USDT 收款单":"💳 Create a USDT Payment Request","金额 (USDT)":"Amount (USDT)","网络":"Network",
"USDT · TRC-20 (波场, 推荐)":"USDT · TRC-20 (Tron, recommended)",
"USDT · ERC-20 (以太坊)":"USDT · ERC-20 (Ethereum)","XMR · 门罗币":"XMR · Monero",
"生成收款二维码":"Generate payment QR",
"商家/自由职业者可直接发给客户收款":"Send it straight to clients to get paid",
"💼 工具解决不了的，我来解决":"💼 When tools aren't enough, I step in",
"1对1问题咨询":"1-on-1 Consulting",
"钱包使用、转账翻车、交易所选择、工具选型、职场/行业问题结合咨询。先用免费工具自查，解决不了再约我，不浪费你钱。":"Wallets, failed transfers, exchange choice, tool selection, career and industry questions. Try the free tools first — book me only if you're still stuck.",
"定制小工具开发":"Custom Mini-Tools",
"你有个重复算、重复查的烦事？做成一个页面工具给你/你的客户用。199 USDT 起，先聊需求再报价。":"A repetitive calculation or lookup? I'll turn it into a one-page tool for you or your clients. From 199 USDT, quoted after a chat.",
"小团队培训 / 内训":"Team Training",
"基于我的职场/行业实战经验做分享和 SOP 模板，不是纯理论。按场报价，USDT/USDC 结算。":"Hands-on sessions and SOP templates from real industry experience, not theory. Per-session pricing, USDT/USDC.",
"定制情报调研":"Custom Research",
"想查一个供应商靠不靠谱、一个市场值不值得进、一项政策怎么落地？我们多源搜集 + 交叉核实，给你一份能直接拿来决策的简报。49 USDT 起，先聊需求定范围再报价，最快 48 小时交付。":"Is a supplier legit? Is a market worth entering? How does a policy land? Multi-source, cross-verified briefings you can decide on. From 49 USDT, scoped before quoting, as fast as 48 hours.",
"资源对接":"Resource Matching",
"你有需求，或者手里有资源（渠道、货源、服务、流量），登记给客服机器人，我们帮你对接合适的另一方。对接成功才收服务费，双方自行结算 — 我们只做信息对接，不经手任何资金。":"Have a need, or a resource (channels, supply, services, traffic)? Register with the support bot and we'll match you. Fee only on a successful match; parties settle directly — we never touch funds.",
"行业简报订阅":"Industry Briefing",
"加密早报的付费深度版：空投精选、低费窗口提醒、重点赛道跟踪。免费版每天在 Telegram 频道「":"The paid deep edition of the crypto morning brief: curated airdrops, low-fee windows, sector tracking. Free edition daily on the Telegram channel ",
"加密脉动 CryptoPulse":"CryptoPulse",
"」更新，先看免费版，再决定要不要深度版。":" — read the free one first, then decide.",
"音视频转录 + 摘要":"Transcription + Summary",
"发一段录音或视频，拿到三件成品：逐字稿 + .srt 字幕 + 结构化摘要（结论 / 要点 / 待办）。中文 / 英文 / 日文都行，还能跨语言出摘要，比如日文会议出中文摘要。全程在我们自己的机器上处理，不经过任何第三方 AI 云，交付后 7 天删除文件。正常 12 小时内、最长 48 小时交付。注册会员后自助上传下单，用余额支付。":"Send audio or video, get three deliverables: transcript, .srt subtitles, structured summary (conclusions / key points / action items). Chinese, English, Japanese — cross-language summaries too. Processed on our own machines, no third-party AI cloud, files deleted 7 days after delivery. Usually within 12 hours, max 48. Members upload self-service and pay from balance.",
"💰 定价 — 稳定币付款，全球可付":"💰 Pricing — pay in stablecoins, from anywhere",
"免费":"Free","全部在线工具":"All online tools","无需注册":"No sign-up","无限次使用":"Unlimited use",
"开始使用":"Start using","30分钟咨询":"30-min Consultation","1对1语音/文字":"1-on-1 voice/text",
"问题清单预审":"Question list pre-reviewed","结论+行动步骤":"Conclusions + action steps",
"用 USDT 付款预约":"Book with USDT","60分钟深度咨询":"60-min Deep Consultation",
"深度诊断 + 书面方案":"Deep diagnosis + written plan","模板/SOP 附赠":"Templates/SOPs included",
"7天内一次答疑":"One follow-up within 7 days",
"49 USDT 起":"From 49 USDT","供应商核查 / 市场调研":"Supplier checks / market research",
"政策梳理 / 多语言资料包":"Policy briefs / multilingual packs","先定范围再报价":"Scoped before quoting",
"找客服下单":"Order via support","29 USDT 起":"From 29 USDT",
"登记需求或资源免费":"Free to register needs/resources","对接成功才收服务费":"Fee only on successful match",
"双方自行结算":"Parties settle directly","找客服登记":"Register via support",
"简报深度版订阅":"Briefing Deep Edition","19 USDT/月":"19 USDT/mo",
"空投精选 + 低费窗口":"Curated airdrops + low-fee windows","重点赛道跟踪":"Sector tracking",
"注册会员先免费试用 30 天（中/英双语）":"Members get a 30-day free trial (EN/中文)",
"注册会员 · 免费30天":"Sign up · 30 days free",
"转录 + 摘要":"Transcription + Summary","9 USDT / 30 分钟":"9 USDT / 30 min",
"逐字稿 + .srt 字幕 + 结构化摘要":"Transcript + .srt + structured summary",
"免费试用：5 次，每次 ≤5 分钟":"Free trial: 5 runs, ≤5 min each",
"超时每 30 分钟 +6 USDT · 加急 ×1.5":"Extra time +6 USDT/30 min · rush ×1.5",
"支持注册会员 + 加密货币充值余额支付":"Member balance top-up in crypto",
"自助上传下单":"Upload & order",
"付款流程：点上方按钮 → 扫码或复制地址转账 → 保存 TxID, 通过":"How to pay: tap a button above → scan or copy the address → save the TxID and send it via ",
"Telegram 客服 @aiiox_bot":"Telegram support @aiiox_bot",
"发给我们确认, 24h 内排期。推荐 TRC20（手续费最低）。其他网络见下方「扫码付款」区。":" for confirmation; scheduled within 24h. TRC20 recommended (lowest fees). Other networks below.",
"📷 扫码付款 — 全部收款地址":"📷 Pay by QR — All Addresses",
"每个地址都有独立二维码, 用钱包扫码即可付款。转账前务必核对：":"Each address has its own QR code. Before sending, verify: ",
"币种 + 网络 + 地址":"coin + network + address",
"三者一致, 选错网络可能导致资产丢失。":" all match — the wrong network can lose your funds.",
"正在加载收款地址…":"Loading addresses…",
"支持 USDT (TRC-20 / ERC-20 / BEP-20 / Polygon / Arbitrum / Optimism)、USDC、ETH、BTC (SegWit + Legacy)、XMR。EVM 多链共用同一个地址, 但各链资产独立, 请按你钱包所在的链转账。":"USDT (TRC-20 / ERC-20 / BEP-20 / Polygon / Arbitrum / Optimism), USDC, ETH, BTC (SegWit + Legacy), XMR. EVM chains share one address but assets are separate per chain — send on your wallet's chain.",
"付款后请把":"After paying, send the ",
"网络 + TxID":"network + TxID",
"发给":" to ",
"确认到账和预约; 没有 Telegram 也可以发邮件到":" to confirm and book; no Telegram? Email ",
"。客服由站长的 AI 助手值守, 一般问题直接处理, 需要站长确认的会转交站长。客服绝不会向你索要私钥/助记词。":". Support is staffed by the owner's AI assistant; complex issues go to the owner. Support will never ask for your private key or seed phrase.",
"🎓 课程候补名单":"🎓 Course Waitlist",
"我正在基于自己的职场/行业经验打磨一门实战课（不是泛 AI 理论课）。加入候补，上线享早鸟价，并优先获得免费工具 Pro 版。":"I'm building a hands-on course from real industry experience (not generic AI theory). Join the waitlist for early-bird pricing and first access to Pro tools.",
"邮箱 / Telegram / 微信":"Email / Telegram / WeChat","加入候补 →":"Join waitlist →",
"工具收费吗？数据准吗？":"Are the tools free? Is the data accurate?",
"工具免费，价格/Gas 走 CoinGecko、mempool.space、公共 RPC 等公开 API，仅供参考，交易前请在钱包里二次确认。":"Tools are free. Prices/gas come from public APIs (CoinGecko, mempool.space, public RPC) for reference only — double-check in your wallet before transacting.",
"为什么用 USDT/USDC 收款？":"Why USDT/USDC?",
"跨境无障碍、到账快、手续费低（尤其 TRC20）、不受平台抽成和地域支付限制。法币咨询也可先私聊协商。":"Borderless, fast, low fees (especially TRC20), no platform cuts or regional payment limits. Fiat can be discussed privately.",
"付了款没人理怎么办？":"What if nobody responds after I pay?",
"每笔付款用 TxID 对单，确认后排期。若 48h 未确认，可凭 TxID 申请原路退回（扣除网络费）。":"Every payment is matched by TxID and scheduled on confirmation. No confirmation in 48h? Refund to source with your TxID (minus network fee).",
"你能帮我代投/带单吗？":"Can you trade for me / give signals?",
"不能。本站只提供工具、教育与咨询，不提供投资建议、不代客理财。":"No. Tools, education and consulting only — no investment advice, no managed trading.",
"收款：USDT · USDC · BTC · ETH · XMR — 地址与二维码见上方「扫码付款」区":"Payments: USDT · USDC · BTC · ETH · XMR — addresses and QR codes in the Pay by QR section",
"客服：":"Support: ","（AI 助手一线值守, 复杂问题转站长）":"(AI assistant first line; complex issues to the owner)",
"免责声明：本站工具与内容仅供信息与教育用途，不构成投资、法律或税务建议。加密资产价格波动大，请自行尽调。":"Disclaimer: tools and content are for information and education only, not investment, legal or tax advice. Crypto is volatile — do your own research.",
"复制地址":"Copy address","已复制 ✓":"Copied ✓",
"USDT · TRC-20 (波场 Tron)":"USDT · TRC-20 (Tron)",
"手续费最低, 推荐优先使用。转账时务必选 TRC-20 网络。":"Lowest fees, recommended. Always select the TRC-20 network.",
"USDT / USDC / ETH · EVM 多链":"USDT / USDC / ETH · EVM chains",
"同一地址适用于 Ethereum、BNB Chain、Polygon、Arbitrum、Optimism。转账时务必选与你钱包一致的网络, 选错网络可能丢币。":"One address for Ethereum, BNB Chain, Polygon, Arbitrum, Optimism. Always match your wallet's network — the wrong one can lose funds."
};
function aiooTranslate(lang){
  document.documentElement.lang = lang==='zh' ? 'zh-CN' : 'en';
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  const nodes = []; while(walker.nextNode()) nodes.push(walker.currentNode);
  nodes.forEach(n=>{
    if(n._zh === undefined) n._zh = n.nodeValue;
    const key = n._zh.trim();
    n.nodeValue = (lang==='en' && AIOO_DICT[key]) ? n._zh.replace(key, AIOO_DICT[key]) : n._zh;
  });
  document.querySelectorAll('[placeholder]').forEach(el=>{
    if(el._ph === undefined) el._ph = el.placeholder;
    el.placeholder = (lang==='en' && AIOO_DICT[el._ph]) ? AIOO_DICT[el._ph] : el._ph;
  });
  document.querySelectorAll('a[href*="/members/"]').forEach(a=>{
    a.href = a.href.replace(/lang=(zh|en)/, 'lang='+lang);
  });
  const btn = document.getElementById('aioo-lang-btn');
  if(btn) btn.textContent = lang==='en' ? '中文' : 'EN';
}
function aiooSetLang(lang){
  window.AIOO_LANG = lang; localStorage.setItem('aioo-lang', lang);
  aiooTranslate(lang);
  if(window.renderWallets) renderWallets();
}
document.addEventListener('DOMContentLoaded', ()=>{
  const nav = document.querySelector('header.nav nav');
  if(nav){
    const b = document.createElement('button');
    b.id = 'aioo-lang-btn'; b.type = 'button';
    b.style.cssText = 'background:transparent;border:1px solid currentColor;border-radius:999px;padding:5px 16px;cursor:pointer;font-weight:700;color:inherit';
    b.onclick = ()=>aiooSetLang(window.AIOO_LANG==='en' ? 'zh' : 'en');
    nav.appendChild(b);
  }
  aiooTranslate(window.AIOO_LANG);
});
