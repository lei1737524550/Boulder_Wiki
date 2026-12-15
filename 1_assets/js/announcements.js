/* Manifest-driven bilingual release notes: newest on home, older notes in history. */
(() => {
  'use strict';
  const list = document.getElementById('announcement-list');
  const status = document.getElementById('announcement-status');
  const toggle = document.getElementById('announcement-toggle');
  const title = document.getElementById('announcement-title');
  const historyButton = document.getElementById('announcement-history-open');
  const dialog = document.getElementById('announcement-history');
  const historyList = document.getElementById('announcement-history-list');
  if (!list || !status || !toggle || !title || !historyButton || !dialog || !historyList) return;

  const locales = ['zh-CN', 'en'];
  const lang = () => document.documentElement.lang === 'en' ? 'en' : 'zh-CN';
  const tr = (zh,en) => lang() === 'en' ? en : zh;
  const base = new URL('0_announcements/', document.baseURI);
  const validVersion = /^\d+\.\d+(?:\.\d+)?$/;
  let state = 'loading', records = [], expanded = false;
  const compareVersions = (a,b) => {
    const x=a.version.split('.').map(Number), y=b.version.split('.').map(Number);
    for(let i=0;i<3;i++) { const d=(y[i]||0)-(x[i]||0); if(d) return d; }
    return 0;
  };
  function content(record) {
    const current=lang(), fallback=current==='en'?'zh-CN':'en';
    const note=record.notes[current] || record.notes[fallback];
    if (!note) return {title:'V'+record.version,body:tr('公告正文暂不可用。','Release notes are unavailable.'),lang:current};
    return {title:note.title,body:record.notes[current]?note.body:tr('当前语言公告不可用，以下为另一语言版本。','The selected translation is unavailable; showing the other language.')+'\n\n'+note.body,lang:record.notes[current]?current:fallback};
  }
  function render() {
    const latest=records[0];
    const ready=state==='ready' && !!latest;
    toggle.hidden=!ready;
    historyButton.hidden=!ready;
    list.hidden=!ready||!expanded;
    toggle.setAttribute('aria-expanded',String(ready&&expanded));
    if (ready) {
      const note=content(latest);
      title.textContent=note.title;
      title.lang=note.lang;
      list.textContent=note.body;
      list.lang=note.lang;
    } else {
      title.textContent=''; list.textContent='';
    }
    status.hidden=ready;
    status.textContent=ready?'':state==='loading'?tr('正在读取公告…','Loading announcements…'):state==='empty'?tr('暂无公告','No announcements yet'):tr('无法读取公告，请检查公告索引。','Unable to read announcements. Check the announcement index.');
    if (state==='failed') {
      const link=document.createElement('a'); link.href=new URL('index.json',base).href;
      link.textContent=tr('公告索引','Announcement index'); status.append(document.createElement('br'),link);
    }
    const opened=new Set([...historyList.querySelectorAll('details[open]')].map(el=>el.dataset.version));
    historyList.replaceChildren();
    const older=records.slice(1);
    if (!older.length) {
      const empty=document.createElement('p'); empty.className='announcement-text';
      empty.textContent=tr('暂无历史公告。','No older announcements yet.'); historyList.append(empty);
    }
    for (const record of older) {
      const note=content(record);
      const details=document.createElement('details'); details.dataset.version=record.version; details.open=opened.has(record.version);
      const summary=document.createElement('summary'); const heading=document.createElement('span'); heading.textContent=note.title; heading.lang=note.lang; summary.append(heading);
      const body=document.createElement('div'); body.className='announcement-text'; body.lang=note.lang; body.textContent=note.body;
      details.append(summary,body); historyList.append(details);
    }
  }
  toggle.addEventListener('click',()=>{ expanded=!expanded; render(); });
  historyButton.addEventListener('click',()=>{ if (!dialog.open) dialog.showModal(); });
  document.getElementById('announcement-history-close').addEventListener('click',()=>dialog.close());
  dialog.addEventListener('click',event=>{
    if(event.target!==dialog)return;
    const r=dialog.getBoundingClientRect();
    if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)dialog.close();
  });
  async function read(path,kind) {
    const response=await fetch(new URL(path,base),{cache:'no-cache'});
    if(!response.ok) throw new Error('HTTP '+response.status);
    if((response.headers.get('content-type')||'').includes('text/html'))throw new Error('Unexpected HTML');
    return kind==='json'?response.json():response.text();
  }
  async function readNote(version,locale) {
    const text=(await read(`v${version}.${locale}.txt`)).replace(/^\uFEFF/,'').replace(/\r\n?/g,'\n');
    const [first,...lines]=text.split('\n');
    const body=lines.join('\n').trim();
    if(!first.trim()||!body)throw new Error('Empty release note');
    return {title:first.trim(),body};
  }
  async function load(){
    try {
      const snapshot=document.getElementById('announcement-snapshot');
      if(snapshot&&!['https:','http:'].includes(location.protocol)) {
        records=JSON.parse(snapshot.textContent);
      } else {
        const manifest=await read('index.json','json');
        if(manifest.schemaVersion!==1||!Array.isArray(manifest.releases))throw new Error('Invalid announcement index');
        const versions=[...new Set(manifest.releases.map(item=>item.version))];
        if(versions.some(v=>typeof v!=='string'||!validVersion.test(v)))throw new Error('Invalid release version');
        records=await Promise.all(versions.map(async version=>{
          const results=await Promise.allSettled(locales.map(locale=>readNote(version,locale)));
          const notes=Object.fromEntries(locales.map((locale,i)=>[locale,results[i].status==='fulfilled'?results[i].value:null]));
          return {version,notes};
        }));
      }
      if(!Array.isArray(records)||records.some(r=>!r||!validVersion.test(r.version)||!r.notes))throw new Error('Invalid records');
      records.sort(compareVersions);
      state=records.length?'ready':'empty';
    } catch(error) { state='failed'; records=[]; console.warn('Announcement loading:',error.message); }
    render();
  }
  new MutationObserver(render).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
  render(); const ready=load();
  window.VanillaAnnouncements={snapshot:async()=>{await ready;return state==='ready'?records:null;}};
})();
