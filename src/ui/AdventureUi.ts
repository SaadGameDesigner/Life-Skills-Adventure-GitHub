import type Phaser from 'phaser';
import {audioManager} from '../audio';
import {api, buildings, type Profile} from '../services/ApiService';
import {player} from '../services/PlayerService';
import type {CompletionData} from '../types';

// The web export has no PHP host. The XAMPP build keeps the profile picker.
declare const __GUEST_ONLY__: boolean;

function element<K extends keyof HTMLElementTagNameMap>(tag:K, text='') {
  const node=document.createElement(tag);
  node.textContent=text;
  return node;
}
function button(text:string, action:()=>void) {
  const node=element('button',text);
  node.type='button';
  node.onclick=()=>{audioManager.playClick();action();};
  return node;
}
function picture(file:string,alt:string) {
  const img=element('img');
  img.src='assets/sprites/'+file+'.png';
  img.alt=alt;
  return img;
}
// Phaser also listens for mouse events on window. Keep overlay clicks inside the overlay.
function isolateInput(root:HTMLElement) {
  for (const type of ['mousedown','mouseup','pointerdown','pointerup','touchstart','touchend'])
    root.addEventListener(type,event=>event.stopPropagation());
}
function dialog(scene:Phaser.Scene,title:string) {
  const box=element('dialog');
  box.className='adventure';
  isolateInput(box);
  box.setAttribute('aria-label',title);
  const enabled=scene.input.enabled;
  scene.input.enabled=false;
  document.body.append(box);
  box.append(element('h2',title));
  const close=()=>{
    scene.events.off('shutdown',close);
    scene.input.enabled=enabled;
    box.remove();
  };
  box.addEventListener('close',close,{once:true});
  scene.events.once('shutdown',close);
  box.showModal();
  return box;
}
export function chooseExplorer(scene:Phaser.Scene,done:()=>void) {
  if (__GUEST_ONLY__) {
    player.activate(null);
    done();
    return;
  }
  if (document.querySelector('dialog.adventure')) return;
  const box=dialog(scene,'Welcome, little explorer!');
  const prompt=element('label','What should Pip call you?');
  prompt.htmlFor='explorer-name';
  const input=element('input');
  input.id=prompt.htmlFor;
  input.placeholder='Enter your adventure name';
  input.autocomplete='off';
  const label=element('label','Returning explorer');
  label.htmlFor='explorer-list';
  const list=element('select');
  list.id=label.htmlFor;
  const status=element('p','Opening your adventure book…');
  status.setAttribute('role','status');
  const initialSession=api.session();
  let busy=false;
  const back=button('Back',()=>box.close());
  const submit=button('Create Profile',()=>void select('new'));
  const resume=button('Continue Adventure',()=>void select('existing'));
  const guest=button('Play as Guest',()=>void select('guest'));
  let profiles:Profile[]=[];
  function loading(locked:boolean) {
    busy=locked;
    guest.disabled=back.disabled=locked;
    resume.disabled=locked || !list.value;
    submit.disabled=locked;
  }
  async function select(mode:'new'|'existing'|'guest') {
    if (busy) return;
    loading(true);
    status.textContent='Opening your adventure…';
    try {
      let chosen:Profile|null=null;
      if (mode==='guest') {
        try { await initialSession; await api.session(null); } catch { /* Guest works without PHP. */ }
      } else {
        chosen=mode==='new' ? await api.create(input.value) : profiles.find(p=>String(p.player_id)===list.value) ?? null;
        if (!chosen) throw new Error('Choose an explorer from the list.');
        await api.session(chosen.player_id);
      }
      if (!box.isConnected) return;
      player.activate(chosen);
      box.close();
      done();
    } catch (error) {
      status.textContent=(error as Error).message;
      loading(false);
    }
  }
  box.oncancel=e=>{if(busy)e.preventDefault();};
  input.onkeydown=e=>{if(e.key==='Enter' && !submit.disabled){e.preventDefault();submit.click();}};
  box.append(picture('mascot_portrait_happy','Pip the Red Panda'),prompt,input,submit,label,list,resume,status,
    element('p','Guest progress is temporary and will not be saved to your profile.'),guest,back);
  input.focus();
  submit.disabled=resume.disabled=true;
  void (async()=>{
    try {
      const s=await initialSession;
      profiles=await api.profiles();
      if (!box.isConnected || busy) return;
      for(const p of profiles) list.add(new Option(p.nickname,String(p.player_id)));
      if (s.player_id) list.value=String(s.player_id);
      status.textContent=profiles.length?'Choose your explorer or create a new one.':'Be the first explorer to create a profile!';
      loading(false);
    } catch (error) {if(box.isConnected&&!busy)status.textContent=(error as Error).message;}
  })();
}

function showHistory(scene:Phaser.Scene) {
  const box=dialog(scene,'Adventure History');
  const status=element('p','Opening your adventures…');
  const list=element('ol');
  list.className='history-list';
  box.append(status,list,button('Close',()=>box.close()));
  void player.history().then(rows=>{
    if(!box.isConnected)return;
    status.textContent=rows.length?'Your most recent adventures':'Your adventures will appear here after you complete a building!';
    for (const r of rows) {
      const line=element('li');
      line.append(element('strong',buildings[r.building_id].name+'  '+'★'.repeat(r.stars)),
        element('small',r.completed_units+' / '+r.total_units+' '+r.unit_type.replace('_',' ')+' · '+r.mistakes+' mistakes or retries'),
        element('small',new Date(r.completed_at).toLocaleString()));
      list.append(line);
    }
  }).catch(e=>{status.textContent=e.message;});
}
function showChampion(scene:Phaser.Scene) {
  const box=dialog(scene,'Life Skills Champion!');
  const star=picture('gold_star','Gold star');star.className='star';
  box.append(picture('mascot_portrait_celebrating','Pip celebrating'),star,
    element('p',"You've completed all four adventures, little explorer!"));
  for (const def of Object.values(buildings))box.append(element('p','✓ '+def.name));
  box.append(button('Continue Exploring',()=>box.close()));
  audioManager.playStar();
}
export function mapProgress(scene:Phaser.Scene, badge:(level:string,label:string)=>void, canOpen:()=>boolean) {
  const bar=element('nav');bar.className='adventure-tools';bar.setAttribute('aria-label','Explorer progress');
  const name=element('strong'), count=element('span');
  const retry=button('Retry Save',async()=>{
    retry.disabled=true;
    try {for(const id of player.pendingIds) await player.save(id);}
    catch {retry.textContent='Save unavailable · Retry';}
    finally {retry.disabled=false;}
  });
  const history=button('Adventure History',()=>{if(canOpen())showHistory(scene);});
  const change=button('Switch Player',()=>{if(canOpen())chooseExplorer(scene,()=>{render();void player.refresh();});});
  bar.append(name,count,history);
  if (!__GUEST_ONLY__) bar.append(change,retry);
  isolateInput(bar);
  document.body.append(bar);
  function render() {
    name.textContent=player.nickname;
    count.textContent=(player.known?(player.rows.length===4?'★ Champion · ':'')+player.rows.length+' / 4 Buildings Completed':'Loading progress…')+
      (player.refreshFailed?' · Refresh unavailable':'');
    if (!player.known && player.refreshFailed) count.textContent='Progress unavailable';
    retry.hidden=!player.pendingIds.length;
    for(const [key,def] of Object.entries(buildings)) {
      const row=player.rows.find(r=>r.building_id===key);
      badge(def.level,row?'✓ '+'★'.repeat(row.best):'Play!');
    }
    if(!document.querySelector('dialog.adventure') && canOpen() && player.celebrateOnce())showChampion(scene);
  }
  // Phaser's own settings panel should remain above every map control.
  const visibility=()=>{bar.hidden=!canOpen();};
  scene.events.on('update',visibility);
  player.addEventListener('change',render);
  scene.events.once('shutdown',()=>{
    bar.remove();player.removeEventListener('change',render);scene.events.off('update',visibility);
  });
  render();
  void player.refresh();
}
export function victoryStatus(scene:Phaser.Scene,data:CompletionData) {
  const id=player.complete(data);
  if(!id)return;
  const note=element('div');note.className='save-note';note.setAttribute('role','status');
  scene.events.once('shutdown',()=>note.remove());
  isolateInput(note);
  document.body.append(note);
  async function save() {
    note.textContent='Saving your adventure…';
    try {await player.save(id!);note.textContent='Progress saved!';}
    catch {note.replaceChildren('Progress could not be saved. ',button('Try Again',()=>void save()));}
  }
  if (player.profile) void save();
  else note.textContent='Guest adventure completed!';
}
