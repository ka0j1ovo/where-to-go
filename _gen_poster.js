// 生成海报：poster.html —— 三功能版（无地图）
const fs = require('fs');
const vm = require('vm');
const path = require('path');
const dir = __dirname;

// ---------- 读取站点数据 ----------
const sandbox = { window: {}, Math: Math, JSON: JSON, console: console };
vm.createContext(sandbox);
for (const f of ['data.js', 'qrdata.js']) {
  vm.runInContext(fs.readFileSync(path.join(dir, f), 'utf8'), sandbox, { filename: f });
}
const W = sandbox.window;
const cityCount = (W.CITY_DATA || []).length;
const QR = W.SITE_QR_DATAURI || '';

// ---------- 三个功能 ----------
const features = [
  {
    title: '天选之城测试',
    desc: '30+ 道生活场景题，测出你的命定城市',
    icon: `<svg viewBox="0 0 48 48">
      <rect x="7" y="8" width="34" height="8.5" rx="4.25" fill="#DCE6F5"/>
      <rect x="7" y="19.75" width="34" height="8.5" rx="4.25" fill="#0071E3"/>
      <rect x="7" y="31.5" width="34" height="8.5" rx="4.25" fill="#DCE6F5"/>
    </svg>`
  },
  {
    title: '旅游城市推荐器',
    desc: '7 个维度自己调，结果实时更新',
    icon: `<svg viewBox="0 0 48 48">
      <line x1="8" y1="13" x2="40" y2="13" stroke="#DCE6F5" stroke-width="4.5" stroke-linecap="round"/>
      <circle cx="31" cy="13" r="5.2" fill="#0071E3"/>
      <line x1="8" y1="24" x2="40" y2="24" stroke="#DCE6F5" stroke-width="4.5" stroke-linecap="round"/>
      <circle cx="17" cy="24" r="5.2" fill="#0071E3"/>
      <line x1="8" y1="35" x2="40" y2="35" stroke="#DCE6F5" stroke-width="4.5" stroke-linecap="round"/>
      <circle cx="35" cy="35" r="5.2" fill="#0071E3"/>
    </svg>`
  },
  {
    title: '城市对比',
    desc: '两座城市并排看，雷达图 + 逐项对比',
    icon: `<svg viewBox="0 0 48 48">
      <line x1="24" y1="11" x2="24" y2="37" stroke="#DCE6F5" stroke-width="2" stroke-linecap="round"/>
      <rect x="7" y="14" width="13" height="21" rx="6.5" fill="#0071E3"/>
      <rect x="28" y="20" width="13" height="15" rx="6.5" fill="#FF9500"/>
    </svg>`
  }
];

const cardsHtml = features.map(f => `
    <div class="card">
      <div class="ico">${f.icon}</div>
      <div class="txt">
        <h3>${f.title}</h3>
        <p>${f.desc}</p>
      </div>
    </div>`).join('');

const poster = `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8">
<title>旅·问 海报 1080×1440</title>
<style>
  @page { size: 1080px 1440px; margin: 0; }
  * { margin: 0; padding: 0; box-sizing: border-box; }
  html, body { background: #eef1f6; }
  body { display: flex; justify-content: center; }

  .poster {
    position: relative;
    width: 1080px; height: 1440px;
    overflow: hidden;
    background: linear-gradient(180deg, #FFFFFF 0%, #FAFCFF 40%, #EDF3FB 100%);
    font-family: "PingFang SC", "Microsoft YaHei", "Hiragino Sans GB", sans-serif;
    color: #1D1D1F;
    -webkit-font-smoothing: antialiased;
  }

  .halo {
    position: absolute; left: 50%; top: 40px;
    width: 1200px; height: 620px; transform: translateX(-50%);
    background: radial-gradient(closest-side, rgba(0,113,227,.12), rgba(0,113,227,0) 74%);
    pointer-events: none;
  }

  .brand {
    position: absolute; left: 90px; top: 64px;
    font-size: 26px; font-weight: 700; color: #0071E3; letter-spacing: .02em;
  }
  .brand span { color: #B9BEC6; font-weight: 400; font-size: 17px; margin-left: 12px; letter-spacing: .12em; }

  header { position: absolute; left: 0; right: 0; top: 118px; text-align: center; }
  h1 { font-size: 148px; font-weight: 800; letter-spacing: -.045em; line-height: 1; }
  .sub { margin-top: 28px; font-size: 33px; font-weight: 400; letter-spacing: .08em; color: #8E8E93; }

  /* 三张功能卡 */
  .cards { position: absolute; left: 90px; right: 90px; top: 424px; }

  .card {
    display: flex; align-items: center; gap: 30px;
    height: 172px; padding: 0 40px;
    background: rgba(255,255,255,.86);
    border: 1px solid rgba(226,233,244,.9);
    border-radius: 30px;
    box-shadow: 0 18px 44px rgba(24,49,86,.08), 0 2px 6px rgba(24,49,86,.04);
    margin-bottom: 26px;
  }
  .card:last-child { margin-bottom: 0; }

  .ico {
    flex: 0 0 auto;
    width: 96px; height: 96px; border-radius: 26px;
    background: linear-gradient(160deg, #F2F7FF, #E6EFFC);
    display: flex; align-items: center; justify-content: center;
  }
  .ico svg { width: 56px; height: 56px; display: block; }

  .txt h3 {
    font-size: 37px; font-weight: 700; letter-spacing: -.01em;
    color: #1D1D1F; margin-bottom: 12px; line-height: 1.1;
  }
  .txt p {
    font-size: 23px; font-weight: 400; color: #7C848F; letter-spacing: .01em; line-height: 1.4;
  }

  .foot-note {
    position: absolute; left: 90px; top: 1064px;
    font-size: 21px; font-weight: 400; color: #A6ADB8; letter-spacing: .05em;
  }
  .url-note {
    position: absolute; left: 90px; bottom: 96px;
    font-size: 19px; font-weight: 400; color: #C3C9D2; letter-spacing: .02em;
  }

  /* 二维码 */
  .qr { position: absolute; right: 90px; bottom: 80px; width: 208px; text-align: center; }
  .qr-box {
    width: 208px; height: 208px; background: #fff; border-radius: 30px;
    box-shadow: 0 20px 46px rgba(24,49,86,.13);
    padding: 22px;
  }
  .qr-box img { width: 100%; height: 100%; display: block; }
  .qr-cap { margin-top: 16px; font-size: 22px; font-weight: 700; color: #1D1D1F; letter-spacing: .04em; }
</style>
</head>
<body>
<div class="poster">
  <div class="halo"></div>

  <div class="brand">旅·问<span>WHERE-TO-GO</span></div>

  <header>
    <h1>去哪？</h1>
    <p class="sub">让 旅·问 帮你问一问</p>
  </header>

  <div class="cards">${cardsHtml}</div>

  <div class="foot-note">${cityCount} 座中国城市的真实旅行数据</div>
  <div class="url-note">ka0j1ovo.github.io/where-to-go</div>

  <div class="qr">
    <div class="qr-box"><img src="${QR}" alt="二维码"></div>
    <div class="qr-cap">你也来试试↑</div>
  </div>
</div>
</body>
</html>`;

fs.writeFileSync(path.join(dir, 'poster.html'), poster, 'utf8');
console.log('已生成 poster.html（三功能版，无地图）');
console.log('城市数：', cityCount, '| 功能数：', features.length);
