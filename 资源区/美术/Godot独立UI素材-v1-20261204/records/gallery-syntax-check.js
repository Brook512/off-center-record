

'use strict';
(function(){
  const $=id=>document.getElementById(id);
  const source=window.ASSET_INDEX;
  const all=source&&Array.isArray(source.assets)?source.assets:[];
  let category='all',query='',filtered=[],current=-1,opener=null;
  const names={scenes:'场景',devices:'设备',components:'组件',cards:'卡牌',icons:'图标',decor:'装饰',covers:'唱片封面'};
  const viewer=$('viewer');
  function text(value){return value==null?'':String(value);}
  function pathOf(asset){
    const value=text(asset.path).replace(/\\/g,'/');
    if(!value||/^[a-z]+:/i.test(value)||value.startsWith('/')||value.split('/').includes('..'))return '';
    return value;
  }
  function titleOf(asset){return text(asset.label)||text(asset.id)||text(asset.path);}
  function alphaText(asset){
    const value=asset.alpha_zero_fraction;
    return typeof value==='number'&&Number.isFinite(value)?'全透明 '+(value*100).toFixed(1)+'%':'透明度待记录';
  }
  function sizeOf(asset){return Number.isFinite(Number(asset.width))&&Number.isFinite(Number(asset.height))?text(asset.width)+' × '+text(asset.height):'尺寸待记录';}
  function notesOf(asset){return Array.isArray(asset.notes)?asset.notes.join('；'):asset.notes&&typeof asset.notes==='object'?JSON.stringify(asset.notes):text(asset.notes);}
  function addText(parent,tag,value,className){const el=document.createElement(tag);el.textContent=value;if(className)el.className=className;parent.append(el);return el;}
  function render(){
    filtered=all.filter(asset=>(category==='all'||asset.category===category)&&[asset.id,asset.path,asset.label].map(text).join(' ').toLocaleLowerCase().includes(query));
    $('grid').replaceChildren();
    filtered.forEach((asset,index)=>{
      const card=document.createElement('article');card.className='asset';
      const button=document.createElement('button');button.type='button';button.className='preview alpha-surface';button.setAttribute('aria-label','放大 '+titleOf(asset));
      const image=document.createElement('img');image.src=pathOf(asset);image.alt=titleOf(asset);image.loading='lazy';image.decoding='async';
      image.addEventListener('error',()=>{image.alt='素材文件暂未找到：'+text(asset.id);});
      button.append(image);button.addEventListener('click',()=>open(index,button));card.append(button);
      const body=document.createElement('div');body.className='asset-body';addText(body,'h2',titleOf(asset),'asset-title');addText(body,'p',text(asset.path),'asset-id');
      const info=document.createElement('div');info.className='asset-meta';addText(info,'span',sizeOf(asset));addText(info,'span',alphaText(asset),'badge');body.append(info);
      card.append(body);$('grid').append(card);
    });
    $('result-count').textContent=filtered.length+' / '+all.length+' 件';
    $('empty').hidden=filtered.length>0||all.length===0;
  }
  function fillViewer(){
    const asset=filtered[current];if(!asset)return;
    $('viewer-title').textContent=titleOf(asset);$('viewer-image').src=pathOf(asset);$('viewer-image').alt=titleOf(asset);$('original').href=pathOf(asset);
    $('viewer-details').replaceChildren();
    const bounds=Array.isArray(asset.visible_bbox_alpha16)?asset.visible_bbox_alpha16.join(', '):'待记录';
    [['尺寸',sizeOf(asset)],['透明',alphaText(asset)],['分类',names[asset.category]||text(asset.category)],['状态',text(asset.status)||'未接入引擎'],['可见边界 α≥16',bounds],['文件',text(asset.path)]].forEach(pair=>addText($('viewer-details'),'p',pair[0]+'：'+pair[1]));
    const notes=notesOf(asset);$('viewer-notes').textContent=notes;$('viewer-notes').hidden=!notes;
    $('viewer-position').textContent=(current+1)+' / '+filtered.length;
    $('previous').disabled=filtered.length<2;$('next').disabled=filtered.length<2;
  }
  function open(index,button){current=index;opener=button;fillViewer();viewer.showModal();$('close').focus();}
  function step(delta){if(!viewer.open||!filtered.length)return;current=(current+delta+filtered.length)%filtered.length;fillViewer();}
  document.querySelectorAll('[data-category]').forEach(button=>button.addEventListener('click',()=>{
    category=button.dataset.category;document.querySelectorAll('[data-category]').forEach(b=>b.setAttribute('aria-pressed',String(b===button)));render();
  }));
  document.querySelectorAll('[data-background]').forEach(button=>button.addEventListener('click',()=>{
    document.body.dataset.preview=button.dataset.background;document.querySelectorAll('[data-background]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.background===button.dataset.background)));
  }));
  $('search').addEventListener('input',event=>{query=event.target.value.trim().toLocaleLowerCase();render();});
  $('close').addEventListener('click',()=>viewer.close());$('previous').addEventListener('click',()=>step(-1));$('next').addEventListener('click',()=>step(1));
  viewer.addEventListener('close',()=>{if(opener&&opener.isConnected)opener.focus();});
  viewer.addEventListener('click',event=>{if(event.target!==viewer)return;const r=viewer.getBoundingClientRect();if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)viewer.close();});
  document.addEventListener('keydown',event=>{if(!viewer.open||event.altKey||event.ctrlKey||event.metaKey)return;if(event.key==='ArrowLeft'){event.preventDefault();step(-1);}if(event.key==='ArrowRight'){event.preventDefault();step(1);}if(event.key==='Escape'){event.preventDefault();viewer.close();}});
  $('total').textContent=all.length;$('load-error').hidden=Boolean(source&&Array.isArray(source.assets));render();
})();
