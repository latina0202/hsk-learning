/* Characters that write themselves: grey character, then each stroke in order, the radical in red.
   strokes/N.js holds 50 characters each, in the order of STROKE_CHARS. Made by strokes.py. */
const STROKE_CHARS = '就着啊让但自己得过从等这样出已经最因为次走时是可能开始地跟打快比所以还那么起来一位希望手别名长告诉事情条拿高正什头准备进每周去送笑不错帮完站路门花虽然回球间跑万动面下远乐里懂记药身体包往楼飞介绍眼睛近离常票床意思教忘画运妻子鱼累肉班坏笔上洗后外丈夫左右生日有词鸟疼酒店咖啡考试慢前旁边忙颜色中红游会儿机场踢舒服黑绿网旅足白题口好奶铁小候爷姓篮泳裤跳舞阴商国车爱室要表步晴学个没书本年茶饭馆女孩公交男把被用如果又该更需才像向认应带种发现定活直了只世界而且重必须方老其他行赛担心放先或到张关系总解参加家安全决选择者人受实求信当接相刚同干于成结束助变努力办法特的难注讲越声城市句影响戏马较换终脸除双突段检查米容易卡明根据辆简单务挺愿音坚持感清楚照片银故看欢迎般新闻怎收展历史汽哭怕议节目健康西差婚短几乎附真脚电房山主嘴遇海答轻久演牛风环境层病腿街鞋习惯化末听说毛养船鸡遍算极咱们物饿树水平借东封害季大概蓝纸顾文急丢奇怪礼南提满旧司北多理兴趣员见绩聪点语言灯太阳便爬冰糖合适号码气园热处话骑报河搬练聊育角胖页净草甜静牙羊作业瘦啤蛋糕鲜客碗夏天数刷姐妹尝对冬邻居分校耳朵饮料叔澡图晚冒迟刻锻炼拍沙梯刮矮邮件箱黄喜屋阿姨春住院假期扫脏饱空调共月亮斤李衬衫宾裙香蕉衣烧伞瓶复区秋护初卫半菜级休盘瓜铅渴请筷块四课矿泉做字典工板留勺卖羽凉熊猫雨';
const STROKES = (() => {
  const files = {}, load = n => files[n] ||= new Promise(ok => { const e = document.createElement('script'); e.src = `strokes/${n}.js`; e.onload = ok; e.onerror = () => { files[n] = null; ok(); }; document.head.append(e); });
  const has = h => [...h].every(c => STROKE_CHARS.includes(c)), get = h => Promise.all([...new Set([...h].map(c => STROKE_CHARS.indexOf(c) / 50 | 0))].map(load));
  let id = 0;
  function tile(c) {
    const [paths, mids, rad] = window.HSK_STROKES[c], n = 'st' + id++;
    return `<button class="ink" data-act="ink" aria-label="Xem lại cách viết chữ ${c}, ${paths.length} nét"><svg viewBox="0 0 1024 1024" aria-hidden="true"><path class="ig" d="M0 512H1024M512 0V1024M0 0L1024 1024M1024 0L0 1024"/><g transform="translate(0 900) scale(1 -1)">${paths.map(p => `<path class="i0" d="${p}"/>`).join('')}${paths.map((p, i) => `<g class="${rad.includes(i) ? 'ir' : 'ib'}"><clipPath id="${n}-${i}"><path d="${p}"/></clipPath><polyline points="${mids[i].join(' ')}" clip-path="url(#${n}-${i})"/><path class="i1" d="${p}"/></g>`).join('')}</g></svg><svg class="ire" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5v5h5M4.600 10a8 8 0 1 1-.6 4"/></svg></button>`;
  }
  /* one stroke after another; returns when the last one ends */
  function run(b, at = 0) {
    b.getAnimations({ subtree: true }).forEach(a => a.cancel());
    for (const g of b.querySelectorAll('.ir,.ib')) {
      const line = g.querySelector('polyline'), len = line.getTotalLength() + 1, ms = 220 + len * .55;
      line.style.strokeDasharray = len + ' 3000';
      line.animate([{ opacity: 1, strokeDashoffset: len }, { opacity: 1, strokeDashoffset: 0 }], { delay: at, duration: ms, fill: 'forwards', easing: 'ease-in-out' });
      g.querySelector('.i1').animate([{ opacity: 1 }, { opacity: 1 }], { delay: at + ms, duration: 1, fill: 'forwards' }); at += ms + 130;
    }
    return at;
  }
  /* swap the printed word for the written one; it stays printed when the strokes cannot load */
  async function write(box, h) {
    if (!box || !has(h)) return; await get(h); if (!box.isConnected || ![...h].every(c => window.HSK_STROKES?.[c])) return;
    box.outerHTML = `<div class="inks" role="group" aria-label="${h}">${[...h].map(tile).join('')}</div>`;
    const all = [...document.querySelectorAll('#player .ink')]; if (matchMedia('(prefers-reduced-motion: reduce)').matches) return all.forEach(b => b.classList.add('full'));
    let at = 250; for (const b of all) at = run(b, at) + 200;
  }
  return { write, preload: hs => hs.filter(has).forEach(get), again: b => { b.classList.remove('full'); run(b); } };
})();
