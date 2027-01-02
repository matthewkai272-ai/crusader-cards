function frame(c){
 const [bright,mid,deep]=c.kind==='技能'?['#97c6c6','#396b79','#173442']:c.kind==='能力'?['#bda1d2','#765587','#362943']:['#f39466','#b83b2d','#681921']
 const id='frame'+(++frameSerial)
 return `<svg aria-hidden="true" class="frame" viewBox="0 0 240 334" xmlns="http://www.w3.org/2000/svg">
 <defs>
 <linearGradient id="${id}rim" x2=".2" y2="1"><stop stop-color="var(--shine,#fff6c9)"/><stop offset=".22" stop-color="var(--edge,#a06432)"/><stop offset=".47" stop-color="var(--metal,#f6d691)"/><stop offset=".76" stop-color="var(--edge,#936036)"/><stop offset="1" stop-color="var(--metal,#efbe73)"/></linearGradient>
 <linearGradient id="${id}band" x2="0" y2="1"><stop stop-color="var(--light,${bright})"/><stop offset=".22" stop-color="var(--tone,${mid})"/><stop offset="1" stop-color="var(--shade,${deep})"/></linearGradient>
 <path id="${id}ribbon" d="M19 23 Q120 -4 221 23 L218 35 226 51 Q120 30 14 51 L22 35Z"/>
 <g id="${id}corner" fill="none" stroke="url(#${id}rim)" stroke-width="2"><path d="M9 273v30q0 21 23 21h24m-39-39q0 25 34 30H28q-11 0-11-12z"/><path d="M10 283l6-16 6 16-6 13z" fill="var(--metal,#e7d5b1)"/></g>
 </defs>
 <path fill="none" stroke="var(--shade,${deep})" stroke-width="7" d="M15 46h210v148H15z"/>
 <path d="M12 189 Q120 180 228 189L221 316 Q120 331 19 316Z" fill="var(--paper,#f5e5be)" stroke="var(--shade,#613818)" stroke-width="3"/>
 <path d="M23 210v93l11 9h172l11-9v-93" fill="none" stroke="var(--edge,#bb9659)" stroke-width="1.4"/>
 <g stroke-linejoin="round" stroke="var(--shade,#492619)" stroke-width="2.6">
 <path d="M10 180l30 9 80-11 80 11 30-9-6 21-104 6-104-6z" fill="url(#${id}rim)"/>
 <path d="M65 178h110l11 14-12 13H66l-12-13z" fill="var(--metal,#e7d5b1)"/>
 <path d="M72 181h96l10 11-8 10H70l-8-10z" fill="url(#${id}band)" stroke-width="1"/>
 <use href="#${id}ribbon" stroke-width="9"/>
 <use href="#${id}ribbon" stroke="url(#${id}rim)" stroke-width="5" fill="url(#${id}band)"/>
 </g>
 <use href="#${id}corner"/><use href="#${id}corner" transform="translate(240) scale(-1 1)"/>
 <path d="M80 323h80m-51 0 11-8 11 8-11 7z" stroke="var(--shade,#75451f)" fill="var(--metal,#e7d5b1)" stroke-width="2"/>
 </svg>`
}
let frameSerial=0
const $=s=>document.querySelector(s), panel=$('#panel'), dialog=$('dialog'), content=$('#content')
const api='https://jshofaelteeqrdmjzmic.supabase.co/rest/v1/',apikey='sb_publishable_npYnC3ooKR4LtlYfQIGxfQ_4YEnYo0z'
const esc=s=>String(s??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const icon=p=>`<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"><path d="${p}"/></svg>`
const user=icon('M16 8a4 4 0 1 1-8 0 4 4 0 0 1 8 0M4 21a8 7 0 0 1 16 0')
for(let [id,p] of Object.entries({add:'M12 4v16M4 12h16',guide:'M12 6Q7 3 2 5v15q5-2 10 1 5-3 10-1V5q-5-2-10 1v15',chosen:'M12 2l3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1z',sideboard:'M6 3h12v18l-6-4-6 4z',pool:'M7 3h13v16H7zM4 6v16h13'}))$('#'+id).insertAdjacentHTML('afterbegin',icon(p))
function swordText(n){
 return '造成 '+n+' 点伤害。\n若本回合上一张是打击，\n获罪，再造成 '+n+' 点伤害。'
}
function oathText(n){
 return '无法打出。保留。\n每回合首张防御格挡 +'+n+'。\n获罪时消耗。'
}
const starter=[
 {title:'征伐之剑',kind:'攻击',body:swordText(8),plus:swordText(11),count:1,cost:1,hue:0x79352d},
 {title:'朴素誓言',kind:'技能',body:oathText(3),plus:oathText(4),count:1,cost:'—',hue:0x385962,tags:['团规']},
 {title:'打击',kind:'攻击',body:'造成 6 点伤害。',count:5,cost:1,art:2},
 {title:'防御',kind:'技能',body:'获得 5 点格挡。',count:5,cost:1,art:3}
].map((c,starterIndex)=>({rarity:'初始',tags:[],plus:'',starterIndex,...c}))
const rarities=['普通','罕见','稀有','特殊'],kinds=['攻击','技能','能力','状态','诅咒']
let cards=[], view='chosen', key=sessionStorage.admin||'',last='',seq=0,timer
function toast(s){
 const el=$('#toast');(dialog.open?dialog:document.body).append(el);el.hidden=false;el.textContent=s;clearTimeout(timer);timer=setTimeout(()=>el.hidden=true,3200)
}
function openPanel(html){
 panel.innerHTML=html;if(!dialog.open)dialog.showModal();dialog.scrollTop=0
}
$('#close').onclick=()=>dialog.close()
function card(c,idx){
 const bg=c.art!=null?`background-image:url(cards.jpg);background-position:${c.art%2?91:9}% ${c.art>1?100:0}%`:`background-color:#${c.hue.toString(16).padStart(6,'0')}`
 const tag=idx==null?'div':'button'
 return `<${tag} class="card" data-rarity="${esc(c.rarity)}" data-kind="${esc(c.kind)}" data-card="${idx}">${frame(c)}<span class="cost">${esc(c.cost)}</span><span class="title" style="font-size:${Math.min(8.7,70/Math.max(1,c.title.length))}cqw">${esc(c.title)}</span><span class="art" style="${bg}"></span><span class="kind">${esc(c.kind)}</span><span class="copy"${c.starterIndex<2?' style="font-size:5.45cqw;line-height:1.4"':''}><span>${esc(c.body).replace(/无法打出|赤诚|铸造|消耗|染罪|获罪|赎罪|保留|虚无|重放/g,'<b>$&</b>')}</span></span></${tag}>`
}
const destinations={chosen:'选定',sideboard:'加入备选',pool:'退回投稿池'}
const poolOf=c=>c.picked?'chosen':c.sideboard?'sideboard':'pool'
function moves(c){
 if(!key||!c.id)return []
 return Object.keys(destinations).filter(name=>name!==poolOf(c))
}
function grid(list){
 return '<div class="grid">'+list.map(c=>{
 const buttons=moves(c).map(name=>`<button class="outline" data-move="${name}" data-id="${c.id}">${destinations[name]}</button>`).join('')
 return `<div class="item">${card(c,c.id??c.starterIndex)}<span class="meta">${c.count?'× '+c.count:esc(c.rarity)+'　·　'+esc(c.author)}</span>${buttons?'<div class="moves">'+buttons+'</div>':''}</div>`
 }).join('')+'</div>'
}
const query=$('#query'),costFilter=$('#costFilter'),rarityFilter=$('#rarityFilter')
for(const cost of '0123456789X—')costFilter.add(new Option(cost==='—'?'— 无费用':cost+' 费',cost))
for(const rarity of ['初始',...rarities])rarityFilter.add(new Option(rarity,rarity))
query.oninput=e=>{if(!e.isComposing)render()}
query.oncompositionend=render
costFilter.onchange=rarityFilter.onchange=render
$('#clearFilters').onclick=()=>{
 query.value=costFilter.value=rarityFilter.value=''
 render()
 query.focus()
}
const normalizeName=s=>s.normalize('NFKC').toLowerCase().replace(/\s+/g,'')
function matchRank(title,q){
 if(!q)return 0
 const name=normalizeName(title)
 if(name===q)return 0
 if(name.includes(q))return 1
 if(q.length<2)return Infinity
 // 短词只对整名容错，避免两个字只中一个就匹配大量长牌名。
 const whole=q.length===2
 let prev=Array.from({length:name.length+1},(_,j)=>whole?j:0),older
 for(let i=1;i<=q.length;i++){
 const row=[i]
 for(let j=1;j<=name.length;j++){
 row[j]=Math.min(prev[j]+1,row[j-1]+1,prev[j-1]+Number(q[i-1]!==name[j-1]))
 if(i>1&&j>1&&q[i-1]===name[j-2]&&q[i-2]===name[j-1])row[j]=Math.min(row[j],older[j-2]+1)
 }
 older=prev
 prev=row
 }
 const distance=whole?prev[name.length]:Math.min(...prev)
 return distance===1?2:Infinity
}
function searchResults(q){
 const groups={chosen:[],sideboard:[],pool:[]}
 for(const c of [...starter,...cards]){
 if(costFilter.value&&String(c.cost)!==costFilter.value)continue
 if(rarityFilter.value&&c.rarity!==rarityFilter.value)continue
 const rank=matchRank(c.title,q)
 if(Number.isFinite(rank))groups[c.starterIndex!=null?'chosen':poolOf(c)].push({c,rank})
 }
 const order=[view,...Object.keys(groups).filter(name=>name!==view)]
 return order.map(name=>{
 const list=groups[name].sort((a,b)=>a.rank-b.rank).map(x=>x.c)
 if(!list.length&&name!==view)return ''
 const heading='<h2>'+$('#'+name).textContent+' <em>'+list.length+' 种</em></h2>'
 return heading+(list.length?grid(list):'<div class="empty">'+(!last?'正在读取卡池…':'当前卡池没有匹配的卡牌')+'</div>')
 }).join('')
}
function render(){
 $('#admin').innerHTML=user+(key?'退出管理':'管理员登录')
 for(const name of Object.keys(destinations)){
 const tab=$('#'+name)
 tab.classList.toggle('active',view===name)
 tab.setAttribute('aria-pressed',String(view===name))
 }
 const q=normalizeName(query.value)
 if(q||costFilter.value||rarityFilter.value){
 content.innerHTML=searchResults(q)
 return
 }
 const list=cards.filter(c=>poolOf(c)===view)
 const titles={chosen:'已选定卡牌',sideboard:'备选池 · Sideboard',pool:'待选投稿'}
 const empty={chosen:'尚未选定卡牌',sideboard:'暂无备选卡牌',pool:'还没有投稿，来设计第一张牌吧。'}
 const start=view==='chosen'?'<h2>初始卡牌 <em>4 种　共 12 张</em></h2>'+grid(starter):''
 const groups=view==='pool'?grid(list):rarities.map(r=>{
 const group=list.filter(c=>c.rarity===r)
 return group.length?'<h3>'+r+'</h3>'+grid(group):''
 }).join('')
 content.innerHTML=start+'<h2>'+titles[view]+' <em>'+list.length+' 张</em></h2>'+groups
 if(!list.length)content.innerHTML+='<div class="empty">'+(!last?'正在读取卡池…':empty[view])+'</div>'
}
for(const name of Object.keys(destinations))$('#'+name).onclick=()=>{view=name;render();refresh()}
async function refresh(){
 const ticket=++seq
 try{
 let rows=[]
 for(let i=0;;i+=500){
 const r=await fetch(api+'cards?order=created.desc,id&limit=500&offset='+i,{headers:{apikey},signal:AbortSignal.timeout(10000)})
 if(!r.ok)throw Error()
 const page=await r.json();rows.push(...page);if(page.length<500)break
 }
 if(ticket!==seq)return
 $('#error').textContent=''
 const next=JSON.stringify(rows)
 if(next!==last){last=next;cards=rows;render()}
 }catch{if(ticket===seq)$('#error').textContent='卡池连接中断，正在自动重试…'}
}
async function send(op,d,k=key){
 const r=await fetch(api+'rpc/card_action',{method:'POST',headers:{apikey,'Content-Type':'application/json'},body:JSON.stringify({op,d,k}),signal:AbortSignal.timeout(15000)})
 const data=await r.json()
 if(!r.ok)throw Error(({conflict:'卡牌已更新，请复制修改内容并重新打开。',denied:'只有管理员能修改已提交的卡牌。'})[data.message]||'提交失败，请检查主牌和衍生牌的内容。')
 return data
}
let busy=false
async function run(fn){
 if(busy)return
 busy=true;try{await fn()}catch(err){toast(err.message||'连接失败，请稍后重试。')}finally{busy=false}
}
function change(op,c){
 run(async()=>{
 if(op!=='add'&&!key)return toast('请先登录管理员账号。')
 const moving=Object.hasOwn(destinations,op)
 await send(op,moving?{id:c.id,rev:c.rev}:c);dialog.close()
 if(op==='add')view='pool'
 await refresh();render()
 toast(({chosen:'已选定',sideboard:'已加入备选池',pool:'已退回投稿池',remove:'已移除'})[op]||'已保存')
 })
}
content.onclick=e=>{
 const b=e.target.closest('button');if(!b)return
 const id=b.dataset.id||b.dataset.card,c=cards.find(x=>x.id===id)||starter[id]
 if(b.dataset.move)return change(b.dataset.move,c)
 openPanel(`<h2>${esc(c.title)}</h2><div class="split"><div><p>${c.count?'初始卡组 × '+c.count:esc(c.rarity)+'　·　'+esc(c.author)+(c.rev>1?'　编辑 · '+esc(c.editor):'')}</p><b>${esc(c.tags.join(' · '))}</b>${details(c)}<div class="actions"></div></div><div class="preview">${card(c)}</div></div>${attached(c)}`)
 function action(label,fn){const a=document.createElement('button');a.className='outline';a.textContent=label;a.onclick=fn;$('.actions').append(a)}
 if(key&&c.id)action('编辑卡牌',()=>edit(c))
 if(key&&c.id){for(const name of moves(c))action(destinations[name],()=>change(name,c));action('移除',()=>{if(confirm('确定从卡池移除这张牌？'))change('remove',c)})}
}
$('#admin').onclick=()=>{
 if(key){key='';delete sessionStorage.admin;render();return}
 openPanel('<h2>管理员登录</h2><form>管理员口令<input type="password" autocomplete="current-password" required><button class="gold">登录</button></form>')
 $('form').onsubmit=e=>{e.preventDefault();const p=$('form input').value.trim();run(async()=>{if(!await send('login',{},p))throw Error('口令不正确');sessionStorage.admin=key=p;dialog.close();render();toast('已进入管理模式')})}
}
$('#add').onclick=()=>edit()
function details(c){
 return `<p>${esc(c.body)}</p>${c.plus?'<b>升级后</b><p>'+esc(c.plus)+'</p>':''}${c.note?'<aside><b>补充说明</b><p>'+esc(c.note)+'</p></aside>':''}`
}
function attached(c){
 if(!c.derived?.length)return ''
 return '<h2>衍生牌 <em>'+c.derived.length+' 张</em></h2>'+c.derived.map(x=>`<section class="split related"><div><h3>${esc(x.title)} <em>${esc(x.rarity)} · ${esc(x.kind)}</em></h3>${details(x)}</div><div class="preview">${card(x)}</div></section>`).join('')
}
function editorBlock(c,child=false){
 const hue=c.hue??Math.floor(Math.random()*16777216)
 const select=(title,name,opts)=>`<label>${title}<select name="${name}">${opts.map(x=>`<option ${x===c[name]?'selected':''}>${x}</option>`).join('')}</select></label>`
 return `<section class="split maker" data-hue="${hue}"><div>
 <label>卡牌名<input name="title" maxlength="18" required value="${esc(c.title)}" placeholder="输入卡牌名称"></label>
 <div class="fields">${select('稀有度','rarity',rarities)+select('类型','kind',kinds)+select('费用','cost','1023456789X—'.split(''))}</div>
 <label>卡面描述<textarea name="body" rows="3" maxlength="500" required placeholder="直接输入词条和效果，可换行…">${esc(c.body)}</textarea></label>
 <label>升级后（选填）<textarea name="plus" rows="2" maxlength="500">${esc(c.plus)}</textarea></label>
 <label>补充说明 <em>仅在详情中显示，所有人可见</em><textarea name="note" rows="2" maxlength="2000" placeholder="选填，可补充结算顺序、触发条件等">${esc(c.note)}</textarea></label>
 ${child?'<button type="button" class="removeLink">移除这张衍生牌</button>':''}
 </div><div class="preview"></div></section>`
}
function readBlock(block){
 const data={hue:Number(block.dataset.hue)}
 for(const el of block.querySelectorAll('[name]'))data[el.name]=el.value
 return data
}
function updatePreview(block){
 const v=readBlock(block)
 block.querySelector('.preview').innerHTML=card({...v,title:v.title||'卡牌名',body:v.body||'卡面描述'})
 if(block.parentElement.matches('details'))block.parentElement.querySelector('summary').textContent='衍生牌 · '+(v.title||'未命名')+'（'+v.kind+'）'
}
function edit(c={}){
 if(c.id&&!key)return toast('只有管理员能编辑卡牌。')
 openPanel(`<h2>${c.id?'编辑':'新建'}卡牌</h2><form>
 ${editorBlock(c)}
 <div id="links"></div>
 <button type="button" id="link" class="outline">＋ 添加衍生牌</button>
 ${key?'':'<p>提交后仅管理员可修改或删除，请确认内容。</p>'}<div class="submitRow"><label>你的昵称<input name="editor" maxlength="20" required value="${esc(localStorage.nick)}" placeholder="公开署名，无需注册"></label>
 <button class="gold">${c.id?'保存修改':'提交到投稿池'}</button></div></form>`)
 const form=$('form'),links=$('#links'),add=$('#link')
 function append(x,active){
 const wrap=document.createElement('details')
 wrap.open=active
 wrap.innerHTML='<summary></summary>'+editorBlock(x,true)
 links.append(wrap)
 const block=wrap.querySelector('.maker')
 updatePreview(block)
 block.querySelector('.removeLink').onclick=()=>{
 const v=readBlock(block)
 if((v.title||v.body||v.note||v.plus)&&!confirm('移除这张衍生牌？保存后生效。'))return
 wrap.remove();add.disabled=false
 }
 add.disabled=links.children.length>=10
 if(active){block.querySelector('input').focus({preventScroll:true});wrap.scrollIntoView({block:'start'})}
 }
 updatePreview($('.maker'))
 for(const x of c.derived||[])append(x,false)
 add.onclick=()=>append({rarity:'特殊'},true)
 form.oninput=e=>{const block=e.target.closest('.maker');if(block)updatePreview(block)}
 form.addEventListener('invalid',e=>{const box=e.target.closest('details');if(box)box.open=true},true)
 form.onsubmit=e=>{
 e.preventDefault()
 const blocks=[...form.querySelectorAll('.maker')]
 for(const block of blocks){
 for(const el of block.querySelectorAll('[required]')){
 if(!el.value.trim()){if(el.closest('details'))el.closest('details').open=true;el.focus();return toast('请填写卡牌名和描述。')}
 }
 }
 const [main,...derived]=blocks.map(readBlock),editor=form.elements.editor.value.trim()
 if(!editor)return toast('请填写昵称。')
 localStorage.nick=editor
 change(c.id?'edit':'add',{...main,derived,editor,tags:c.tags||[],id:c.id,rev:c.rev,picked:c.picked})
 }
}
function splitRules(text){
 return text.split(/^## /m).slice(1).map(section=>{
 const [heading,...lines]=section.trim().split(/\r?\n/)
 const title=heading.replace(/^[一二三四五六七八九十]+、/,'').replace('铸造体系（Forge）','铸造与圣器')
 return {title,body:lines.join('\n').trim()}
 })
}
function ruleText(text){
 let html='',table=false
 for(const l of [...esc(text).replace(/\*\*(.+?)\*\*/g,'<b>$1</b>').split(/\r?\n/),'']){
 if(l.startsWith('|')){
 if(!table)html+='<article><table>'
 table=true
 if(!/^\|[\s|:-]+$/.test(l))html+='<tr><td>'+l.slice(1).replace(/\|$/,'').split('|').join('</td><td>')+'</td></tr>'
 continue
 }
 if(table){html+='</table></article>';table=false}
 if(!l.trim())continue
 const t=l.startsWith('#')?'h3':'p'
 html+='<'+t+'>'+l.replace(/^#+\s*/,'').replace(/^- /,'◆ ')+'</'+t+'>'
 }
 return html||'<p>内容待补充</p>'
}
let book=[],revision=0,offline=false
function chapterContent(x){
 const url='https://matthewkai272-ai.github.io/crusader-cards/forge.html'
 if(!x.body.includes(url)&&x.title.trim()!=='铸造与圣器')return ruleText(x.body)
 const body=x.body.replaceAll(url,'').replace(/查看完整规则与示例（V[\d.]+）/g,'').trim()
 return ruleText(body)+'<a class="forge-link" href="'+url+'" target="_blank" rel="noopener" style="display:flex;justify-content:center;align-items:center;padding:14px 10px;margin:20px 0 8px;color:#fff9e9;background:#942f23;border-radius:6px;text-decoration:none;font-size:17px;font-weight:bold">查看完整规则与示例（V3.3） ↗</a>'
}
function showBook(active=-1){
 openPanel('<section class="book"><h2>玩法说明</h2>'+
 (offline?'<p>暂时无法同步，以下为原始版本。</p>':'')+
 book.map((x,i)=>`<details name="rules" ${i===active?'open':''}><summary><span>${String(i+1).padStart(2,'0')}</span>${esc(x.title)}</summary>
 <div class="chapter">${key&&!offline?'<button class="outline" data-edit="'+i+'">编辑本章</button>':''}${chapterContent(x)}<button class="fold">收起本章 ↑</button></div></details>`).join('')+
 (key&&!offline?'<div class="actions"><button class="outline" id="newRule">＋ 新增章节</button></div>':'')+'</section>')
 const boxes=[...panel.querySelectorAll('.book details')]
 boxes.forEach((box,i)=>{
 const scroll=()=>box.scrollIntoView({block:'nearest'})
 box.ontoggle=()=>{if(box.open)box.querySelector('summary').scrollIntoView({block:'nearest'})}
 box.querySelector('.fold').onclick=()=>{box.open=false;scroll()}
 const btn=box.querySelector('[data-edit]')
 if(btn)btn.onclick=()=>editRule(i)
 })
 if($('#newRule'))$('#newRule').onclick=()=>editRule(book.length)
 if(boxes[active])boxes[active].scrollIntoView({block:'start'})
}
function editRule(i){
 if(!key||offline)return
 const x=book[i]||{title:'',body:''}
 openPanel(`<form class="book"><h2>${book[i]?'编辑章节':'新增章节'}</h2>
 <label>章节名称<input name="heading" maxlength="80" required value="${esc(x.title)}"></label>
 <label>正文 <em>可从 Word 粘贴文字，用 ### 标记小标题</em><textarea rows="14" name="body" maxlength="100000">${esc(x.body)}</textarea></label>
 <div class="actions"><button type="button" class="outline">取消</button><button class="gold">保存并公开</button></div></form>`)
 const form=$('form.book')
 form.querySelector('.outline').onclick=()=>showBook(i)
 form.onsubmit=e=>{
 e.preventDefault()
 const title=form.elements.heading.value.trim(),body=form.elements.body.value
 if(!title)return toast('请填写章节名称')
 const entries=book.slice();entries[i]={title,body}
 run(async()=>{
 const r=await fetch(api+'rpc/save_rules',{method:'POST',headers:{apikey,'Content-Type':'application/json'},body:JSON.stringify({k:key,expected:revision,entries}),signal:AbortSignal.timeout(15000)})
 const result=await r.json()
 if(!r.ok)throw Error(({denied:'请重新登录管理员账号',conflict:'目录已更新，请复制内容并重新打开。'})[result.message]||'保存失败，请检查内容长度')
 revision=result;book=entries
 if(dialog.open&&panel.contains(form))showBook(i)
 toast('玩法说明已保存')
 })
 }
}
function openGuide(forge=false){return run(async()=>{
 openPanel('<section class="book"><h2>玩法说明</h2><p>正在读取目录…</p></section>')
 const loading=panel.firstElementChild
 let row
 try{
 const r=await fetch(api+'rulebook?id=eq.1',{headers:{apikey},cache:'no-store',signal:AbortSignal.timeout(6500)})
 if(r.ok)row=(await r.json())[0]
 }catch{}
 offline=!row;revision=row?.revision||0
 book=row?.chapters
 if(!book){
 const r=await fetch('./rules.md?v=33')
 if(!r.ok)throw Error('玩法加载失败，请重试')
 book=splitRules(await r.text())
 }
 if(dialog.open&&panel.contains(loading))showBook(forge?book.findIndex(x=>x.title.includes('铸造')):-1)
})}
$('#guide').onclick=()=>openGuide()
if(location.hash==='#forge')openGuide(true)
render();refresh()
setInterval(()=>{if(!document.hidden)refresh()},12000)
document.addEventListener('visibilitychange',()=>{if(!document.hidden)refresh()})





