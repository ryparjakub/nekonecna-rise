import{_ as e,w as t}from"./vendor-D71FA9ib.js";import{Ba as n,Do as r,Eo as i,Iu as a,Jt as o,Lc as s,Lo as c,Mo as l,Oo as u,Po as d,Qt as f,So as p,To as m,Wc as h,Yt as g,as as _,au as ee,bs as v,cl as y,el as te,fs as ne,gi as re,is as ie,jo as b,ko as ae,lt as oe,qt as se,ut as ce,vu as le,wo as x,xu as ue,zu as S}from"./index-BxJKHqB3.js";import{D as de,E as fe,G as pe,d as me,k as he}from"./PlayerPalette-BLcWC04C.js";import{Qt as ge,Tn as _e,n as ve,r as ye}from"./gl-BxTkgfDJ.js";import{t as be}from"./RenderSettings-Z25ijGEK.js";import{t as xe}from"./GameView-R9MlVCV7.js";import{t as Se}from"./WebGLFrameBuilder-DEdYSAkh.js";import{t as Ce}from"./countries-BwkZSJ0T.js";import{$ as we,A as Te,B as C,C as Ee,E as w,F as T,G as De,H as E,I as D,J as Oe,K as ke,L as O,M as Ae,N as je,O as Me,P as k,Q as Ne,R as A,T as j,U as Pe,V as M,W as N,X as Fe,Y as P,Z as Ie,c as F,et as Le,f as Re,h as ze,j as Be,k as Ve,q as He,r as Ue,tt as I,u as We,w as Ge,z as Ke}from"./ScenariosApi-CjQzKI7M.js";import{n as qe}from"./WorkerClient-Bq96Oy7E.js";import{n as Je,t as Ye}from"./ReplayCamera-DALtrFFU.js";import{i as Xe,n as L,t as R}from"./ScenarioEditorStart-CEkdc_WI.js";import{i as Ze,l as Qe,n as z,o as $e,r as et,s as tt,t as B}from"./ScenarioExport-72oujAI8.js";import{mapGameStart as nt,scenarioGameStart as rt}from"./ScenarioStart-DNjTFbpi.js";var V=se(class extends o{constructor(e){if(super(e),e.type!==g.PROPERTY&&e.type!==g.ATTRIBUTE&&e.type!==g.BOOLEAN_ATTRIBUTE)throw Error("The `live` directive is not allowed on child or event bindings");if(!oe(e))throw Error("`live` bindings can only contain a single expression")}render(e){return e}update(e,[t]){if(t===l||t===b)return t;let n=e.element,r=e.name;if(e.type===g.PROPERTY){if(t===n[r])return l}else if(e.type===g.BOOLEAN_ATTRIBUTE){if(!!t===n.hasAttribute(r))return l}else if(e.type===g.ATTRIBUTE&&n.getAttribute(r)===t+``)return l;return ce(e),t}}),it=t().min(1).max(64),at=j.partial().extend({type:e(`set_map_nation`),id:t()}),ot=class{constructor(e,t,n=Le){this.doc=e,this.send=t,this.terrainBatch=n,this.undoStack=[],this.redoStack=[],this.open=[],this.openTerrain=!1,this.revision=0}apply(e){this.run(e),this.redoStack=[]}commit(){this.open.length>0&&this.undoStack.push(this.closeStep())}canUndo(){return this.open.length>0||this.undoStack.length>0}canRedo(){return this.redoStack.length>0}undo(){this.commit();let e=this.undoStack.pop();e!==void 0&&this.redoStack.push(this.applyStep(e))}redo(){let e=this.redoStack.pop();e!==void 0&&this.undoStack.push(this.applyStep(e))}applyStep(e){for(let t of e)this.run(t);return this.closeStep()}run(e){this.open.push(this.applyEdit(e)),this.revision++,e.type===`set_terrain`&&(this.openTerrain=!0)}closeStep(){this.openTerrain&&this.send({type:`end_terrain_edit`});let e=this.open.reverse().flat();return this.open=[],this.openTerrain=!1,e}applyEdit(e){let t=this.doc;switch(e.type){case`set_name`:{let n=it.parse(e.name),r=t.meta.name;return t.meta.name=n,[{type:`set_name`,name:r}]}case`add_nation`:{let n=Me.parse(e.nation);O(t.config,n.team);let r=e.index??t.nations.length;if(t.nations.some(e=>e.id===n.id))throw Error(`nation ${n.id} already exists`);if(t.nations.length>=400)throw Error(`a scenario has at most 400 nations`);if(r<0||r>t.nations.length)throw Error(`no place ${r} in the nation list`);t.nations.splice(r,0,n);let i=t.owners;for(let e=0;e<i.length;e++)i[e]>r&&i[e]++;return this.send({type:`add_nation`,id:n.id,name:n.name,flag:n.flag}),this.send({type:`set_nation`,id:n.id,troops:n.troops,gold:n.gold,playable:n.playable,team:n.team}),[{type:`remove_nation`,id:n.id}]}case`remove_nation`:{let n=N(t,e.id),r=n+1,i=[],a=t.owners;for(let e=0;e<a.length;e++)a[e]===r?(i.push(e),a[e]=0):a[e]>r&&a[e]--;let o=t.structures.filter(t=>t.nation===e.id);t.structures=t.structures.filter(t=>t.nation!==e.id);let s=this.removeWarships(t=>t.nation===e.id),c=t.alliances.filter(t=>t.includes(e.id));t.alliances=t.alliances.filter(t=>!t.includes(e.id));let[l]=t.nations.splice(n,1);return this.send({type:`remove_nation`,id:e.id}),[{type:`add_nation`,nation:l,index:n},...i.length>0?[{type:`set_owner`,tiles:i,owner:e.id}]:[],...o.map(e=>({type:`place_structure`,structure:e})),...s,...c.map(e=>({type:`add_alliance`,nations:e}))]}case`set_nation`:{let{type:n,id:r,...i}=I.parse(e),a=t.nations[N(t,r)];i.team!==void 0&&O(t.config,i.team);let o=Object.keys(i).filter(e=>i[e]!==void 0),s=Object.fromEntries(o.map(e=>[e,i[e]])),c=Object.fromEntries(o.map(e=>[e,a[e]]));Object.assign(a,s);let l=this.removeTeammateAlliances();return this.send({type:n,id:r,...s}),[{type:n,id:r,...c},...l]}case`add_map_nation`:{let n=j.parse(e.nation),r=e.index??t.mapNations.length;if(t.mapNations.some(e=>e.id===n.id))throw Error(`map nation ${n.id} already exists`);if(t.mapNations.length>=400)throw Error(`a map has at most 400 nations`);if(r<0||r>t.mapNations.length)throw Error(`no place ${r} in the map's nation list`);return n.spawn!==null&&D(t.terrain,n.spawn),t.mapNations.splice(r,0,n),[{type:`remove_map_nation`,id:n.id}]}case`remove_map_nation`:{let n=H(t,e.id),[r]=t.mapNations.splice(n,1);return[{type:`add_map_nation`,nation:r,index:n}]}case`set_map_nation`:{let n=t.mapNations[H(t,e.id)],{type:r,id:i,...a}=at.parse(e);a.spawn!==void 0&&a.spawn!==null&&D(t.terrain,a.spawn);let o=Object.keys(a).filter(e=>a[e]!==void 0),s=Object.fromEntries(o.map(e=>[e,n[e]]));return Object.assign(n,Object.fromEntries(o.map(e=>[e,a[e]]))),[{type:r,id:i,...s}]}case`set_owner`:{let n=e.owner===null?0:N(t,e.owner)+1;for(let r of e.tiles)if(A(t,r),n!==0&&!C(t.terrain[r]))throw Error(`tile ${r} can't be owned`);let r=new Map;for(let i of e.tiles){let e=t.owners[i];e!==n&&(r.has(e)||r.set(e,[]),r.get(e).push(i),t.owners[i]=n)}let i=this.removeStructures(e=>t.owners[e.tile]!==N(t,e.nation)+1);return this.send({type:`set_owner`,tiles:e.tiles,owner:e.owner}),[...this.ownerEdits(r),...i]}case`place_structure`:{let n=Ve.parse(e.structure);Ae(t,n);let{type:r,...i}=n;return this.send({type:`place_structure`,unit:r,...i}),[{type:`remove_structure`,tile:n.tile}]}case`add_alliance`:{let n=Be(t,...e.nations);return this.send({type:`add_alliance`,nations:n}),[{type:`remove_alliance`,nations:n}]}case`remove_alliance`:{let n=k(t,...e.nations);if(n===-1)throw Error(`${e.nations.join(` and `)} are not allies`);let[r]=t.alliances.splice(n,1);return this.send({type:`remove_alliance`,nations:r}),[{type:`add_alliance`,nations:r}]}case`set_config`:{let n=w.parse(e.config),r=e.teams??{};for(let[e,i]of Object.entries(r))N(t,e),O(n,i);let i=t.config;t.config=n;let a=n.disabledUnits??[],o=t.structures.filter(e=>a.includes(e.type));t.structures=t.structures.filter(e=>!a.includes(e.type));let s=we(n)?[]:t.warships;s.length>0&&(t.warships=[]);let c=T(n)?[]:t.alliances;c.length>0&&(t.alliances=[]);for(let e of o)this.send({type:`remove_structure`,tile:e.tile});for(let e of s)this.send({type:`remove_warship`,tile:e.tile});for(let e of c)this.send({type:`remove_alliance`,nations:e});let l=this.setTeams(r),u=this.removeTeammateAlliances();for(let e of Object.keys(l))this.send({type:`set_nation`,id:e,team:null});for(let e of Object.keys(l)){let n=t.nations[N(t,e)].team;n!==null&&this.send({type:`set_nation`,id:e,team:n})}return[{type:`set_config`,config:i,teams:l},...u,...o.map(e=>({type:`place_structure`,structure:e})),...s.map(e=>({type:`place_warship`,warship:e})),...c.map(e=>({type:`add_alliance`,nations:e}))]}case`remove_structure`:{A(t,e.tile);let n=Ie(t,e.tile);if(n===void 0)throw Error(`tile ${e.tile} has no structure`);return t.structures=t.structures.filter(e=>e!==n),this.send({type:`remove_structure`,tile:e.tile}),[{type:`place_structure`,structure:n}]}case`place_warship`:{let n=Te.parse(e.warship);return je(t,n),this.send({type:`place_warship`,...n}),[{type:`remove_warship`,tile:n.tile}]}case`remove_warship`:{A(t,e.tile);let n=Ne(t,e.tile);if(n===void 0)throw Error(`tile ${e.tile} has no warship`);return t.warships=t.warships.filter(e=>e!==n),this.send({type:`remove_warship`,tile:e.tile}),[{type:`place_warship`,warship:n}]}case`set_terrain`:{if(e.tiles.length!==e.terrain.length)throw Error(`${e.tiles.length} tiles but ${e.terrain.length} terrain values`);let n=new Map;e.tiles.forEach((r,i)=>{if(A(t,r),!Ke(e.terrain[i]))throw Error(`${e.terrain[i]} is not an authored terrain`);n.set(r,e.terrain[i])});let r=[...n.keys()],i=r.map(e=>t.terrain[e]),a=new Map,o=new Set;for(let[e,r]of n){if(U(t.terrain[e])===U(r))continue;o.add(e);let n=t.owners[e];n!==0&&(a.has(n)||a.set(n,[]),a.get(n).push(e),t.owners[e]=0)}let s=[...this.removeStructures(e=>o.has(e.tile)),...this.removeWarships(e=>o.has(e.tile)),...this.clearSpawns(e=>o.has(e))],c=[];for(let e=0;e<r.length;e+=this.terrainBatch){let a=r.slice(e,e+this.terrainBatch);for(let e of a)t.terrain[e]=n.get(e);let o=this.removeStructures(e=>e.type===S.Port&&!E(t,e.tile));for(let e of o)s.push(e);c.unshift({type:`set_terrain`,tiles:a,terrain:i.slice(e,e+this.terrainBatch)})}return Qe(r,[...n.values()],this.send,this.terrainBatch),[...c,...this.ownerEdits(a),...s]}}}setTeams(e){let t=this.doc,n=P(t.config),r=t=>Object.prototype.hasOwnProperty.call(e,t),i=t.nations.filter(t=>r(t.id)?t.team!==e[t.id]:t.team===null?n.length>0:!n.includes(t.team)),a=Object.fromEntries(i.map(e=>[e.id,e.team]));for(let e of i)e.team=null;for(let n of i)n.team=r(n.id)?e[n.id]:Fe(t);return a}removeTeammateAlliances(){let e=this.doc,t=new Map(e.nations.map(e=>[e.id,e.team])),n=e.alliances.filter(([e,n])=>t.get(e)!==null&&t.get(e)===t.get(n));if(n.length===0)return[];let r=new Set(n);e.alliances=e.alliances.filter(e=>!r.has(e));for(let e of n)this.send({type:`remove_alliance`,nations:e});return n.map(e=>({type:`add_alliance`,nations:e}))}removeStructures(e){let t=this.doc.structures.filter(e);return this.doc.structures=this.doc.structures.filter(t=>!e(t)),t.map(e=>({type:`place_structure`,structure:e}))}removeWarships(e){let t=this.doc.warships.filter(e);return this.doc.warships=this.doc.warships.filter(t=>!e(t)),t.map(e=>({type:`place_warship`,warship:e}))}clearSpawns(e){return this.doc.mapNations.flatMap(t=>{if(t.spawn===null||!e(t.spawn))return[];let n=t.spawn;return t.spawn=null,[{type:`set_map_nation`,id:t.id,spawn:n}]})}ownerEdits(e){return[...e].map(([e,t])=>({type:`set_owner`,tiles:t,owner:e===0?null:this.doc.nations[e-1].id}))}};function H(e,t){let n=e.mapNations.findIndex(e=>e.id===t);if(n===-1)throw Error(`no map nation ${t}`);return n}function U(e){return e===0?`water`:e===159?`impassable`:`land`}function st(e,t,n,r,i,a,o){let s=[],c=new Set,l=Math.abs(n-e),u=-Math.abs(r-t),d=e<n?1:-1,f=t<r?1:-1,p=l+u,m=e,h=t;for(;ct(s,c,m,h,i,a,o),!(m===n&&h===r);){let e=2*p;e>=u&&(p+=u,m+=d),e<=l&&(p+=l,h+=f)}return s}function ct(e,t,n,r,i,a,o){let s=i*i+i,c=Math.max(0,n-i),l=Math.min(a-1,n+i),u=Math.max(0,r-i),d=Math.min(o-1,r+i);for(let i=u;i<=d;i++){let o=i-r;for(let r=c;r<=l;r++){let c=r-n;if(c*c+o*o>s)continue;let l=i*a+r;if(t!==null){if(t.has(l))continue;t.add(l)}e.push(l)}}}var W=class{constructor(e,t,n,r){this.editor=e,this.radius=t,this.changes=n,this.edit=r,this.last=null,this.pending=new Set,this.changed=!1}moveTo(e,t){let{width:n,height:r}=this.editor.doc,i=this.last??{x:e,y:t},a=st(i.x,i.y,e,t,this.radius,n,r);for(let e of a)this.changes(e)&&this.pending.add(e);this.last={x:e,y:t}}flush(){if(this.pending.size===0)return;let e=[...this.pending];this.pending.clear(),this.editor.apply(this.edit(e)),this.changed=!0}end(){return this.flush(),this.editor.commit(),this.changed}},lt=class extends W{constructor(e,t,n){let{doc:r}=e;super(e,n,e=>r.terrain[e]!==t,e=>({type:`set_terrain`,tiles:e,terrain:e.map(()=>t)}))}},ut=class extends W{constructor(e,t,n){let{doc:r}=e;super(e,n,e=>{let n=r.owners[e];return t===null?n!==0:C(r.terrain[e])&&(n===0||r.nations[n-1].id!==t)},e=>({type:`set_owner`,tiles:e,owner:t}))}};function dt(e,t,n,r,i,a){let o=ft(e,t,a);if(o!==null)return o;if(e.config.disabledUnits?.includes(n))return`disabled`;if(n===S.Warship)return i===null?`no_nation`:e.terrain[t]===0?e.warships.length>=1e3?`too_many`:{type:`place_warship`,warship:{nation:i,tile:t}}:`land`;let s=e.owners[t];return s===0?`unowned`:n===S.Port&&!E(e,t)?`no_shore`:{type:`place_structure`,structure:{type:n,tile:t,nation:e.nations[s-1].id,level:n===S.DefensePost?1:r}}}function ft(e,t,n){let r=t%e.width,i=Math.floor(t/e.width),a=null,o=n*n,s=t=>{let n=t%e.width-r,a=Math.floor(t/e.width)-i,s=n*n+a*a;return s>o?!1:(o=s,!0)};for(let t of e.structures)s(t.tile)&&(a={type:`remove_structure`,tile:t.tile});for(let t of e.warships)s(t.tile)&&(a={type:`remove_warship`,tile:t.tile});return a}var pt=1e6,mt=128;async function ht(e,t,n=_t){return e.publish({scenarioId:t.id,title:gt(t.name),description:t.description.trim()===``?v(`scenario_editor.workshop_description`):t.description,previewPng:await n(t.thumbnail,pt),changeNote:v(`scenario_editor.version`,{version:t.version})})}function gt(e){let t=new TextEncoder,n=e.trim()||v(`scenario_editor.untitled`);for(;t.encode(n).length>mt;)n=Array.from(n).slice(0,-1).join(``);return n}async function _t(e,t){let n=await createImageBitmap(new Blob([e],{type:`image/webp`}));try{let{width:e,height:r}=n;for(;;){let i=new OffscreenCanvas(e,r);i.getContext(`2d`).drawImage(n,0,0,e,r);let a=await i.convertToBlob({type:`image/png`}),o=new Uint8Array(await a.arrayBuffer());if(o.length<=t||e===1&&r===1)return o;let s=Math.sqrt(t/o.length)*.9;e=Math.max(1,Math.floor(e*s)),r=Math.max(1,Math.floor(r*s))}}finally{n.close()}}var vt=1.0015,G=50,K=8,q={terrain:[`terrain`,`spawn`],scenario:[`territory`,`units`]};function J(e,t){return q[t].includes(e)?e:e===`spawn`?`territory`:e===`territory`?`spawn`:q[t][0]}function Y(e){return e.mapNations.map(({id:e,name:t,spawn:n})=>({id:e,name:t,tile:n}))}var yt=[`territory`,`borderStamp`,`name`,`structure`,`unit`,`bar`],X=10,Z=100,bt={terrain:`scenario_editor.tool_terrain`,territory:`scenario_editor.tool_nations`,units:`scenario_editor.tool_units`,spawn:`scenario_editor.tool_nations`},xt={[S.City]:`unit_type.city`,[S.DefensePost]:`unit_type.defense_post`,[S.SAMLauncher]:`unit_type.sam_launcher`,[S.MissileSilo]:`unit_type.missile_silo`,[S.Port]:`unit_type.port`,[S.Factory]:`unit_type.factory`,[S.Airport]:`unit_type.airport`,[S.Warship]:`unit_type.warship`},St={disabled:`scenario_editor.unit_disabled`,unowned:`scenario_editor.structure_unowned`,no_shore:`scenario_editor.structure_no_shore`,no_nation:`scenario_editor.warship_no_nation`,land:`scenario_editor.warship_land`,too_many:`scenario_editor.warship_too_many`},Ct=[[S.City,`unit_type.city`],[S.DefensePost,`unit_type.defense_post`],[S.Port,`unit_type.port`],[S.Warship,`unit_type.warship`],[S.TransportShip,`unit_type.boat`],[S.MissileSilo,`unit_type.missile_silo`],[S.SAMLauncher,`unit_type.sam_launcher`],[S.AtomBomb,`unit_type.atom_bomb`],[S.HydrogenBomb,`unit_type.hydrogen_bomb`],[S.MIRV,`unit_type.mirv`],[S.Factory,`unit_type.factory`]],wt=5,Q=Ce.filter(e=>e.code!==`xx`&&e.restricted!==!0);function Tt(e){return{...e,mapBin:e.mapBin?.slice(),map4xBin:e.map4xBin?.slice()}}var $=class extends ae{constructor(...e){super(...e),this.draftId=null,this.status=`loading`,this.error=``,this.width=R,this.height=R,this.doc=null,this.tab=`terrain`,this.tool=`terrain`,this.terrainKind=`land`,this.elevation=0,this.brushRadius=2,this.unitType=S.City,this.structureLevel=1,this.unitProblem=null,this.spawnProblem=!1,this.mapNationId=null,this.placingSpawn=!1,this.nationId=null,this.playMenu=!1,this.settingsOpen=!1,this.settingsRemoved=null,this.starting=!1,this.publishing=!1,this.publishedVersion=null,this.alsoWorkshop=!0,this.publishScenario=!0,this.publishMap=!1,this.publishDialog=!1,this.publishedToWorkshop=!1,this.renaming=null,this.editor=null,this.sessionDoc=null,this.saver=null,this.session=null,this.camera=null,this.gestures=null,this.stroke=null,this.pendingClick=null,this.hover=null,this.spawnList=null,this.spawnsPlacedAt=null,this.hudBus=new n,this.abort=new AbortController}createRenderRoot(){return this}connectedCallback(){super.connectedCallback(),window.addEventListener(`keydown`,e=>this.onKey(e),{signal:this.abort.signal}),window.addEventListener(`beforeunload`,e=>{this.saver?.pending()&&e.preventDefault()},{signal:this.abort.signal}),this.draftId!==null&&this.openDraft(this.draftId)}disconnectedCallback(){super.disconnectedCallback(),this.abort.abort(),this.saver?.flush(),this.endSession()}updated(){this.spawnsPlacedAt=null}async openDraft(e){this.status=`loading`;try{let t=Xe(e);if(t!==null){this.setDraft(e);let n=this.startSession(t.doc,t.files);this.saveDraft(),await n;return}let n=await We(e);if(this.abort.signal.aborted)return;if(typeof n==`string`){this.fail(L(n));return}let r=n??await this.blankDraft(e);if(this.abort.signal.aborted)return;if(typeof r==`string`){this.fail(L(r));return}this.setDraft(e);let i=this.startSession(r);n===null&&this.saveDraft(),await i}catch(e){console.error(`scenario editor: opening the draft failed:`,e),this.fail(v(`scenario_editor.open_failed`))}}async blankDraft(e){let t=await F();if(typeof t==`string`)return t;let n=t.find(t=>t.id===e);if(n===void 0)return`not_found`;let r=He(n.name,R,R);return{...r,meta:{...r.meta,description:n.description}}}setDraft(e){this.draftId=e,this.saver=new Ue(e,()=>this.editor?.doc??this.sessionDoc,()=>this.requestUpdate()),history.replaceState(history.state,``,window.location.pathname+window.location.search+f(e))}fail(e){this.endSession(),this.error=e,this.status=`error`}async resize(){let e=this.doc,t=this.draftId;if(!(e===null||t===null||this.starting)&&M(this.width,this.height)&&!(this.width===e.width&&this.height===e.height)){this.endStroke(),this.status=`loading`;try{let t=Oe(e,this.width,this.height),n=this.startSession(t);this.saveDraft(),await n}catch(e){console.error(`scenario editor: resizing failed:`,e),this.fail(v(`scenario_editor.open_failed`))}}}undoOrRedo(e){let t=this.editor;t===null||this.status!==`ready`||this.starting||this.stroke===null&&((e?!t.canRedo():!t.canUndo())||(e?t.redo():t.undo(),this.settingsRemoved=null,this.saveDraft(),this.requestUpdate()))}saveDraft(){this.saver?.changed()}selectedNation(){return this.doc?.nations.find(e=>e.id===this.nationId)??null}applyEdit(e){let t=this.editor;t===null||this.status!==`ready`||this.starting||(this.endStroke(),this.settingsRemoved=null,t.apply(e),t.commit(),this.saveDraft(),this.requestUpdate())}selectedMapNation(){return this.doc?.mapNations.find(e=>e.id===this.mapNationId)??null}placingNation(){return this.placingSpawn?this.selectedMapNation():null}pickMapNation(e){e!==this.mapNationId&&(this.placingSpawn=!1),this.mapNationId=e,this.spawnProblem=!1}setMapNation(e,t){if(Object.keys(t).every(n=>t[n]===e[n])||!j.safeParse({...e,...t}).success){this.requestUpdate();return}this.applyEdit({type:`set_map_nation`,id:e.id,...t})}addNation(){let e=this.doc;if(e===null||e.nations.length>=400)return;let t=ke(e,e=>v(`scenario_editor.new_nation_name`,{n:e}));this.applyEdit({type:`add_nation`,nation:t}),this.nationId=t.id}setNation(e,t){let n={type:`set_nation`,id:e.id,...t};if(Object.keys(t).every(n=>t[n]===e[n])||!I.safeParse(n).success){this.requestUpdate();return}this.applyEdit(n)}onKey(e){if(this.publishDialog&&e.key===`Escape`){this.publishDialog=!1;return}if(this.placingSpawn&&e.key===`Escape`){this.placingSpawn=!1,this.spawnProblem=!1;return}let t=e.target;if(t instanceof HTMLInputElement&&(t.type===`text`||t.type===`number`))return;let n=t instanceof HTMLInputElement||t instanceof HTMLSelectElement;if(!e.metaKey&&(e.key===`[`||e.key===`]`)){if(n)return;this.setBrushRadius(this.brushRadius+(e.key===`]`?1:-1));return}if(!(e.ctrlKey||e.metaKey)||e.altKey)return;let r=e.key.toLowerCase();if(r===`z`)this.undoOrRedo(e.shiftKey);else if(r===`y`)this.undoOrRedo(!0);else return;e.preventDefault()}onPlay(){if(this.tab===`terrain`){this.playMap();return}let e=this.doc?.nations.filter(e=>e.playable)??[];e.length===1?this.playScenario(e[0].id):this.playMenu=!this.playMenu,this.playMenu&&(this.settingsOpen=!1)}setTab(e){e!==this.tab&&(this.endStroke(),this.pendingClick=null,this.tab=e,this.tool=J(this.tool,e),this.unitProblem=null,this.spawnProblem=!1,this.placingSpawn=!1,e===`terrain`&&(this.settingsOpen=!1,this.playMenu=!1),this.showScenarioPasses())}showScenarioPasses(){let e=this.session?.passes;if(e!=null)for(let t of yt)e.live[t]=this.tab===`scenario`&&e.shown[t]}currentSpawnMarkers(e){let t=this.spawnList;if(t?.editor===e&&t.revision===e.revision)return t.markers;let n=Y(e.doc);return this.spawnList={editor:e,revision:e.revision,markers:n},n}toggleSettings(){this.settingsOpen=!this.settingsOpen,this.settingsRemoved=null,this.settingsOpen&&(this.playMenu=!1)}setSetting(e,t){let n=this.doc;if(n===null)return;let r={...n.config,[e]:t};if(t===void 0&&delete r[e],JSON.stringify(t)===JSON.stringify(n.config[e])||!w.safeParse(r).success){this.requestUpdate();return}let i=this.counts(n);this.applyEdit({type:`set_config`,config:r});let a=this.counts(n),o={structures:i.structures-a.structures,warships:i.warships-a.warships,alliances:i.alliances-a.alliances};this.settingsRemoved=Object.values(o).some(e=>e>0)?o:null}counts(e){return{structures:e.structures.length,warships:e.warships.length,alliances:e.alliances.length}}playScenario(e){this.testPlay([`scenario`],(t,n,r)=>rt(t,e,r))}playMap(){let e=this.doc;if(!(e===null||this.status!==`ready`||this.starting)){if(!z(e.meta.name)){p(v(`scenario_editor.play_map_name_invalid`));return}if(this.endStroke(),!e.terrain.some(C)){p(v(`scenario_editor.play_map_no_land`));return}this.testPlay([`map`],nt)}}async testPlay(e,t){let n=this.editor,r=this.session?.worker??null,i=this.draftId,a=this.saver;if(!(n===null||r===null||i===null||a===null)&&!(this.status!==`ready`||this.starting)){this.endStroke(),this.playMenu=!1,this.starting=!0;try{let o=await a.flush();if(o!==null){p(L(o));return}let l=await B(n.doc,e=>r.editorCommand(e),{scenario:{id:i,version:0},gitCommit:y.gitCommit(),kinds:e}),u=document.querySelector(`username-input`),d=u?.resolvedName()??c(),m=new s().anonymizeToggle()?null:u?.getClanTag()??null,h=await t(l,i,{username:d.name,clanTag:m});if(this.abort.signal.aborted)return;ne(f(i)),this.dispatchEvent(new CustomEvent(`join-lobby`,{detail:h,bubbles:!0,composed:!0,cancelable:!0}))}catch(e){console.error(`scenario editor: test play failed:`,e),p(v(`scenario_editor.play_failed`))}finally{this.starting=!1}}}async publish(){let e=this.editor,t=this.session?.worker??null,n=this.draftId,r=this.saver;if(e===null||t===null||n===null||r===null||this.status!==`ready`||this.starting)return;let i=[...this.publishScenario?[`scenario`]:[],...this.publishMap?[`map`]:[]];if(i.length===0)return;if(this.publishMap&&!z(e.doc.meta.name)){p(v(`scenario_editor.map_name_invalid`));return}let a=e.doc.mapNations.find(e=>e.spawn===null);if(this.publishMap&&a!==void 0){p(v(`scenario_editor.map_nation_no_spawn`,{name:a.name}));return}if(i.length>1&&!et(e.doc)){p(v(`scenario_editor.map_nations_mismatch`));return}this.publishDialog=!1,this.endStroke(),this.playMenu=!1,this.starting=!0,this.publishing=!0;let o=this.alsoWorkshop?h():null;try{let a=await r.flush();if(a!==null){p(L(a));return}let s=await F();if(typeof s==`string`){p(L(s));return}let c=s.find(e=>e.id===n);if(c===void 0){p(L(`not_found`));return}let l=(c.latestVersion??0)+1,{meta:u}=e.doc,d=new Uint8Array,f=structuredClone(e.doc),m=await Re(n,await B(f,e=>t.editorCommand(e),{scenario:{id:n,version:l},gitCommit:y.gitCommit(),kinds:i,renderThumbnail:async e=>d=await Ze(e)}));if(this.abort.signal.aborted)return;if(typeof m==`string`){p(L(m));return}this.publishedVersion=m.version,this.publishedToWorkshop=!1;let h=await ze(n,m.version,f);typeof h==`string`&&console.warn(`scenario editor: storing the document failed:`,h),o!==null&&await this.publishWorkshop(o,{id:n,name:u.name,description:u.description,version:m.version,thumbnail:d})}catch(e){console.error(`scenario editor: publishing failed:`,e),p(v(`scenario_editor.publish_failed`))}finally{this.starting=!1,this.publishing=!1}}async publishWorkshop(e,t){try{let n=await ht(e,t);if(this.abort.signal.aborted)return;if(!n.ok)throw Error(n.error);this.publishedToWorkshop=!0,n.legalAgreementRequired&&(e.open(n.itemId).catch(()=>{}),p(v(`scenario_editor.workshop_agreement`)))}catch(e){if(console.error(`scenario editor: Workshop publishing failed:`,e),this.abort.signal.aborted)return;p(v(`scenario_editor.workshop_failed`))}}async startSession(e,t){this.endSession(),this.status=`loading`,this.sessionDoc=e,this.doc=null,this.editor=null,this.width=e.width,this.height=e.height;let n={abort:new AbortController,worker:null,view:null,canvas:null,rafId:null,passes:null};this.session=n;let{signal:r}=n.abort;if(await Promise.all([ye(),this.updateComplete]),r.aborted)return;let i=new s,a=$e(),o=new _e(a.config,!1),c=null,l=null,u=this.querySelector(`player-info-overlay`),d=await tt(e,async e=>{let t=await re(Tt(e));if(r.aborted)throw new DOMException(`closed`,`AbortError`);let s=new qe(a,void 0,void 0,e);if(n.worker=s,await s.initialize(),r.aborted)throw s.cleanup(),new DOMException(`closed`,`AbortError`);let d=new xe(s,o,t,void 0,``,null,a.gameID,[]);return c=d,l=this.createView(n,t.gameMap,d,o,i),s.start(e=>{if(`errMsg`in e){console.error(`scenario editor: engine error:`,e.errMsg);return}d.update(e),l?.update(d),u?.tick()}),e=>{s.editorCommand(e).catch(t=>{console.error(`scenario editor: command failed:`,e.type,t)})}},t).catch(e=>{if(r.aborted)return null;throw e});d===null||r.aborted||(this.editor=new ot(e,d),this.settingsRemoved=null,this.doc=e,this.status=`ready`,u!==null&&c!==null&&(u.game=c,u.eventBus=this.hudBus,u.transform=this.transform(n.canvas),u.init()))}createView(e,t,n,r,i){let a=t.width(),o=t.height(),s=document.createElement(`canvas`);s.className=`absolute inset-0 w-full h-full`,this.querySelector(`#scenario-editor-canvas`).replaceChildren(s),e.canvas=s;let c=be();me(c,i.graphicsOverrides());let l=null,u;try{u=new ve(s,{mapWidth:a,mapHeight:o,unitTypes:[...pe],players:[],maxPlayers:1024},()=>{let e=new Uint8Array(a*o);for(let n=0;n<e.length;n++)e[n]=t.terrainByte(n);return e},new Float32Array(4096*2*4),r,c,e=>(l=e,0),()=>{l=null})}catch(e){throw e instanceof de&&he(e.glStatus),e}e.view=u,e.passes={live:c.passEnabled,shown:{...c.passEnabled}},this.showScenarioPasses();let d=new Se(u);u.onContextRestored=()=>d.restoreContext(n);let f=new Je(a,o);f.fit(s.clientWidth,s.clientHeight),this.camera=f,this.gestures=new Ye(f);let p=null,m=t=>{f.step(p===null?0:t-p),p=t,u.setCameraState(f.x,f.y,f.zoom*fe());let n=l;l=null,n?.(t),e.rafId=requestAnimationFrame(m),this.stroke?.confirmed&&this.stroke.brush.flush(),this.placeBrushPreview(s),this.placeSpawnMarkers(s)};return e.rafId=requestAnimationFrame(m),d}transform(e){return{screenToWorldCoordinates:(t,n)=>{let r=e.getBoundingClientRect(),i=this.camera.worldAt(t-r.left,n-r.top,r.width,r.height);return new le(Math.floor(i.x),Math.floor(i.y))}}}endSession(){let e=this.session;e!==null&&(this.session=null,e.abort.abort(),e.rafId!==null&&cancelAnimationFrame(e.rafId),e.view?.dispose(),e.canvas?.remove(),e.worker?.cleanup(),this.stroke=null,this.pendingClick=null,this.camera=null,this.gestures=null,this.hudBus=new n)}onPointerDown(e){let t=e.currentTarget;t.setPointerCapture(e.pointerId);let n=t.getBoundingClientRect(),r=e.clientX-n.left,i=e.clientY-n.top,a=this.stroke;if(a!==null)a.confirmed?this.endStroke():this.stroke=null,this.gestures?.down(a.pointerId,a.x,a.y);else if(this.tool===`units`||this.tool===`spawn`)this.pendingClick=e.button===0&&this.gestures?.active===!1?{pointerId:e.pointerId,x:r,y:i}:null;else if(e.button===0&&this.gestures?.active===!1&&this.startStroke(e.pointerId,e.pointerType!==`touch`,r,i,n))return;this.gestures?.down(e.pointerId,r,i)}startStroke(e,t,n,r,i){let a=this.editor;if(a===null||this.status!==`ready`||this.starting)return!1;this.settingsRemoved=null;let o=this.terrainKind===`water`?0:this.terrainKind===`land`?Pe(this.elevation):159,s=this.tool===`terrain`?new lt(a,o,this.brushRadius):new ut(a,this.selectedNation()?.id??null,this.brushRadius);return this.stroke={pointerId:e,brush:s,x:n,y:r,startX:n,startY:r,confirmed:t},this.paint(n,r,i),!0}paint(e,t,n){let r=this.stroke,i=this.camera;if(r===null||i===null)return;r.x=e,r.y=t;let a=i.worldAt(e,t,n.width,n.height);r.brush.moveTo(Math.floor(a.x),Math.floor(a.y))}endStroke(){let e=this.stroke;e!==null&&(this.stroke=null,e.brush.end()&&this.saveDraft(),this.requestUpdate())}onPointerMove(e){let t=e.currentTarget.getBoundingClientRect();this.hover={x:e.clientX-t.left,y:e.clientY-t.top};let n=this.pendingClick;n?.pointerId===e.pointerId&&Math.hypot(this.hover.x-n.x,this.hover.y-n.y)>K&&(this.pendingClick=null);let r=this.stroke;if(r?.pointerId===e.pointerId){if(e.buttons&1){let{x:e,y:n}=this.hover;Math.hypot(e-r.startX,n-r.startY)>K&&(r.confirmed=!0),this.paint(e,n,t);return}this.endStroke(),this.gestures?.down(e.pointerId,this.hover.x,this.hover.y)}let i=this.gestures;this.status===`ready`&&i?.active===!1&&this.hudBus.emit(new ge(e.clientX,e.clientY)),i?.move(e.pointerId,e.clientX-t.left,e.clientY-t.top,t.width,t.height)}onPointerCancel(e){this.pendingClick=null,this.stroke?.pointerId===e.pointerId&&!this.stroke.confirmed&&(this.stroke=null),this.onPointerUp(e)}onPointerUp(e){if(this.stroke?.pointerId===e.pointerId&&this.endStroke(),this.pendingClick?.pointerId===e.pointerId){this.pendingClick=null;let t=e.currentTarget.getBoundingClientRect(),n=e.clientX-t.left,r=e.clientY-t.top;if(this.tool===`units`)this.clickUnit(n,r,t);else if(this.placingNation()!==null)this.placeSpawn(n,r,t);else{let e=this.markerAt(n,r,t);e!==null&&this.pickMapNation(e)}}this.gestures?.up(e.pointerId),e.pointerType!==`mouse`&&(this.hover=null)}clickUnit(e,t,n){let r=this.doc,i=this.camera;if(r===null||i===null)return;let a=i.worldAt(e,t,n.width,n.height),o=Math.floor(a.x),s=Math.floor(a.y);if(o<0||s<0||o>=r.width||s>=r.height)return;let c=dt(r,s*r.width+o,this.placedType(r),this.structureLevel,this.selectedNation()?.id??null,X/i.zoom);if(typeof c==`string`){this.unitProblem=c;return}this.unitProblem=null,this.applyEdit(c)}tileAt(e,t,n){let r=this.doc,i=this.camera;if(r===null||i===null)return null;let a=i.worldAt(e,t,n.width,n.height),o=Math.floor(a.x),s=Math.floor(a.y);return o<0||s<0||o>=r.width||s>=r.height?null:s*r.width+o}markerAt(e,t,n){let r=this.doc,i=this.camera;if(r===null||i===null)return null;let a=Math.max(X,Math.max(12,i.zoom)/2),o=null,s=a;for(let a of r.mapNations){if(a.spawn===null)continue;let c=(a.spawn%r.width+.5-i.x)*i.zoom+n.width/2,l=(Math.floor(a.spawn/r.width)+.5-i.y)*i.zoom+n.height/2,u=Math.hypot(e-c,t-l);(u<s||u===s&&(o===null||o!==this.mapNationId))&&(s=u,o=a.id)}return o}addMapNation(){let e=this.doc;if(e===null||e.mapNations.length>=400)return;let t=De(e,e=>v(`scenario_editor.new_nation_name`,{n:e}));this.applyEdit({type:`add_map_nation`,nation:t}),this.pickMapNation(t.id)}placeSpawn(e,t,n){let r=this.doc,i=this.placingNation(),a=this.tileAt(e,t,n);r===null||i===null||a===null||(this.spawnProblem=!C(r.terrain[a]),!this.spawnProblem&&(this.placingSpawn=!1,i.spawn!==a&&this.applyEdit({type:`set_map_nation`,id:i.id,spawn:a})))}setBrushRadius(e){this.brushRadius=Math.max(0,Math.min(G,e))}placeBrushPreview(e){let t=this.brushPreview,n=this.camera,r=this.hover;if(t===null)return;if(r===null||n===null){t.style.display=`none`;return}let i=e.clientWidth,a=e.clientHeight,o=n.worldAt(r.x,r.y,i,a),s=(Math.floor(o.x)+.5-n.x)*n.zoom+i/2,c=(Math.floor(o.y)+.5-n.y)*n.zoom+a/2,l=(2*(this.stroke?.brush.radius??(this.tool===`units`||this.tool===`spawn`?0:this.brushRadius))+1)*n.zoom;t.style.display=`block`,t.style.left=`${s-l/2}px`,t.style.top=`${c-l/2}px`,t.style.width=`${l}px`,t.style.height=`${l}px`}placeSpawnMarkers(e){let t=this.spawnLayer,n=this.camera,r=this.doc;if(t===null||n===null||r===null)return;let i=e.clientWidth,a=e.clientHeight,o=this.editor?.revision,s=this.placingNation(),c=s!==null&&this.hover!==null?{id:s.id,...this.hover}:null,l=c===null?``:`${c.id} ${c.x} ${c.y}`,u=`${o} ${n.x} ${n.y} ${n.zoom} ${i} ${a} ${l}`;if(u===this.spawnsPlacedAt)return;this.spawnsPlacedAt=u;let d=new Map(r.mapNations.map(e=>[e.id,e.spawn]));t.style.setProperty(`--spawn-size`,`${Math.max(12,n.zoom)}px`);for(let e of t.children){let t=e.dataset.spawnMarker;if(c?.id===t){e.hidden=!d.has(t),e.style.transform=`translate(${c.x}px, ${c.y}px)`;continue}let o=e.dataset.tile===``?null:Number(e.dataset.tile);if(e.hidden=o===null||d.get(t)!==o,o===null)continue;let s=o%r.width+.5,l=Math.floor(o/r.width)+.5;e.style.transform=`translate(${(s-n.x)*n.zoom+i/2}px, ${(l-n.y)*n.zoom+a/2}px)`}}onWheel(e){e.preventDefault();let t=e.currentTarget.getBoundingClientRect();this.camera?.zoomAt(e.clientX-t.left,e.clientY-t.top,vt**+-e.deltaY,t.width,t.height)}render(){return d`
      <!-- Below the game's modals (z-[9999] and up), like the replay viewer. -->
      <div class="fixed inset-0 z-[9000] bg-black text-white">
        <div id="scenario-editor-canvas" class="absolute inset-0"></div>
        <div
          class="absolute inset-0 touch-none cursor-crosshair"
          @pointerdown=${this.onPointerDown}
          @pointermove=${this.onPointerMove}
          @pointerup=${this.onPointerUp}
          @pointercancel=${this.onPointerCancel}
          @pointerleave=${()=>this.hover=null}
          @wheel=${this.onWheel}
          @contextmenu=${e=>{e.preventDefault()}}
        ></div>
        ${this.status===`ready`?d`
                <!-- The frame loop places it (placeBrushPreview). -->
                <div
                  id="scenario-editor-brush"
                  class="pointer-events-none absolute hidden rounded-full border border-white/80 shadow-[0_0_0_1px_rgba(0,0,0,0.6)]"
                ></div>
                ${this.tab===`terrain`?this.renderSpawnMarkers():b}
              `:b}
        <!-- Its offset puts the hover card below the bar. The Terrain tab
             hides the territory and units it describes. -->
        <player-info-overlay
          class=${this.tab===`terrain`?`hidden`:``}
          style="--game-health-offset: 3.5rem"
        ></player-info-overlay>
        ${this.status===`ready`?this.renderBar():b}
        ${this.status===`ready`?this.renderTools():b}
        ${this.status===`ready`&&this.publishDialog?this.renderPublishDialog():b}
        ${this.status===`loading`?this.renderPanel(d`<p>${v(`scenario_editor.loading`)}</p>`):b}
        ${this.status===`error`?this.renderPanel(d`
                <p class="mb-4">${this.error}</p>
                <a class="underline" href=${_()}>
                  ${v(`scenario_editor.exit`)}
                </a>
              `):b}
      </div>
    `}renderSpawnMarkers(){let e=this.selectedMapNation()?.id;return d`
      <div
        id="scenario-editor-spawns"
        class="pointer-events-none absolute inset-0 overflow-hidden"
      >
        ${this.currentSpawnMarkers(this.editor).map(t=>{let n=t.id===e,r=n?`border-yellow-300`:`border-white`,i=n?`bg-yellow-300/50`:`bg-white/40`;return d`<div
            class="absolute top-0 left-0 ${n?`z-10`:``}"
            data-spawn-marker=${t.id}
            data-tile=${t.tile??``}
          >
            <div
              class="absolute size-[var(--spawn-size)] -translate-x-1/2 -translate-y-1/2 rounded-full border-2 shadow-[0_0_0_1px_rgba(0,0,0,0.6)] ${r} ${i}"
            ></div>
            <span
              class="absolute top-[calc(var(--spawn-size)/2_+_2px)] -translate-x-1/2 whitespace-nowrap text-xs [text-shadow:0_0_3px_black] ${n?`font-semibold text-yellow-300`:`text-white`}"
              >${t.name}</span
            >
          </div>`})}
      </div>
    `}renderPanel(e){return d`
      <div class="absolute inset-0 flex items-center justify-center p-4">
        <div
          class="w-full max-w-lg max-h-full overflow-y-auto rounded-lg bg-zinc-900 p-6 shadow-xl"
        >
          ${e}
        </div>
      </div>
    `}sizeInputs(){let e=M(this.width,this.height);return d`
      <label class="flex items-center gap-1">
        ${v(`scenario_editor.width`)}
        <input
          type="number"
          step="4"
          class="w-24 rounded bg-zinc-800 px-2 py-1 text-white"
          .value=${String(this.width)}
          @input=${e=>this.width=Number(e.target.value)}
        />
      </label>
      <label class="flex items-center gap-1">
        ${v(`scenario_editor.height`)}
        <input
          type="number"
          step="4"
          class="w-24 rounded bg-zinc-800 px-2 py-1 text-white"
          .value=${String(this.height)}
          @input=${e=>this.height=Number(e.target.value)}
        />
      </label>
      ${e?b:d`<p class="w-full text-sm text-red-400">
              ${v(`scenario_editor.size_rule`,{max:Ee.toLocaleString()})}
            </p>`}
    `}renderName(e){let t=this.renaming;if(t===null)return d`<span class="flex items-center gap-1">
        <span class="font-semibold">${e}</span>
        <button
          class="rounded p-1 text-zinc-400 hover:bg-zinc-700 hover:text-white disabled:opacity-50"
          title=${v(`scenario_editor.rename`)}
          aria-label=${v(`scenario_editor.rename`)}
          data-rename
          ?disabled=${this.status!==`ready`||this.starting}
          @click=${()=>void this.startRename()}
        >
          <svg
            class="h-4 w-4"
            viewBox="0 0 20 20"
            fill="currentColor"
            aria-hidden="true"
          >
            <path
              d="M13.6 2.6a2 2 0 0 1 2.8 0l1 1a2 2 0 0 1 0 2.8L7.3 16.5l-4.3 1 1-4.3L13.6 2.6Z"
            />
          </svg>
        </button>
      </span>`;let n=z(t.trim());return d`<span class="flex flex-col">
      <input
        type="text"
        class="rounded border bg-zinc-800 px-2 py-1 font-semibold text-white ${n?`border-zinc-600`:`border-red-500`}"
        maxlength="29"
        aria-label=${v(`scenario_editor.name`)}
        aria-invalid=${!n}
        aria-describedby=${n?b:`scenario-editor-name-invalid`}
        data-rename-input
        .value=${t}
        @input=${e=>this.renaming=e.target.value}
        @keydown=${e=>{e.key===`Enter`?this.finishRename(`enter`):e.key===`Escape`&&this.finishRename(`cancel`)}}
        @blur=${()=>this.finishRename(`blur`)}
      />
      ${n?b:d`<span
              id="scenario-editor-name-invalid"
              class="text-sm text-red-400"
              data-name-invalid
            >
              ${v(`scenario_editor.name_invalid`)}
            </span>`}
    </span>`}async startRename(){if(this.doc===null)return;this.renaming=this.doc.meta.name,await this.updateComplete;let e=this.querySelector(`[data-rename-input]`);e?.focus(),e?.select()}finishRename(e){let t=this.renaming?.trim();if(t===void 0)return;let n=z(t);e===`enter`&&!n||(this.renaming=null,!(e===`cancel`||!n||t===this.doc?.meta.name)&&this.applyEdit({type:`set_name`,name:t}))}renderBar(){let e=this.doc,t=`rounded bg-zinc-700 px-3 py-1 hover:bg-zinc-600 disabled:opacity-50`,n=(e,t,n)=>d`<button
        class="flex-1 border-b-4 border-transparent px-4 text-base font-semibold text-zinc-400 hover:bg-zinc-800 hover:text-zinc-100 aria-selected:border-blue-500 aria-selected:bg-zinc-800 aria-selected:text-white"
        role="tab"
        aria-selected=${this.tab===e}
        title=${v(n)}
        data-tab=${e}
        @click=${()=>this.setTab(e)}
      >
        ${v(t)}
      </button>`;return d`
      <div
        class="absolute top-0 left-0 right-0 flex min-h-12 flex-wrap items-center gap-3 bg-zinc-900/90 px-4"
      >
        ${this.renderName(e.meta.name)}
        <div class="flex max-w-xl flex-1 self-stretch" role="tablist">
          ${n(`terrain`,`scenario_editor.tab_terrain`,`scenario_editor.tab_terrain_hint`)}
          ${n(`scenario`,`scenario_editor.tab_scenario`,`scenario_editor.tab_scenario_hint`)}
        </div>
        ${this.renderSaveState()}
        ${this.tab===`scenario`?d`<button
                class=${t}
                aria-expanded=${this.settingsOpen}
                @click=${()=>this.toggleSettings()}
              >
                ${v(`scenario_editor.settings`)}
              </button>`:b}
        <button
          class=${t}
          aria-expanded=${this.playMenu}
          ?disabled=${this.starting}
          @click=${()=>this.onPlay()}
        >
          ${v(this.starting&&!this.publishing?`scenario_editor.starting`:`scenario_editor.play`)}
        </button>
        ${this.publishedVersion===null?b:d`<span class="text-sm text-green-400">
                ${v(this.publishedToWorkshop?`scenario_editor.published_workshop`:`scenario_editor.published`,{version:this.publishedVersion})}
              </span>`}
        <button
          class=${t}
          aria-haspopup="dialog"
          ?disabled=${this.starting}
          @click=${()=>this.openPublishDialog()}
        >
          ${v(this.publishing?`scenario_editor.publishing`:`scenario_editor.publish`)}
        </button>
        <a class=${t} href=${_()}>
          ${v(`scenario_editor.exit`)}
        </a>
      </div>
      ${this.playMenu?this.renderPlayMenu():b}
      ${this.settingsOpen?this.renderSettings():b}
    `}renderSaveState(){let e=this.saver;if(e===null)return b;let t=e.error;return t===null?d`<span class="ml-auto text-sm text-zinc-400">
      ${v(e.pending()?`scenario_editor.saving`:`scenario_editor.saved`)}
    </span>`:d`
        <span class="ml-auto text-sm text-red-400">
          ${v(`scenario_editor.save_failed`,{error:L(t)})}
        </span>
        <button
          class="rounded bg-zinc-700 px-3 py-1 hover:bg-zinc-600"
          @click=${()=>void e.flush()}
        >
          ${v(`scenario_editor.retry`)}
        </button>
      `}openPublishDialog(){this.endStroke(),this.playMenu=!1,this.settingsOpen=!1,this.publishDialog=!0}renderPublishDialog(){let e=(e,t,n,r)=>d`
      <label class="flex items-start gap-2">
        <input
          type="checkbox"
          class="mt-1"
          .checked=${V(e)}
          @change=${e=>t(e.target.checked)}
        />
        <span>
          <span class="font-semibold">${v(n)}</span>
          <span class="block text-zinc-400">${v(r)}</span>
        </span>
      </label>
    `;return d`
      <div
        class="absolute inset-0 z-10 flex items-center justify-center bg-black/60"
        @click=${e=>{e.target===e.currentTarget&&(this.publishDialog=!1)}}
      >
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="scenario-editor-publish-title"
          class="flex w-96 max-w-[calc(100%-2rem)] flex-col gap-3 rounded-lg bg-zinc-900 p-4 text-sm"
        >
          <h2
            id="scenario-editor-publish-title"
            class="text-base font-semibold"
          >
            ${v(`scenario_editor.publish_as`)}
          </h2>
          ${e(this.publishScenario,e=>this.publishScenario=e,`scenario_editor.publish_scenario`,`scenario_editor.publish_scenario_hint`)}
          ${e(this.publishMap,e=>this.publishMap=e,`scenario_editor.publish_map`,`scenario_editor.publish_map_hint`)}
          ${h()===null?b:d`<label class="flex items-center gap-2">
                  <input
                    type="checkbox"
                    .checked=${V(this.alsoWorkshop)}
                    @change=${e=>this.alsoWorkshop=e.target.checked}
                  />
                  ${v(`scenario_editor.publish_workshop`)}
                </label>`}
          <div class="flex justify-end gap-2">
            <button
              class=${`rounded bg-zinc-700 px-3 py-1 hover:bg-zinc-600 disabled:opacity-50`}
              @click=${()=>this.publishDialog=!1}
            >
              ${v(`common.cancel`)}
            </button>
            <button
              class="rounded bg-blue-600 px-3 py-1 hover:bg-blue-500 disabled:opacity-50"
              ?disabled=${this.starting||!this.publishScenario&&!this.publishMap}
              @click=${()=>void this.publish()}
            >
              ${v(`scenario_editor.publish`)}
            </button>
          </div>
        </div>
      </div>
    `}renderPlayMenu(){let e=this.doc.nations.filter(e=>e.playable),t=`rounded bg-zinc-700 px-2 py-1 hover:bg-zinc-600 disabled:opacity-50`;return d`
      <div
        class="absolute top-14 left-1/2 flex max-h-[calc(100%-4.5rem)] w-64 -translate-x-1/2 flex-col gap-2 overflow-y-auto rounded-lg bg-zinc-900/90 p-3 text-sm"
      >
        ${e.length===0?d`<p>${v(`scenario_editor.play_no_playable`)}</p>`:d`
                <h2 class="font-semibold">
                  ${v(`scenario_editor.play_as`)}
                </h2>
                <ul class="flex flex-col gap-1">
                  ${e.map(e=>d`<li>
                        <button
                          class="${t} w-full truncate text-left"
                          @click=${()=>this.playScenario(e.id)}
                        >
                          ${e.name}
                        </button>
                      </li>`)}
                </ul>
              `}
        <button class=${t} @click=${()=>this.playMenu=!1}>
          ${v(`common.cancel`)}
        </button>
      </div>
    `}renderSettings(){let e=this.doc.config,t=`rounded bg-zinc-800 px-2 py-1 text-white`,n=e=>e.target,r=(t,r)=>d`<label class="flex items-center gap-2">
        <input
          type="checkbox"
          .checked=${V(e[t])}
          @change=${e=>this.setSetting(t,n(e).checked)}
        />
        ${v(r)}
      </label>`,i=e.disabledUnits??[],a=e.doomsdayClock?.enabled===!0,o=e.overtime?.enabled===!0;return d`
      <!-- Inert while a test play starts, as the tools panel is. Above
           the tools panel, which it overlaps on a narrow screen. -->
      <div
        class="absolute top-14 left-1/2 z-10 flex max-h-[calc(100%-4.5rem)] w-72 -translate-x-1/2 flex-col gap-2 overflow-y-auto rounded-lg bg-zinc-900/90 p-3 text-sm ${this.starting?`opacity-50`:``}"
        ?inert=${this.starting}
      >
        <div class="flex items-center justify-between">
          <h2 class="font-semibold">
            ${v(`scenario_editor.settings`)}
          </h2>
          <button
            class="text-lg leading-none text-zinc-400 hover:text-white"
            aria-label=${v(`common.close`)}
            @click=${()=>this.toggleSettings()}
          >
            &times;
          </button>
        </div>
        ${this.settingsRemoved===null?b:d`<p class="text-amber-300" role="status">
                ${v(`scenario_editor.settings_removed`,this.settingsRemoved)}
              </p>`}
        <label class="flex flex-col gap-1">
          ${v(`difficulty.difficulty`)}
          <select
            class=${t}
            @change=${e=>this.setSetting(`difficulty`,e.target.value)}
          >
            ${Object.values(ue).map(t=>d`<option value=${t} .selected=${t===e.difficulty}>
                  ${v(`difficulty.${t.toLowerCase()}`)}
                </option>`)}
          </select>
        </label>
        <label
          class="flex flex-col gap-1"
          title=${v(`scenario_editor.teams_hint`)}
        >
          ${v(`scenario_editor.teams`)}
          <select
            class=${t}
            @change=${e=>{let t=Number(e.target.value);this.setSetting(`playerTeams`,t===0?void 0:t)}}
          >
            <option value="0" .selected=${e.playerTeams===void 0}>
              ${v(`game_mode.ffa`)}
            </option>
            ${ee.slice(1).map((t,n)=>d`<option
                  value=${n+2}
                  .selected=${e.playerTeams===n+2}
                >
                  ${v(`mode_selector.teams_count`,{teamCount:n+2})}
                </option>`)}
          </select>
        </label>
        ${r(`instantBuild`,`game_settings.instant_build`)}
        ${r(`infiniteGold`,`game_settings.infinite_gold`)}
        ${r(`infiniteTroops`,`game_settings.infinite_troops`)}
        ${r(`donateGold`,`host_modal.donate_gold`)}
        ${r(`donateTroops`,`host_modal.donate_troops`)}
        <label class="flex items-center gap-2">
          <input
            type="checkbox"
            .checked=${V(e.waterNukes===!0)}
            @change=${e=>this.setSetting(`waterNukes`,n(e).checked||void 0)}
          />
          ${v(`game_settings.water_nukes`)}
        </label>
        <div class="flex items-center gap-2">
          <label class="flex flex-1 items-center gap-2">
            <input
              type="checkbox"
              .checked=${V(a)}
              @change=${e=>this.setSetting(`doomsdayClock`,n(e).checked?{enabled:!0,speed:`normal`}:void 0)}
            />
            ${v(`game_settings.doomsday_clock`)}
          </label>
          ${a?d`<select
                  class=${t}
                  @change=${e=>this.setSetting(`doomsdayClock`,{enabled:!0,speed:e.target.value})}
                >
                  ${te.map(t=>d`<option
                        value=${t}
                        .selected=${t===(e.doomsdayClock?.speed??`normal`)}
                      >
                        ${v(`doomsday_clock_speed.${t}`)}
                      </option>`)}
                </select>`:b}
        </div>
        ${this.numberSetting(`game_settings.max_timer`,e.maxTimerValue??void 0,{min:1,max:120,step:`1`,start:30},e=>this.setSetting(`maxTimerValue`,e))}
        ${this.numberSetting(`game_settings.gold_multiplier`,e.goldMultiplier??void 0,{min:.1,max:1e3,step:`any`,start:2},e=>this.setSetting(`goldMultiplier`,e))}
        ${this.numberSetting(`game_settings.custom_alliances`,e.customAllianceDuration??void 0,{min:0,max:15,step:`1`,start:wt},e=>this.setSetting(`customAllianceDuration`,e))}
        ${e.customAllianceDuration===0?d`<p class="text-zinc-400">
                ${v(`public_game_modifier.disable_alliances`)}
              </p>`:b}
        ${this.numberSetting(`game_settings.overtime`,o?e.overtime?.startMinutes:void 0,{min:1,max:120,step:`1`,start:30},e=>this.setSetting(`overtime`,e===void 0?void 0:{enabled:!0,startMinutes:e}),o)}
        <div class="flex flex-col gap-1 border-t border-zinc-700 pt-2">
          ${v(`game_settings.disable_units`)}
          ${Ct.map(([e,t])=>d`<label class="flex items-center gap-2">
                <input
                  type="checkbox"
                  .checked=${V(i.includes(e))}
                  @change=${t=>{let r=i.filter(t=>t!==e);n(t).checked&&r.push(e),this.setSetting(`disabledUnits`,r.length>0?r:void 0)}}
                />
                ${v(t)}
              </label>`)}
        </div>
      </div>
    `}numberSetting(e,t,n,r,i=t!==void 0){return d`
      <div class="flex items-center gap-2">
        <label class="flex flex-1 items-center gap-2">
          <input
            type="checkbox"
            .checked=${V(i)}
            @change=${e=>r(e.target.checked?n.start:void 0)}
          />
          ${v(e)}
        </label>
        <input
          type="number"
          min=${n.min}
          max=${n.max}
          step=${n.step}
          class="w-20 rounded bg-zinc-800 px-2 py-1 text-white disabled:opacity-50"
          aria-label=${v(e)}
          ?disabled=${!i}
          .value=${V(i?String(t??n.start):``)}
          @change=${e=>r(e.target.valueAsNumber)}
        />
      </div>
    `}renderTools(){let e=this.editor,t=`rounded px-2 py-1 disabled:opacity-50 aria-pressed:bg-blue-600 bg-zinc-700 hover:bg-zinc-600 aria-pressed:hover:bg-blue-500`,n=(e,n,r,i)=>d`<button
        class="${t} flex-1"
        aria-pressed=${e===n}
        @click=${i}
      >
        ${v(r)}
      </button>`,r=e=>d`<button
        class="flex-1 border-b-2 border-transparent px-2 py-1 font-semibold text-zinc-400 hover:text-zinc-100 aria-pressed:border-blue-500 aria-pressed:text-white"
        aria-pressed=${e===this.tool}
        @click=${()=>{this.tool=e,this.placingSpawn=!1}}
      >
        ${v(bt[e])}
      </button>`,i=(e,t)=>n(e,this.terrainKind,t,()=>this.terrainKind=e);return d`
      <!-- Inert while a test play starts, whose export reads the document:
           applyEdit ignores edits then, and an input mustn't show one. -->
      <div
        class="absolute top-14 right-2 flex max-h-[calc(100%-4.5rem)] w-64 flex-col gap-2 overflow-y-auto rounded-lg bg-zinc-900/90 p-3 text-sm ${this.starting?`opacity-50`:``}"
        ?inert=${this.starting}
      >
        <div class="flex border-b border-zinc-700">
          ${q[this.tab].map(r)}
        </div>
        <div class="flex gap-1">
          <button
            class="${t} flex-1"
            ?disabled=${!e.canUndo()}
            @click=${()=>this.undoOrRedo(!1)}
          >
            ${v(`scenario_editor.undo`)}
          </button>
          <button
            class="${t} flex-1"
            ?disabled=${!e.canRedo()}
            @click=${()=>this.undoOrRedo(!0)}
          >
            ${v(`scenario_editor.redo`)}
          </button>
        </div>
        ${this.tool===`terrain`?d`
                <div class="flex gap-1">
                  ${i(`water`,`scenario_editor.water`)}
                  ${i(`land`,`scenario_editor.land`)}
                  ${i(`impassable`,`scenario_editor.impassable`)}
                </div>
                ${this.terrainKind===`land`?d`<label class="flex flex-col gap-1">
                        ${v(`scenario_editor.elevation`,{value:this.elevation})}
                        <input
                          type="range"
                          min="0"
                          max=${30}
                          .value=${String(this.elevation)}
                          @input=${e=>this.elevation=Number(e.target.value)}
                        />
                      </label>`:b}
                ${this.renderBrushSize()} ${this.renderMapSize()}
              `:b}
        ${this.tool===`spawn`?this.renderMapNations():b}
        ${this.tool===`territory`?d`${this.renderBrushSize()} ${this.renderNations()}`:b}
        ${this.tool===`units`?this.renderUnitTool():b}
      </div>
    `}renderBrushSize(){return d`
      <label
        class="flex flex-col gap-1"
        title=${v(`scenario_editor.brush_size_keys`)}
      >
        ${v(`scenario_editor.brush_size`,{value:this.brushRadius})}
        <input
          type="range"
          min="0"
          max=${G}
          .value=${String(this.brushRadius)}
          @input=${e=>this.setBrushRadius(Number(e.target.value))}
        />
      </label>
    `}renderMapSize(){let e=this.doc;return d`
      <div
        class="flex flex-wrap items-center gap-2 border-t border-zinc-700 pt-2"
      >
        ${this.sizeInputs()}
        <button
          class="rounded bg-zinc-700 px-2 py-1 hover:bg-zinc-600 disabled:opacity-50"
          ?disabled=${!M(this.width,this.height)||this.width===e.width&&this.height===e.height}
          @click=${()=>void this.resize()}
        >
          ${v(`scenario_editor.resize`)}
        </button>
      </div>
    `}unitTypes(e){let t=e.config.disabledUnits??[];return[...a.types,S.Warship].filter(e=>!t.includes(e))}placedType(e){let t=this.unitTypes(e);return t.includes(this.unitType)?this.unitType:t[0]??this.unitType}renderUnitTool(){let e=this.doc,t=this.unitTypes(e),n=this.placedType(e),r=n===S.Warship,i=!r&&n!==S.DefensePost,a=this.selectedNation();return d`
      <label class="flex flex-col gap-1">
        ${v(`scenario_editor.unit_type`)}
        <select
          class="rounded bg-zinc-800 px-2 py-1 text-white"
          @change=${e=>{this.unitType=e.target.value,this.unitProblem=null}}
        >
          ${t.map(e=>d`<option value=${e} .selected=${e===n}>
                ${v(xt[e])}
              </option>`)}
        </select>
      </label>
      ${r?d`<label class="flex flex-col gap-1">
              ${v(`scenario_editor.warship_nation`)}
              <select
                class="rounded bg-zinc-800 px-2 py-1 text-white"
                @change=${e=>{this.nationId=e.target.value||null,this.unitProblem=null}}
              >
                <option value="" .selected=${a===null}>
                  ${v(`scenario_editor.no_nation`)}
                </option>
                ${e.nations.map(e=>d`<option value=${e.id} .selected=${e.id===a?.id}>
                      ${e.name}
                    </option>`)}
              </select>
            </label>`:d`<label
              class="flex flex-col gap-1 ${i?``:`opacity-50`}"
            >
              ${v(`scenario_editor.structure_level`)}
              <input
                type="number"
                min="1"
                max=${Z}
                step="1"
                class="rounded bg-zinc-800 px-2 py-1 text-white"
                ?disabled=${!i}
                .value=${V(String(i?this.structureLevel:1))}
                @change=${e=>{let t=e.target.valueAsNumber;Number.isInteger(t)&&(this.structureLevel=Math.max(1,Math.min(Z,t))),this.requestUpdate()}}
              />
            </label>`}
      <p class="text-zinc-400">
        ${v(r?`scenario_editor.warship_hint`:`scenario_editor.structure_hint`)}
      </p>
      ${this.unitProblem===null?b:d`<p class="text-red-400">
              ${v(St[this.unitProblem],{max:Ge})}
            </p>`}
    `}renderNations(){let e=this.doc,t=this.selectedNation(),n=`rounded px-2 py-1 disabled:opacity-50 aria-pressed:bg-blue-600 bg-zinc-700 hover:bg-zinc-600 aria-pressed:hover:bg-blue-500`,r=(e,r)=>d`<li>
        <button
          class="${n} w-full truncate text-left"
          aria-pressed=${(t?.id??null)===e}
          @click=${()=>{this.nationId=e,this.spawnProblem=!1}}
        >
          ${r}
        </button>
      </li>`;return d`
      <div
        class="flex items-center justify-between gap-2 border-t border-zinc-700 pt-2"
      >
        <h2 class="font-semibold">
          ${v(`scenario_editor.nations`,{count:e.nations.length,max:400})}
        </h2>
        <button
          class=${n}
          ?disabled=${e.nations.length>=400}
          @click=${()=>this.addNation()}
        >
          ${v(`scenario_editor.add_nation`)}
        </button>
      </div>
      <ul class="flex max-h-60 shrink-0 flex-col gap-1 overflow-y-auto">
        ${r(null,v(`scenario_editor.nobody`))}
        ${e.nations.map(e=>r(e.id,e.name))}
      </ul>
      ${t===null?b:this.renderNation(t)}
    `}renderMapNations(){let e=this.doc,t=this.selectedMapNation(),n=`rounded px-2 py-1 disabled:opacity-50 aria-pressed:bg-blue-600 bg-zinc-700 hover:bg-zinc-600 aria-pressed:hover:bg-blue-500`;return d`
      <p class="text-zinc-400">
        ${v(`scenario_editor.spawn_add_hint`)}
      </p>
      ${this.spawnProblem?d`<p class="text-red-400">
              ${v(`scenario_editor.spawn_land`)}
            </p>`:b}
      <div
        class="flex items-center justify-between gap-2 border-t border-zinc-700 pt-2"
      >
        <h2 class="font-semibold">
          ${v(`scenario_editor.nations`,{count:e.mapNations.length,max:400})}
        </h2>
        <button
          class=${n}
          ?disabled=${e.mapNations.length>=400}
          @click=${()=>this.addMapNation()}
        >
          ${v(`scenario_editor.add_nation`)}
        </button>
      </div>
      ${e.mapNations.length===0?d`<p class="text-zinc-400">
              ${v(`scenario_editor.map_nations_empty`)}
            </p>`:d`<ul
              class="flex max-h-60 shrink-0 flex-col gap-1 overflow-y-auto"
            >
              ${e.mapNations.map(e=>d`<li>
                    <button
                      class="${n} w-full truncate text-left"
                      aria-pressed=${t?.id===e.id}
                      @click=${()=>this.pickMapNation(e.id)}
                    >
                      ${e.name}
                    </button>
                  </li>`)}
            </ul>`}
      ${t===null?b:this.renderMapNation(t)}
    `}renderMapNation(e){let t=this.doc;return d`
      <div class="flex flex-col gap-2 border-t border-zinc-700 pt-2">
        ${this.renderNameAndFlag(e,t=>this.setMapNation(e,t))}
        ${e.spawn===null?d`<p class="text-amber-300">
                ${v(`scenario_editor.spawn_none`)}
              </p>`:d`<p>
                ${v(`scenario_editor.spawn_at`,{x:e.spawn%t.width,y:Math.floor(e.spawn/t.width)})}
              </p>`}
        <button
          class="rounded bg-zinc-700 px-2 py-1 hover:bg-zinc-600 aria-pressed:bg-blue-600 aria-pressed:hover:bg-blue-500"
          aria-pressed=${this.placingSpawn}
          @click=${()=>{this.placingSpawn=!this.placingSpawn,this.spawnProblem=!1}}
        >
          ${v(`scenario_editor.spawn_set`)}
        </button>
        ${this.placingSpawn?d`<p class="text-zinc-400">
                ${v(`scenario_editor.spawn_set_hint`)}
              </p>`:b}
        <button
          class="rounded bg-red-700 px-2 py-1 hover:bg-red-600"
          @click=${()=>this.applyEdit({type:`remove_map_nation`,id:e.id})}
        >
          ${v(`scenario_editor.remove_nation`)}
        </button>
      </div>
    `}renderNameAndFlag(e,t){let n=`rounded bg-zinc-800 px-2 py-1 text-white`,r=e.flag===null||Q.some(t=>t.code===e.flag)?Q:[{code:e.flag,name:e.flag},...Q];return d`
      <label class="flex flex-col gap-1">
        ${v(`scenario_editor.name`)}
        <input
          class=${n}
          maxlength="64"
          .value=${V(e.name)}
          @change=${e=>t({name:e.target.value.trim()})}
        />
      </label>
      <label class="flex flex-col gap-1">
        ${v(`scenario_editor.flag`)}
        <select
          class=${n}
          @change=${e=>t({flag:e.target.value||null})}
        >
          <option value="" .selected=${e.flag===null}>
            ${v(`scenario_editor.no_flag`)}
          </option>
          ${r.map(t=>d`<option value=${t.code} .selected=${t.code===e.flag}>
                ${t.name}
              </option>`)}
        </select>
      </label>
    `}renderNation(e){return d`
      <div class="flex flex-col gap-2 border-t border-zinc-700 pt-2">
        ${this.renderNameAndFlag(e,t=>this.setNation(e,t))}
        ${this.renderScenarioFields(e)} ${this.renderAllies(e)}
        <button
          class="rounded bg-red-700 px-2 py-1 hover:bg-red-600"
          @click=${()=>this.applyEdit({type:`remove_nation`,id:e.id})}
        >
          ${v(`scenario_editor.remove_nation`)}
        </button>
      </div>
    `}renderScenarioFields(e){let t=`rounded bg-zinc-800 px-2 py-1 text-white`,n=e=>e.target,r=P(this.doc.config);return d`
      ${r.length===0?b:d`<label class="flex flex-col gap-1">
              ${v(`scenario_editor.team`)}
              <select
                class=${t}
                @change=${t=>this.setNation(e,{team:t.target.value})}
              >
                ${r.map(t=>d`<option value=${t} .selected=${t===e.team}>
                      ${ie(t)}
                    </option>`)}
              </select>
            </label>`}
      <label class="flex flex-col gap-1">
        ${v(`scenario_editor.troops`)}
        <input
          type="number"
          min="0"
          step="1"
          class=${t}
          .value=${V(String(e.troops))}
          @change=${t=>this.setNation(e,{troops:n(t).valueAsNumber})}
        />
      </label>
      <label class="flex flex-col gap-1">
        ${v(`scenario_editor.gold`)}
        <input
          type="number"
          min="0"
          step="1"
          class=${t}
          .value=${V(String(e.gold))}
          @change=${t=>this.setNation(e,{gold:n(t).valueAsNumber})}
        />
      </label>
      <label
        class="flex items-center gap-2"
        title=${v(`scenario_editor.playable_hint`)}
      >
        <input
          type="checkbox"
          .checked=${V(e.playable)}
          @change=${t=>this.setNation(e,{playable:n(t).checked})}
        />
        ${v(`scenario_editor.playable`)}
      </label>
    `}renderAllies(e){let t=this.doc,n=t.nations.filter(t=>t.id!==e.id&&(e.team===null||t.team!==e.team));return n.length===0||!T(t.config)?b:d`
      <div
        class="flex flex-col gap-1"
        title=${v(`scenario_editor.allies_hint`)}
      >
        ${v(`scenario_editor.allies`)}
        <ul class="flex max-h-40 flex-col gap-1 overflow-y-auto">
          ${n.map(n=>{let r=k(t,e.id,n.id)!==-1;return d`<li>
              <label class="flex items-center gap-2">
                <input
                  type="checkbox"
                  .checked=${V(r)}
                  @change=${()=>this.applyEdit({type:r?`remove_alliance`:`add_alliance`,nations:[e.id,n.id]})}
                />
                <span class="truncate">${n.name}</span>
              </label>
            </li>`})}
        </ul>
      </div>
    `}};x([r({type:String})],$.prototype,`draftId`,void 0),x([i()],$.prototype,`status`,void 0),x([i()],$.prototype,`error`,void 0),x([i()],$.prototype,`width`,void 0),x([i()],$.prototype,`height`,void 0),x([i()],$.prototype,`doc`,void 0),x([i()],$.prototype,`tab`,void 0),x([i()],$.prototype,`tool`,void 0),x([i()],$.prototype,`terrainKind`,void 0),x([i()],$.prototype,`elevation`,void 0),x([i()],$.prototype,`brushRadius`,void 0),x([i()],$.prototype,`unitType`,void 0),x([i()],$.prototype,`structureLevel`,void 0),x([i()],$.prototype,`unitProblem`,void 0),x([i()],$.prototype,`spawnProblem`,void 0),x([i()],$.prototype,`mapNationId`,void 0),x([i()],$.prototype,`placingSpawn`,void 0),x([i()],$.prototype,`nationId`,void 0),x([i()],$.prototype,`playMenu`,void 0),x([i()],$.prototype,`settingsOpen`,void 0),x([i()],$.prototype,`settingsRemoved`,void 0),x([i()],$.prototype,`starting`,void 0),x([i()],$.prototype,`publishing`,void 0),x([i()],$.prototype,`publishedVersion`,void 0),x([i()],$.prototype,`alsoWorkshop`,void 0),x([i()],$.prototype,`publishScenario`,void 0),x([i()],$.prototype,`publishMap`,void 0),x([i()],$.prototype,`publishDialog`,void 0),x([i()],$.prototype,`publishedToWorkshop`,void 0),x([i()],$.prototype,`renaming`,void 0),x([m(`#scenario-editor-brush`)],$.prototype,`brushPreview`,void 0),x([m(`#scenario-editor-spawns`)],$.prototype,`spawnLayer`,void 0),$=x([u(`scenario-editor`)],$);export{$ as ScenarioEditor,q as TAB_TOOLS,Y as spawnMarkers,J as toolOnTab};