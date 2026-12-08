// 轮询线上是否已更新到 v18
const BASE = 'https://ka0j1ovo.github.io/where-to-go/';

async function get(p) {
  const r = await fetch(BASE + p + (p.indexOf('?') === -1 ? '?' : '&') + 'x=' + Date.now());
  return r.text();
}

(async () => {
  for (let i = 1; i <= 14; i++) {
    try {
      const hj = await get('home.js?v=v18');
      const si = await get('share-image.js?v=v18');
      const aj = await get('app.js?v=v18');
      const searchOk = hj.indexOf('search-row-tags') !== -1;
      const radar = si.indexOf('drawRadar') !== -1;
      const recDims = aj.indexOf('d.key === "fun"') !== -1;
      const testRatio = (await get('test.js?v=v18')).indexOf('ratio: v / 5') !== -1;
      console.log('第' + i + '次 ' + new Date().toLocaleTimeString() +
        ' | 搜索省份标签:' + searchOk + ' 雷达函数:' + radar +
        ' 推荐器维度:' + recDims + ' 测试图ratio:' + testRatio);
      if (searchOk && radar && recDims && testRatio) { console.log('>>> 线上已是最新版 v18'); break; }
    } catch (e) {
      console.log('第' + i + '次 失败: ' + e.message);
    }
    await new Promise(s => setTimeout(s, 12000));
  }
})();
