const dialog = document.querySelector('#detail-dialog');
const title = document.querySelector('#dialog-title');
const content = document.querySelector('#dialog-content');
const icon = (name) => `<svg aria-hidden="true"><use href="#i-${name}"/></svg>`;
const panels = {
  about: { title: '荒漠镖客 · 夺宝之旅', body: '<p>华领医药 · 2027年会</p><p>2027年1月6日 · 广州长隆欢乐世界<br>49 个宝藏点位，开启全员寻宝集章之旅。</p><p>这是首页界面演示，活动时间、点位与积分以正式小程序为准。</p>' },
  map: { title: '点位地图', body: `<div class="mini-map" aria-label="装饰性地图示意，非真实点位">${icon('pin').repeat(3)}</div><p>已解锁 <strong>0 / 49</strong> 个宝藏点位</p><p>地图示意仅用于界面演示。实际点位与定位能力由工程师接入原小程序。</p>` },
  ranking: { title: '寻宝排行榜', body: `<div class="empty-icon">${icon('trophy')}</div><div class="demo-stat"><strong>暂无排名</strong>活动即将开始</div><p>小队尚未分组，正式活动开启后可在这里查看队伍排名。</p>` },
  scan: { title: '扫码打卡', body: `<div class="empty-icon">${icon('scan')}</div><p>到达宝藏点位后，扫描现场二维码即可参与打卡。</p><p>当前为网页界面演示，不调用摄像头，也不会产生打卡记录。正式小程序需接入微信扫码及打卡接口。</p>` },
  points: { title: '我的积分', body: '<div class="demo-stat"><strong>0</strong>当前积分</div><p>暂无积分记录。参加寻宝、完成点位打卡后，可在正式小程序中获得积分。</p>' },
  profile: { title: '我的寻宝档案', body: '<div class="demo-stat"><strong>我</strong>未分组小队 · 未分组战队</div><p>个人积分：0 分<br>解锁点位：0 / 49</p><p>以上为演示数据，个人信息由原小程序登录状态提供。</p>' }
};
document.querySelectorAll('[data-open]').forEach(button => {
  button.addEventListener('click', () => {
    const panel = panels[button.dataset.open];
    title.textContent = panel.title;
    content.innerHTML = panel.body;
    dialog.showModal();
  });
});
document.querySelector('#close-dialog').addEventListener('click', () => dialog.close());
document.querySelector('#dialog-confirm').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', event => {
  const box = dialog.getBoundingClientRect();
  if (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom) dialog.close();
});
document.querySelector('[data-home]').addEventListener('click', () => window.scrollTo({ top: 0, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' }));
