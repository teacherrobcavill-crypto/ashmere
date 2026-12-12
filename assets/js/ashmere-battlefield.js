var AshmereBattlefieldBundle=(function(J){"use strict";var tg=Object.defineProperty;var ng=(J,sn,xn)=>sn in J?tg(J,sn,{enumerable:!0,configurable:!0,writable:!0,value:xn}):J[sn]=xn;var V=(J,sn,xn)=>ng(J,typeof sn!="symbol"?sn+"":sn,xn);const sn=["humanoid","mechanical","undead","magic","aquatic","elemental","beast","critter","flying","dragonkin"],xn={humanoid:"Humanoid",mechanical:"Mechanical",undead:"Undead",magic:"Magic",aquatic:"Aquatic",elemental:"Elemental",beast:"Beast",critter:"Critter",flying:"Flying",dragonkin:"Dragonkin"};class Ut extends Error{constructor(t,n,r){super(t);V(this,"url");V(this,"status");this.name="DataLoadError",this.url=n,this.status=r}}const Ka=/^[a-z0-9][a-z0-9-]*$/i;function vn(i){return i!==null&&typeof i=="object"&&!Array.isArray(i)}function Oc(i,e){if(!vn(i))throw new Ut("core.json root must be a JSON object.",e);if(i.schemaVersion!==1)throw new Ut(`core.json unsupported schemaVersion: ${String(i.schemaVersion)} (expected 1).`,e);if(!vn(i.weathers)||!vn(i.statuses)||!vn(i.abilities))throw new Ut("core.json is missing required weathers, statuses, or abilities tables.",e);return i}function Bc(i,e,t){if(!vn(i))throw new Ut(`${e}.json root must be a JSON object.`,t);if(i.schemaVersion!==1)throw new Ut(`${e}.json unsupported schemaVersion: ${String(i.schemaVersion)} (expected 1).`,t);if(i.bookId!==e)throw new Ut(`${e}.json bookId "${String(i.bookId)}" does not match requested "${e}".`,t);if(!vn(i.arenas)||!vn(i.units)||!vn(i.encounters))throw new Ut(`${e}.json is missing required arenas, units, or encounters tables.`,t);return i}function kc(i){const e=i.indexOf(":");if(e<=0)return null;const t=i.slice(0,e).trim();return Ka.test(t)?t:null}function ja(i,e){return{core:i,book:e,getUnit(t){const n=e.units[t];if(!n)throw new Error(`Unit "${t}" not found in book "${e.bookId}".`);return n},getAbility(t){const n=i.abilities[t];if(!n)throw new Error(`Ability "${t}" not found in core.json.`);return n},getStatus(t){const n=i.statuses[t];if(!n)throw new Error(`Status "${t}" not found in core.json.`);return n},getWeather(t){const n=i.weathers[t];if(!n)throw new Error(`Weather "${t}" not found in core.json.`);return n},getArena(t){const n=e.arenas[t];if(!n)throw new Error(`Arena "${t}" not found in book "${e.bookId}".`);return n},getEncounter(t){const n=e.encounters[t];if(!n)throw new Error(`Encounter "${t}" not found in book "${e.bookId}".`);return n},getWeatherDisplayName(t){var n,r;return((n=e.weatherDisplayNames)==null?void 0:n[t])??((r=i.weathers[t])==null?void 0:r.name)??t},getFamilyDisplayName(t){var n;return((n=e.familyDisplayNames)==null?void 0:n[t])??xn[t]}}}function Jr(i={}){const e=(i.baseUrl??"assets/data").replace(/\/+$/,"");let t=null;const n=new Map,r=new Map;function s(){const d=i.fetchImpl??globalThis.fetch;if(typeof d!="function")throw new Error("No fetch implementation available for AshmereBattlefield data loader.");return d}async function a(d){const h=s();let p;try{p=await h(d)}catch(u){const g=u instanceof Error?u.message:String(u);throw new Ut(`Network error fetching "${d}": ${g}`,d)}if(!p.ok)throw new Ut(`Failed to fetch "${d}": HTTP ${p.status} ${p.statusText}`.trim(),d,p.status);try{return await p.json()}catch(u){const g=u instanceof Error?u.message:String(u);throw new Ut(`Invalid JSON in "${d}": ${g}`,d)}}async function o(){if(!t){const d=`${e}/core.json`;t=a(d).then(h=>Oc(h,d)).catch(h=>{throw t=null,h})}return t}async function l(d){const h=d.trim();if(!Ka.test(h))throw new Ut(`Invalid bookId "${d}".`,`${e}/${d}.json`);let p=n.get(h);if(!p){const u=`${e}/${h}.json`;p=a(u).then(g=>Bc(g,h,u)).catch(g=>{throw n.delete(h),r.delete(h),g}),n.set(h,p)}return p}function c(d){const h=d.trim();let p=r.get(h);return p||(p=Promise.all([o(),l(h)]).then(([u,g])=>ja(u,g)).catch(u=>{throw r.delete(h),u}),r.set(h,p)),p}return{loadCore:o,loadBook:l,loadContentPack:c,preload(d="ashmere"){return c(d)},clearCache(){t=null,n.clear(),r.clear()},getCachedBookIds(){return Array.from(n.keys())}}}const Ui=Jr();function zc(){return Ui.loadCore()}function Hc(i){return Ui.loadBook(i)}function Gc(i){return Ui.loadContentPack(i)}function Vc(i="ashmere"){return Ui.preload(i)}function Wc(){Ui.clearCache()}const ti=1,sr=1,Un=25;function tn(i){return Math.max(sr,Math.min(Un,Math.floor(i)))}function yn(i,e,t=1){const n=tn(e),r=t>0?t:1;return{maxHp:Math.round(100+i.hp*5*n*r),power:Math.round(i.power*n*r),speed:Math.round(i.speed*n*r)}}function ar(i){const e=tn(i);return e>=Un?0:100*e}function Xc(i){const e=tn(i);let t=0;for(let n=1;n<e;n++)t+=ar(n);return t}function Za(i,e){const t=tn(i.level),n=i.rank??1,r=yn(i.baseStats,t,n),s=Math.max(0,Math.floor(i.xp)),a=Math.max(0,Math.floor(e));let o=t,l=s+a;for(;o<Un;){const d=ar(o);if(l<d)break;l-=d,o+=1}o>=Un&&(l=0);const c=yn(i.baseStats,o,n);return{unitId:i.unitId,xpGained:a,oldLevel:t,newLevel:o,oldXp:s,newXp:l,leveledUp:o>t,levelsGained:o-t,oldStats:r,newStats:c}}function Ja(i,e){if(i.length===0)return[];const t=Math.floor(Math.max(0,e)/i.length);return i.map(n=>Za(n,t))}const Ni="ASHMERE1:",Qr=["ashmere:surveyor","ashmere:lantern-jack","ashmere:ash-wisp","ashmere:brine-hound","ashmere:sluice-crow"],$c={"ashmere:surveyor":140,"ashmere:lantern-jack":145,"ashmere:ash-wisp":135,"ashmere:brine-hound":145,"ashmere:sluice-crow":130},qc=999999;function or(i,e="ashmere"){const t=Qr.map(n=>{let r=$c[n]??140;if(i&&i.book.units[n]){const s=i.getUnit(n);r=yn(s.baseStats,1,1).maxHp}return{unitId:n,level:1,xp:0,hp:r,rank:1}});return{schemaVersion:ti,bookId:e,hardMode:!1,cameraMode:"gentle_pan",lastSquadIds:Qr.slice(0,3),compendium:t}}function Fi(i,e,t="ashmere"){if(!i||typeof i!="object")return or(e,t);const n=i;if(!Array.isArray(n.compendium)||n.compendium.length===0){const r=or(e,typeof n.bookId=="string"?n.bookId:t);return typeof n.hardMode=="boolean"&&(r.hardMode=n.hardMode),(n.cameraMode==="gentle_pan"||n.cameraMode==="static")&&(r.cameraMode=n.cameraMode),r}return n.schemaVersion=ti,n.bookId=typeof n.bookId=="string"&&n.bookId.length>0?n.bookId:t,n.hardMode=!!n.hardMode,n.cameraMode=n.cameraMode==="static"?"static":"gentle_pan",n.lastSquadIds=Array.isArray(n.lastSquadIds)?n.lastSquadIds.filter(r=>typeof r=="string"):n.compendium.slice(0,3).map(r=>r.unitId),n}function lr(i,e){const t=e.getUnit(i.unitId);return yn(t.baseStats,tn(i.level),i.rank??1).maxHp}function Qa(i,e){if(!(!i||!Array.isArray(i.compendium)))for(const t of i.compendium)e&&e.book.units[t.unitId]?t.hp=lr(t,e):t.hp=qc}function eo(i,e){if(!i.hardMode||i.compendium.filter(r=>e.book.units[r.unitId]?r.hp>0:!1).length>0)return!1;const n=[];for(const r of i.lastSquadIds)n.length<3&&i.compendium.some(s=>s.unitId===r)&&!n.includes(r)&&n.push(r);for(const r of i.compendium){if(n.length>=3)break;n.includes(r.unitId)||n.push(r.unitId)}for(const r of i.compendium)n.includes(r.unitId)&&(r.hp=1);return n.length>0&&(i.lastSquadIds=[...n]),n.length>0}function to(i,e){const t=[];for(const n of i.compendium){if(!e.book.units[n.unitId])continue;const r=e.getUnit(n.unitId),s=tn(n.level),a=n.rank??1,o=yn(r.baseStats,s,a),l=i.hardMode?Math.max(0,Math.min(o.maxHp,Math.floor(n.hp))):o.maxHp;n.hp>o.maxHp&&(n.hp=o.maxHp),t.push({unitId:r.id,name:r.name,family:r.family,level:s,xp:Math.max(0,Math.floor(n.xp)),maxHp:o.maxHp,hp:l,power:o.power,speed:o.speed,rank:a,sprite:r.sprite})}return t}function no(i,e,t){const n=new Map(i.compendium.map(s=>[s.unitId,s])),r=[];for(const s of e.slice(0,3)){const a=n.get(s);if(!a||!t.book.units[s])continue;const o=lr(a,t),l=i.hardMode?Math.max(0,Math.min(o,Math.floor(a.hp))):o;r.push({unitId:a.unitId,level:tn(a.level),xp:Math.max(0,Math.floor(a.xp)),hp:l,rank:a.rank??1})}return r}function es(i,e,t,n){const r=new Map(i.compendium.map(a=>[a.unitId,a])),s=new Map(t.map(a=>[a.unitId,a]));i.lastSquadIds=e.player.units.map(a=>a.unitId);for(const a of e.player.units){const o=r.get(a.unitId);if(!o)continue;if(e.winner==="player"){const c=s.get(a.unitId);c&&(o.level=c.newLevel,o.xp=c.newXp)}const l=lr(o,n);i.hardMode?o.hp=Math.max(0,Math.min(l,Math.floor(a.hp))):o.hp=l}}function Yc(i){if(typeof Buffer<"u")return Buffer.from(i,"utf8").toString("base64").replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/g,"");const e=new TextEncoder().encode(i);let t="";for(let n=0;n<e.length;n++)t+=String.fromCharCode(e[n]);return btoa(t).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/g,"")}function Kc(i){const e=i.replace(/-/g,"+").replace(/_/g,"/")+"=".repeat((4-i.length%4)%4);if(typeof Buffer<"u")return Buffer.from(e,"base64").toString("utf8");const t=atob(e),n=new Uint8Array(t.length);for(let r=0;r<t.length;r++)n[r]=t.charCodeAt(r);return new TextDecoder().decode(n)}function io(i){const e=ts(i),t=JSON.stringify(e);return`${Ni}${Yc(t)}`}function ro(i){if(typeof i!="string")throw new Error("Campaign code must be a string.");const e=i.trim();if(!e.startsWith(Ni))throw new Error(`Invalid campaign code: expected "${Ni}" prefix.`);const t=e.slice(Ni.length);if(!t)throw new Error("Invalid campaign code: empty payload.");let n;try{const r=Kc(t);n=JSON.parse(r)}catch{throw new Error("Invalid campaign code: could not decode JSON payload.")}return ts(n)}function ts(i){if(!i||typeof i!="object"||Array.isArray(i))throw new Error("Invalid campaign data: expected an object.");const e=i;if(e.schemaVersion!==ti)throw new Error(`Unsupported campaign schemaVersion: expected ${ti}, got ${String(e.schemaVersion)}.`);if(typeof e.bookId!="string"||e.bookId.trim().length===0)throw new Error("Invalid campaign data: bookId must be a non-empty string.");if(typeof e.hardMode!="boolean")throw new Error("Invalid campaign data: hardMode must be a boolean.");const t=e.cameraMode==="static"||e.cameraMode==="gentle_pan"?e.cameraMode:(()=>{throw new Error('Invalid campaign data: cameraMode must be "gentle_pan" or "static".')})();if(!Array.isArray(e.lastSquadIds)||!e.lastSquadIds.every(s=>typeof s=="string"))throw new Error("Invalid campaign data: lastSquadIds must be an array of strings.");if(!Array.isArray(e.compendium)||e.compendium.length===0)throw new Error("Invalid campaign data: compendium must be a non-empty array.");const n=new Set,r=e.compendium.map((s,a)=>{if(!s||typeof s!="object"||Array.isArray(s))throw new Error(`Invalid campaign data: compendium[${a}] must be an object.`);const o=s;if(typeof o.unitId!="string"||o.unitId.trim().length===0)throw new Error(`Invalid campaign data: compendium[${a}].unitId must be a non-empty string.`);if(n.has(o.unitId))throw new Error(`Invalid campaign data: duplicate unitId "${o.unitId}".`);if(n.add(o.unitId),typeof o.level!="number"||!Number.isInteger(o.level)||o.level<sr||o.level>Un)throw new Error(`Invalid campaign data: compendium[${a}].level must be an integer between ${sr} and ${Un}.`);if(typeof o.xp!="number"||!Number.isFinite(o.xp)||o.xp<0)throw new Error(`Invalid campaign data: compendium[${a}].xp must be a non-negative number.`);if(typeof o.hp!="number"||!Number.isFinite(o.hp)||o.hp<0)throw new Error(`Invalid campaign data: compendium[${a}].hp must be a non-negative number.`);if(o.rank!==void 0&&(typeof o.rank!="number"||!Number.isFinite(o.rank)||o.rank<=0))throw new Error(`Invalid campaign data: compendium[${a}].rank must be a positive number.`);return{unitId:o.unitId,level:o.level,xp:Math.floor(o.xp),hp:Math.floor(o.hp),rank:o.rank??1}});return{schemaVersion:ti,bookId:e.bookId.trim(),hardMode:e.hardMode,cameraMode:t,lastSquadIds:[...e.lastSquadIds],compendium:r}}function so(i){let e=i>>>0;function t(){e=e+1831565813>>>0;let o=Math.imul(e^e>>>15,1|e);return o=o+Math.imul(o^o>>>7,61|o)^o,((o^o>>>14)>>>0)/4294967296}function n(o,l){if(l<=o)return o;const c=l-o+1;return o+Math.floor(t()*c)}function r(o){return o<=0?!1:o>=100?!0:t()*100<o}function s(o){if(o.length===0)throw new Error("Cannot pick from an empty array.");return o[Math.floor(t()*o.length)]}function a(){return e}return{next:t,int:n,chance:r,pick:s,getState:a}}const ao=1.5,oo=2/3,lo=1,co={humanoid:{strongAgainst:"dragonkin",weakAgainst:"beast"},dragonkin:{strongAgainst:"magic",weakAgainst:"undead"},flying:{strongAgainst:"aquatic",weakAgainst:"dragonkin"},undead:{strongAgainst:"humanoid",weakAgainst:"aquatic"},critter:{strongAgainst:"undead",weakAgainst:"humanoid"},magic:{strongAgainst:"flying",weakAgainst:"mechanical"},elemental:{strongAgainst:"mechanical",weakAgainst:"critter"},beast:{strongAgainst:"critter",weakAgainst:"flying"},aquatic:{strongAgainst:"elemental",weakAgainst:"magic"},mechanical:{strongAgainst:"beast",weakAgainst:"elemental"}};function Nt(i,e){const t=co[i];return t.strongAgainst===e?"strong":t.weakAgainst===e?"weak":"neutral"}function ni(i,e){const t=Nt(i,e);return t==="strong"?ao:t==="weak"?oo:lo}function Nn(i){return i==="player"?"enemy":"player"}function an(i,e){return e==="player"?i.player:i.enemy}function tt(i,e){const t=an(i,e);return t.units[t.activeIndex]}function Ze(i){return i.hp>0}function It(i,e){return i.statuses.some(t=>t.id===e)}function ns(i,e){return i.statuses.some(t=>{const n=e.core.statuses[t.id];return!!(n!=null&&n.preventsAbilities)})}function is(i,e,t,n){if(It(e,t))return!0;if(!i.weather||e.family==="elemental")return!1;const r=n.core.weathers[i.weather.id];return(r==null?void 0:r.countsAsStatus)===t}function rs(i){return i.family==="flying"&&i.hp>i.maxHp*.5?Math.round(i.speed*1.5):i.speed}function ss(i){return Math.round(5+2.5*i)}function as(i,e,t,n){var s;for(const a of t.effects)if(a.kind==="conditionalBonus"&&a.requires.weather&&((s=i.weather)==null?void 0:s.id)===a.requires.weather)return 100;let r=t.accuracy;if(i.weather&&e.family!=="elemental"){const a=n.core.weathers[i.weather.id];a!=null&&a.accuracyMod&&(r+=Math.round(a.accuracyMod*100))}return Math.max(0,Math.min(100,r))}function Oi(i,e){const t=an(i,e),n=[];for(let r=0;r<t.units.length;r++)r!==t.activeIndex&&Ze(t.units[r])&&n.push(r);return n}function Vt(i,e,t){const n=tt(i,e),r=Oi(i,e),s=Ze(n)&&ns(n,t),a=[!1,!1,!1];if(Ze(n)&&!s)for(let h=0;h<3;h++)a[h]=n.cooldowns[h]<=0;const o=Ze(n)&&!s&&n.healCooldown<=0,l=a[0]||a[1]||a[2]||o,c=s&&r.length===0,d=s&&r.length>0||!s&&!l;return{canUseAbility:a,canHeal:o,legalSwapIndices:r,canPass:d,isStunned:s,autoSkip:c}}function os(i,e,t,n,r){var p,u,g;const s=Nt(n.family,t.family),a=ni(n.family,t.family),o=as(i,e,n,r);let l=0,c=1,d=!1;for(const _ of n.effects)if(_.kind==="damage")l+=_.base;else if(_.kind==="multiHit")l+=_.base,c=(_.minHits+_.maxHits)/2;else if(_.kind==="ramp"){const m=e.lastRampAbilityId===n.id?Math.min(_.maxStacks-1,e.rampStacks):0;l+=_.base+m*_.stepBase}else if(_.kind==="conditionalBonus"){const m=!_.requires.weather||((p=i.weather)==null?void 0:p.id)===_.requires.weather,f=!_.requires.targetStatus||is(i,t,_.requires.targetStatus,r);d=m&&f,l+=d?_.base+_.bonusBase:_.base}if(l<=0)return{estimatedDamage:0,effectiveness:s,accuracy:o,conditionMet:d};let h=l*(1+e.power/20)*a;if(e.family==="beast"&&e.hp<e.maxHp*.5&&(h*=1.25),e.family==="dragonkin"&&e.dragonkinBuffActive&&(h*=1.5),i.weather){const _=r.core.weathers[i.weather.id],m=(u=_==null?void 0:_.familyDamageBonus)==null?void 0:u[n.family];m&&(h*=1+m)}if(It(t,"howl_amp")&&(h*=2),t.isBoss&&t.bossDamageReduction>0&&(h*=1-t.bossDamageReduction),((g=i.weather)==null?void 0:g.id)==="sandstorm"&&(h=Math.max(0,h-ss(t.level))),t.family==="magic"){const _=Math.floor(t.maxHp*.35);h=Math.min(h,_)}return{estimatedDamage:Math.round(h*c),effectiveness:s,accuracy:o,conditionMet:d}}function uo(i,e){for(let t=0;t<3;t++)if(i.abilities[t]===e)return t;return null}function ho(i,e,t){const n=tt(i,e),r=n.aiProfile??i.aiProfile;if(r==="scripted"){const s=jc(i,e,n,t);return s||ls(i,e,t)}return r==="tactical"?ls(i,e,t):fo(i,e,t)}function fo(i,e,t){const n=Vt(i,e,t),r=[];for(let s=0;s<3;s++)n.canUseAbility[s]&&r.push(s);return r.length>0?{type:"ABILITY",abilityIndex:i.rng.pick(r)}:{type:"PASS"}}function ls(i,e,t){var d,h;const n=tt(i,e),r=tt(i,Nn(e)),s=Vt(i,e,t),a=[];for(let p=0;p<3;p++){if(!s.canUseAbility[p])continue;const u=p,g=t.getAbility(n.abilities[u]),_=os(i,n,r,g,t);let m=_.estimatedDamage*(_.accuracy/100);const f=_.estimatedDamage>=r.hp&&_.accuracy>=80;f&&(m+=120+(g.cooldown===0?15:0));for(const E of g.effects)if(E.kind==="setWeather")if(((d=i.weather)==null?void 0:d.id)===E.weatherId)m-=30;else{const M=n.abilities.some(S=>{const R=t.getAbility(S);return R.effects.some(w=>w.kind==="conditionalBonus"&&(w.requires.weather===E.weatherId||E.weatherId==="scorched_earth"&&w.requires.targetStatus==="burning")||E.weatherId==="cleansing_rain"&&R.family==="aquatic")});m+=M?45:22}else if(E.kind==="heal"||E.kind==="hot"){const M=n.hp/n.maxHp;E.kind==="hot"&&It(n,E.statusId)?m-=20:M<.45?m+=85:M<.7?m+=25:m-=15}else if(E.kind==="dot")!f&&!It(r,E.statusId)&&(m+=28);else if(E.kind==="delayedHit")m+=32;else if(E.kind==="deflect")i.delayedStrikes.some(S=>S.targetSide===e&&S.roundsRemaining===1)?m+=70:n.hp/n.maxHp<.35?m+=30:m+=8;else if(E.kind==="applyStatus")if(!f&&E.statusId==="stunned"){const M=r.isBoss||r.family==="critter"||((h=i.weather)==null?void 0:h.id)==="arcane_winds"||It(r,"stun_immune");m+=M?-10:40}else!f&&E.statusId==="howl_amp"&&(m+=It(r,"howl_amp")?-25:42);a.push({action:{type:"ABILITY",abilityIndex:u},score:m})}if(s.legalSwapIndices.length>0&&(e!=="enemy"||i.round-i.lastEnemySwapRound>=2)){const p=an(i,e),u=Nt(r.family,n.family);for(const g of s.legalSwapIndices){const _=p.units[g];let m=0;s.isStunned&&(m+=50),u==="strong"&&(m+=25);const f=_.abilities.some(M=>{const S=t.getAbility(M);return Nt(S.family,r.family)==="strong"}),E=Nt(r.family,_.family)==="strong";f&&!E&&(m+=35),m+=_.hp/_.maxHp*10,m>55&&a.push({action:{type:"SWAP",targetIndex:g},score:m})}}if(a.length===0)return{type:"PASS"};let l=-1/0;for(const p of a)p.score>l&&(l=p.score);const c=a.filter(p=>Math.abs(p.score-l)<.001);return i.rng.pick(c).action}function jc(i,e,t,n){const r=t.script;if(!r||r.length===0)return null;const s=Vt(i,e,n),a=an(i,e);for(let o=0;o<r.length;o++){const l=r[o];if(!Zc(i,t,l,o))continue;const c=Jc(l,t,s,a.units);if(c)return l.when.once&&t.firedScriptRules.push(o),c}return null}function Zc(i,e,t,n){var s,a;const{when:r}=t;if(r.once&&e.firedScriptRules.includes(n)||r.turn!==void 0&&i.round!==r.turn)return!1;if(r.turnMod!==void 0){const o=r.remainder??0;if(i.round%r.turnMod!==o)return!1}return!(r.hpBelowPct!==void 0&&e.hp/e.maxHp*100>=r.hpBelowPct||r.weather!==void 0&&((s=i.weather)==null?void 0:s.id)!==r.weather||r.weatherNot!==void 0&&((a=i.weather)==null?void 0:a.id)===r.weatherNot)}function Jc(i,e,t,n){if(i.action.type==="PASS")return{type:"PASS"};if(i.action.type==="SWAP"){const r=i.action.targetIndex;return r!==void 0?t.legalSwapIndices.includes(r)&&Ze(n[r])?{type:"SWAP",targetIndex:r}:null:t.legalSwapIndices.length>0?{type:"SWAP",targetIndex:t.legalSwapIndices[0]}:null}if(i.action.type==="ABILITY"){const r=uo(e,i.action.abilityId);return r===null||!t.canUseAbility[r]?null:{type:"ABILITY",abilityIndex:r}}return null}function po(i,e,t){const n=Oi(i,e);if(n.length===0)throw new Error(`No living reserves available for ${e} forced swap.`);if(n.length===1)return n[0];const r=an(i,e),s=tt(i,Nn(e));let a=n[0],o=-1/0;for(const l of n){const c=r.units[l];let d=c.hp/c.maxHp*10;c.abilities.some(h=>{const p=t.getAbility(h);return Nt(p.family,s.family)==="strong"})&&(d+=30),Nt(s.family,c.family)==="strong"&&(d-=20),d>o&&(o=d,a=l)}return a}let mo=0;function go(i,e){const t=i.getEncounter(e.encounterId);if(e.playerSquad.length===0)throw new Error("Cannot start a battle with an empty player squad.");const n=(e.seed??2654435769)>>>0,r=so(n),s=e.playerSquad.slice(0,3).map((g,_)=>{const m=i.getUnit(g.unitId),f=tn(g.level),E=g.rank??1,M=yn(m.baseStats,f,E),S=g.hp!==void 0?Math.max(0,Math.min(M.maxHp,Math.floor(g.hp))):M.maxHp;return{slotId:`player:${_}`,side:"player",teamIndex:_,unitId:m.id,name:m.name,family:m.family,level:f,xp:Math.max(0,Math.floor(g.xp??0)),rank:E,baseStats:{...m.baseStats},maxHp:M.maxHp,hp:S,power:M.power,speed:M.speed,abilities:[...m.abilities],cooldowns:[0,0,0],healCooldown:0,statuses:[],isBoss:!1,bossDamageReduction:0,firedScriptRules:[],usedMechanicalRevive:!1,usedUndeadPassive:!1,dealtDamageThisRound:!1,actedThisRound:!1,dragonkinBuffPending:!1,dragonkinBuffActive:!1,lastRampAbilityId:null,rampStacks:0,sprite:m.sprite,scale:m.scale}});if(s.findIndex(g=>g.hp>0)===-1)for(const g of s)g.hp=1;const o=Math.max(0,s.findIndex(g=>g.hp>0)),l=!!t.isBoss,c=l?t.bossDamageReduction??.5:0,d=Math.max(1,Math.round(s.reduce((g,_)=>g+_.level,0)/s.length)),p=s.length<3?l?.85:.75:1,u=t.enemies.map((g,_)=>{const m=i.getUnit(g.unitId),f=tn(g.level),E=l?Math.max(1,d<f?Math.max(d,f-1):f):Math.min(f,d),M=g.rank,S=yn(m.baseStats,E,M),R=Math.max(1,Math.round(S.maxHp*p)),w=Math.max(1,Math.round(S.power*p));return{slotId:`enemy:${_}`,side:"enemy",teamIndex:_,unitId:m.id,name:m.name,family:m.family,level:E,xp:0,rank:M,baseStats:{...m.baseStats},maxHp:R,hp:R,power:w,speed:S.speed,abilities:[...m.abilities],cooldowns:[0,0,0],healCooldown:0,statuses:[],isBoss:l,bossDamageReduction:c,aiProfile:g.aiProfile,script:g.script,firedScriptRules:[],usedMechanicalRevive:!1,usedUndeadPassive:!1,dealtDamageThisRound:!1,actedThisRound:!1,dragonkinBuffPending:!1,dragonkinBuffActive:!1,lastRampAbilityId:null,rampStacks:0,sprite:m.sprite,scale:m.scale}});return{encounterId:t.id,encounterTitle:t.title,arenaId:t.arenaId,aiProfile:t.aiProfile,xpReward:t.xpReward,isBoss:l,bossDamageReduction:c,seed:n,rng:r,round:1,phase:"AWAITING_ACTION",winner:null,weather:null,delayedStrikes:[],player:{side:"player",units:s,activeIndex:o},enemy:{side:"enemy",units:u,activeIndex:0},lastEnemySwapRound:-99}}function _o(i,e,t,n){if(i.phase!=="AWAITING_ACTION")throw new Error(`Cannot resolve round in phase "${i.phase}".`);const r=[];for(const M of i.player.units)M.dealtDamageThisRound=!1,M.actedThisRound=!1;for(const M of i.enemy.units)M.dealtDamageThisRound=!1,M.actedThisRound=!1;const s=Vt(i,"player",e);let a,o=!1;if(s.autoSkip)a={type:"PASS"},o=!0;else{if(!t)throw new Error("Player action is required when not auto-skipping.");vo(i,"player",t,e),a=t}const l=Vt(i,"enemy",e);let c,d=!1;l.autoSkip?(c={type:"PASS"},d=!0):n?(vo(i,"enemy",n,e),c=n):c=ho(i,"enemy",e);const{firstSide:h,speedTie:p}=Qc(i,a,c,e),u=Nn(h);r.push({type:"ROUND_START",round:i.round,firstSide:h,speedTie:p});const g={player:a,enemy:c},_={player:o,enemy:d},m={player:!1,enemy:!1};for(const M of[h,u]){const S=g[M];S.type==="SWAP"&&(cr(i,M,S.targetIndex,!1,r,e),m[M]=!0,M==="enemy"&&(i.lastEnemySwapRound=i.round))}for(const M of[h,u]){if(m[M])continue;const S=tt(i,M);if(!Ze(S))continue;S.actedThisRound=!0;const R=g[M];if(ns(S,e)){R.type==="PASS"&&!_[M]?r.push({type:"TURN_PASSED",side:M,unitId:S.unitId,unitName:S.name}):r.push({type:"TURN_SKIPPED",side:M,unitId:S.unitId,unitName:S.name,reason:"stunned"});continue}if(R.type==="PASS"){r.push({type:"TURN_PASSED",side:M,unitId:S.unitId,unitName:S.name});continue}if(R.type==="HEAL"){ed(i,M,e,r);continue}if(R.type==="ABILITY"&&(td(i,M,R.abilityIndex,e,r,R.allyTargetIndex),ki(i,r)))return{events:r,phase:i.phase,winner:i.winner}}if(rd(i,e,r),ki(i,r))return{events:r,phase:i.phase,winner:i.winner};if(sd(i,h,u,e,r),ki(i,r))return{events:r,phase:i.phase,winner:i.winner};if(ad(i,h,u,e,r),ki(i,r))return{events:r,phase:i.phase,winner:i.winner};if(od(i,h,u,e,r),ld(i,e,r),ki(i,r))return{events:r,phase:i.phase,winner:i.winner};const f=tt(i,"enemy");if(!Ze(f)){const M=po(i,"enemy",e);cr(i,"enemy",M,!0,r)}const E=tt(i,"player");if(!Ze(E)){const M=Oi(i,"player");if(M.length===1)cr(i,"player",M[0],!0,r);else if(M.length>1)return i.phase="AWAITING_FORCED_SWAP",r.push({type:"FORCED_SWAP_REQUIRED",side:"player",legalSwapIndices:M}),{events:r,phase:i.phase,winner:i.winner}}return i.round+=1,{events:r,phase:i.phase,winner:i.winner}}function xo(i,e){if(i.phase!=="AWAITING_FORCED_SWAP")throw new Error(`Cannot submit forced swap in phase "${i.phase}".`);if(!Oi(i,"player").includes(e))throw new Error(`Invalid forced swap target index ${e}.`);const n=[];return cr(i,"player",e,!0,n),i.phase="AWAITING_ACTION",i.round+=1,{events:n,phase:i.phase,winner:i.winner}}function vo(i,e,t,n){const r=Vt(i,e,n);if(t.type==="ABILITY"){if(!r.canUseAbility[t.abilityIndex])throw new Error(`Illegal ABILITY action: slot ${t.abilityIndex} is not usable for ${e}.`);return}if(t.type==="SWAP"){if(!r.legalSwapIndices.includes(t.targetIndex))throw new Error(`Illegal SWAP action: target index ${t.targetIndex} is not a living reserve for ${e}.`);return}if(t.type==="HEAL"){if(!r.canHeal)throw new Error(`Illegal HEAL action: Field Draught is on cooldown or unit is stunned for ${e}.`);return}if(t.type==="PASS"&&!r.canPass&&!r.autoSkip)throw new Error(`Illegal PASS action for ${e} when abilities are available.`)}function yo(i,e,t,n){if(t.type==="SWAP")return 100;if(t.type==="HEAL")return 0;if(t.type==="PASS")return-1;const r=tt(i,e);return n.getAbility(r.abilities[t.abilityIndex]).priority}function Qc(i,e,t,n){const r=yo(i,"player",e,n),s=yo(i,"enemy",t,n);if(r>s)return{firstSide:"player",speedTie:!1};if(s>r)return{firstSide:"enemy",speedTie:!1};const a=rs(tt(i,"player")),o=rs(tt(i,"enemy"));return a>o?{firstSide:"player",speedTie:!1}:o>a?{firstSide:"enemy",speedTie:!1}:{firstSide:i.rng.chance(50)?"player":"enemy",speedTie:!0}}function cr(i,e,t,n,r,s){const a=an(i,e),o=a.activeIndex,l=a.units[o];l.lastRampAbilityId=null,l.rampStacks=0,a.activeIndex=t;const c=a.units[t];n||(c.actedThisRound=!0),r.push({type:"UNIT_SWAPPED",side:e,fromIndex:o,toIndex:t,unitId:c.unitId,unitName:c.name,forced:n}),!n&&s&&Sn(c,s,r,{id:"braced",duration:1})}function ed(i,e,t,n){var c;const r=tt(i,e),s=t.core.abilities.field_draught,a=(s==null?void 0:s.cooldown)??3,o=((c=s==null?void 0:s.effects.find(d=>d.kind==="heal"))==null?void 0:c.healPct)??.35;r.healCooldown=a+1,r.lastRampAbilityId=null,r.rampStacks=0,n.push({type:"ABILITY_USED",side:e,unitId:r.unitId,unitName:r.name,abilityId:(s==null?void 0:s.id)??"field_draught",abilityName:(s==null?void 0:s.name)??"Field Draught",family:(s==null?void 0:s.family)??r.family});const l=Math.max(1,Math.round(r.maxHp*o));Bi(i,r,l,"ability",t,n,{abilityId:(s==null?void 0:s.id)??"field_draught"})}function td(i,e,t,n,r,s){var p;const a=tt(i,e),o=Nn(e),l=tt(i,o),c=n.getAbility(a.abilities[t]);c.cooldown>0&&(a.cooldowns[t]=c.cooldown+1);const d=c.effects.some(u=>u.kind==="ramp");if((!d||a.lastRampAbilityId!==c.id)&&(a.lastRampAbilityId=d?c.id:null,a.rampStacks=0),r.push({type:"ABILITY_USED",side:e,unitId:a.unitId,unitName:a.name,abilityId:c.id,abilityName:c.name,family:c.family}),c.effects.some(u=>u.kind==="damage"||u.kind==="multiHit"||u.kind==="ramp"||u.kind==="conditionalBonus"||u.kind==="dot"||u.kind==="delayedHit"||u.kind==="applyStatus"&&u.target==="enemy")&&Ze(l)){if(It(l,"deflecting")){r.push({type:"ATTACK_MISSED",attackerSide:e,attackerId:a.unitId,targetSide:o,targetId:l.unitId,abilityId:c.id,reason:"deflected"});return}const u=as(i,a,c,n);if(!i.rng.chance(u)){r.push({type:"ATTACK_MISSED",attackerSide:e,attackerId:a.unitId,targetSide:o,targetId:l.unitId,abilityId:c.id,reason:"accuracy"});return}}for(const u of c.effects)if(u.kind==="damage"){if(!Ze(l))continue;dr(i,a,l,c,u.base,n,r)}else if(u.kind==="multiHit"){if(!Ze(l))continue;const g=i.rng.int(u.minHits,u.maxHits);for(let _=1;_<=g&&Ze(l);_++)dr(i,a,l,c,u.base,n,r,{hitIndex:_,totalHits:g})}else if(u.kind==="ramp"){if(!Ze(l))continue;const g=Math.min(u.maxStacks-1,a.rampStacks),_=u.base+g*u.stepBase;a.rampStacks=Math.min(u.maxStacks,a.rampStacks+1),dr(i,a,l,c,_,n,r)}else if(u.kind==="conditionalBonus"){if(!Ze(l))continue;const g=!u.requires.weather||((p=i.weather)==null?void 0:p.id)===u.requires.weather,_=!u.requires.targetStatus||is(i,l,u.requires.targetStatus,n),m=g&&_?u.base+u.bonusBase:u.base;dr(i,a,l,c,m,n,r)}else if(u.kind==="heal"){const g=u.healPct!==void 0?Math.max(1,Math.round(a.maxHp*u.healPct)):u.base*(1+a.power/20);Bi(i,a,g,"ability",n,r,{abilityId:c.id})}else if(u.kind==="dot"){if(!Ze(l))continue;let g=u.duration;if(i.weather){const _=n.core.weathers[i.weather.id];_!=null&&_.shortenHostileDotsBy&&(g=Math.max(1,g-_.shortenHostileDotsBy))}Sn(l,n,r,{id:u.statusId,duration:g,base:u.base,family:c.family,sourcePower:a.power,sourceUnitId:a.unitId})}else if(u.kind==="hot"){const g=an(i,e),_=c.targetAlly&&s!==void 0?g.units[s]:void 0,m=_&&Ze(_)?_:a;Sn(m,n,r,{id:u.statusId,duration:u.duration,base:u.base,healPct:u.healPct,sourcePower:a.power,sourceUnitId:a.unitId})}else if(u.kind==="deflect")Sn(a,n,r,{id:"deflecting",duration:1});else if(u.kind==="setWeather"){const g=n.getWeatherDisplayName(u.weatherId);i.weather={id:u.weatherId,name:g,roundsRemaining:u.duration},r.push({type:"WEATHER_CHANGED",weatherId:u.weatherId,weatherName:g,duration:u.duration,sourceSide:e})}else if(u.kind==="delayedHit")mo+=1,i.delayedStrikes.push({id:`delayed:${i.round}:${mo}`,abilityId:c.id,abilityName:c.name,family:c.family,base:u.base,sourcePower:a.power,sourceSide:e,sourceUnitId:a.unitId,targetSide:o,roundsRemaining:u.delayRounds}),r.push({type:"DELAYED_STRIKE_QUEUED",sourceSide:e,targetSide:o,abilityId:c.id,abilityName:c.name,roundsRemaining:u.delayRounds});else if(u.kind==="applyStatus"){const g=u.target==="self"?a:l;if(!Ze(g))continue;id(i,g,u.statusId,u.duration,n,r)}}function dr(i,e,t,n,r,s,a,o){var u;const l=Nt(n.family,t.family),c=ni(n.family,t.family);let d=r*(1+e.power/20)*c;if(e.family==="beast"&&e.hp<e.maxHp*.5&&(d*=1.25,a.push({type:"PASSIVE_TRIGGERED",side:e.side,unitId:e.unitId,unitName:e.name,passive:"beast_enrage",detail:"+25% damage below 50% HP"})),e.family==="dragonkin"&&e.dragonkinBuffActive&&(d*=1.5,a.push({type:"PASSIVE_TRIGGERED",side:e.side,unitId:e.unitId,unitName:e.name,passive:"dragonkin_execution",detail:"+50% execution damage"})),i.weather){const g=s.core.weathers[i.weather.id],_=(u=g==null?void 0:g.familyDamageBonus)==null?void 0:u[n.family];_&&(d*=1+_)}const h=t.hp/t.maxHp;ur(i,{sourceSide:e.side,sourceId:e.unitId,target:t,rawAmount:d,effectiveness:l,sourceKind:"ability",abilityId:n.id,hitIndex:o==null?void 0:o.hitIndex,totalHits:o==null?void 0:o.totalHits,pack:s,events:a})>0&&(e.dealtDamageThisRound=!0,e.family==="dragonkin"&&h>=.5&&t.hp/t.maxHp<.5&&(e.dragonkinBuffPending=!0))}function ur(i,e){var h;const{target:t,pack:n,events:r}=e;let s=e.rawAmount,a=!1,o=!1,l=!1,c=!1;if(e.sourceKind==="dot"&&t.family==="aquatic"&&(s*=.5,r.push({type:"PASSIVE_TRIGGERED",side:t.side,unitId:t.unitId,unitName:t.name,passive:"aquatic_purity",detail:"-50% DoT damage"})),It(t,"howl_amp")&&(s*=2,a=!0),It(t,"braced")&&(s*=.5),t.isBoss&&t.bossDamageReduction>0&&(s*=1-t.bossDamageReduction,o=!0),((h=i.weather)==null?void 0:h.id)==="sandstorm"){const p=ss(t.level);s=Math.max(0,s-p),l=!0}let d=Math.round(s);if(t.family==="magic"&&d>0){const p=Math.floor(t.maxHp*.35);d>p&&(d=p,c=!0,r.push({type:"PASSIVE_TRIGGERED",side:t.side,unitId:t.unitId,unitName:t.name,passive:"magic_spellshield",detail:`Damage capped at ${p} (35% Max HP)`}))}return It(t,"undead_immortal")?t.hp=Math.max(1,t.hp-d):t.hp=Math.max(0,t.hp-d),r.push({type:"DAMAGE",sourceSide:e.sourceSide,sourceId:e.sourceId,targetSide:t.side,targetId:t.unitId,targetName:t.name,amount:d,effectiveness:e.effectiveness,sourceKind:e.sourceKind,abilityId:e.abilityId,statusId:e.statusId,hitIndex:e.hitIndex,totalHits:e.totalHits,cappedByMagic:c||void 0,reducedByBoss:o||void 0,reducedBySandstorm:l||void 0,amplifiedByHowl:a||void 0,targetHpAfter:t.hp,targetMaxHp:t.maxHp}),t.hp<=0&&nd(i,t,n,r),d}function nd(i,e,t,n){if(e.family==="mechanical"&&!e.usedMechanicalRevive){e.usedMechanicalRevive=!0;const r=Math.max(1,Math.round(e.maxHp*.2));e.hp=r,n.push({type:"PASSIVE_TRIGGERED",side:e.side,unitId:e.unitId,unitName:e.name,passive:"mechanical_failsafe",detail:`Revived with ${r} HP (20% Max HP)`}),n.push({type:"HEAL",side:e.side,unitId:e.unitId,unitName:e.name,amount:r,sourceKind:"passive",hpAfter:e.hp,maxHp:e.maxHp});return}if(e.family==="undead"&&!e.usedUndeadPassive){e.usedUndeadPassive=!0,e.hp=1;const r=i.round+1;Sn(e,t,n,{id:"undead_immortal",duration:2,expiresAfterRound:r}),n.push({type:"PASSIVE_TRIGGERED",side:e.side,unitId:e.unitId,unitName:e.name,passive:"undead_damned",detail:"Returns to unlife for 1 bonus round"});return}e.statuses=[],n.push({type:"UNIT_KO",side:e.side,unitId:e.unitId,unitName:e.name,reason:"damage"})}function Bi(i,e,t,n,r,s,a){if(!Ze(e))return;let o=t;if(i.weather&&e.family!=="elemental"){const d=r.core.weathers[i.weather.id];d!=null&&d.healingMod&&(o*=1+d.healingMod)}const l=Math.max(0,Math.round(o)),c=Math.min(e.maxHp-e.hp,l);e.hp=Math.min(e.maxHp,e.hp+l),s.push({type:"HEAL",side:e.side,unitId:e.unitId,unitName:e.name,amount:c,sourceKind:n,abilityId:a==null?void 0:a.abilityId,statusId:a==null?void 0:a.statusId,hpAfter:e.hp,maxHp:e.maxHp})}function id(i,e,t,n,r,s){if(t==="stunned"){if(e.isBoss)return s.push({type:"STATUS_IMMUNE",side:e.side,unitId:e.unitId,unitName:e.name,statusId:t,reason:"boss"}),!1;if(e.family==="critter")return s.push({type:"PASSIVE_TRIGGERED",side:e.side,unitId:e.unitId,unitName:e.name,passive:"critter_elusive",detail:"Immune to Stun"}),s.push({type:"STATUS_IMMUNE",side:e.side,unitId:e.unitId,unitName:e.name,statusId:t,reason:"critter"}),!1;if(i.weather){const o=r.core.weathers[i.weather.id];if(o!=null&&o.preventStunAndRoot)return s.push({type:"STATUS_IMMUNE",side:e.side,unitId:e.unitId,unitName:e.name,statusId:t,reason:"weather"}),!1}if(It(e,"stun_immune"))return s.push({type:"STATUS_IMMUNE",side:e.side,unitId:e.unitId,unitName:e.name,statusId:t,reason:"stun_immune"}),!1;const a=e.actedThisRound?n+1:n;return Sn(e,r,s,{id:t,duration:a}),!0}return Sn(e,r,s,{id:t,duration:n}),!0}function Sn(i,e,t,n){const r=i.statuses.find(a=>a.id===n.id);r?(r.duration=n.duration,n.base!==void 0&&(r.base=n.base),n.healPct!==void 0&&(r.healPct=n.healPct),n.family!==void 0&&(r.family=n.family),n.sourcePower!==void 0&&(r.sourcePower=n.sourcePower),n.sourceUnitId!==void 0&&(r.sourceUnitId=n.sourceUnitId),n.expiresAfterRound!==void 0&&(r.expiresAfterRound=n.expiresAfterRound)):i.statuses.push({...n});const s=e.core.statuses[n.id];t.push({type:"STATUS_APPLIED",side:i.side,unitId:i.unitId,unitName:i.name,statusId:n.id,statusName:(s==null?void 0:s.name)??n.id,duration:n.duration})}function rd(i,e,t){var r;const n=[];for(const s of i.delayedStrikes){if(s.roundsRemaining-=1,s.roundsRemaining>0){n.push(s);continue}const a=tt(i,s.targetSide);if(!Ze(a))continue;if(It(a,"deflecting")){t.push({type:"ATTACK_MISSED",attackerSide:s.sourceSide,attackerId:s.sourceUnitId,targetSide:s.targetSide,targetId:a.unitId,abilityId:s.abilityId,reason:"deflected"});continue}const o=Nt(s.family,a.family),l=ni(s.family,a.family);let c=s.base*(1+s.sourcePower/20)*l;if(i.weather){const d=e.core.weathers[i.weather.id],h=(r=d==null?void 0:d.familyDamageBonus)==null?void 0:r[s.family];h&&(c*=1+h)}ur(i,{sourceSide:s.sourceSide,sourceId:s.sourceUnitId,target:a,rawAmount:c,effectiveness:o,sourceKind:"delayed",abilityId:s.abilityId,pack:e,events:t})}i.delayedStrikes=n}function sd(i,e,t,n,r){for(const s of[e,t]){const a=tt(i,s);if(!Ze(a))continue;const o=[...a.statuses];for(const c of o){if(!Ze(a))break;const d=n.core.statuses[c.id];if(d){if(d.kind==="dot"&&c.base!==void 0){const h=c.family??"elemental",p=Nt(h,a.family),u=ni(h,a.family),g=c.base*(1+(c.sourcePower??0)/20)*u;ur(i,{sourceSide:Nn(s),sourceId:c.sourceUnitId??"dot",target:a,rawAmount:g,effectiveness:p,sourceKind:"dot",statusId:c.id,pack:n,events:r})}else if(d.kind==="hot"&&(c.healPct!==void 0||c.base!==void 0)){const h=c.healPct!==void 0?Math.max(1,Math.round(a.maxHp*c.healPct)):(c.base??0)*(1+(c.sourcePower??0)/20);Bi(i,a,h,"hot",n,r,{statusId:c.id})}}}const l=an(i,s);for(let c=0;c<l.units.length;c++){if(c===l.activeIndex)continue;const d=l.units[c];if(Ze(d))for(const h of[...d.statuses]){const p=n.core.statuses[h.id];if(!p||p.kind!=="hot"||h.healPct===void 0&&h.base===void 0)continue;const u=h.healPct!==void 0?Math.max(1,Math.round(d.maxHp*h.healPct)):(h.base??0)*(1+(h.sourcePower??0)/20);Bi(i,d,u,"hot",n,r,{statusId:h.id})}}}}function ad(i,e,t,n,r){if(!i.weather)return;const s=n.core.weathers[i.weather.id];if(s!=null&&s.endOfRoundDamage)for(const a of[e,t]){const o=tt(i,a);if(!Ze(o))continue;if(o.family==="elemental"){r.push({type:"PASSIVE_TRIGGERED",side:o.side,unitId:o.unitId,unitName:o.name,passive:"elemental_weatherproof",detail:`Ignored ${i.weather.name} damage`});continue}const l=s.endOfRoundDamage.family,c=Nt(l,o.family),d=ni(l,o.family),h=s.endOfRoundDamage.base*(1+o.level*.25)*d;ur(i,{sourceSide:Nn(a),sourceId:`weather:${i.weather.id}`,target:o,rawAmount:h,effectiveness:c,sourceKind:"weather",pack:n,events:r})}i.weather.roundsRemaining-=1,i.weather.roundsRemaining<=0&&(r.push({type:"WEATHER_EXPIRED",weatherId:i.weather.id,weatherName:i.weather.name}),i.weather=null)}function od(i,e,t,n,r){for(const s of[e,t]){const a=tt(i,s);if(Ze(a)&&a.family==="humanoid"&&a.dealtDamageThisRound){const o=Math.max(1,Math.round(a.maxHp*.04));r.push({type:"PASSIVE_TRIGGERED",side:a.side,unitId:a.unitId,unitName:a.name,passive:"humanoid_recovery",detail:"Recovered 4% Max HP after attacking"}),Bi(i,a,o,"passive",n,r)}}}function ld(i,e,t){const n=[...i.player.units,...i.enemy.units];for(const r of n){for(let l=0;l<3;l++)r.cooldowns[l]>0&&(r.cooldowns[l]=Math.max(0,r.cooldowns[l]-1));if(r.healCooldown>0&&(r.healCooldown=Math.max(0,r.healCooldown-1)),r.dragonkinBuffActive=r.dragonkinBuffPending,r.dragonkinBuffPending=!1,!Ze(r))continue;let s=!1,a=!1;const o=[];for(const l of r.statuses){if(l.id==="undead_immortal"){if(l.expiresAfterRound!==void 0&&i.round>=l.expiresAfterRound){a=!0;const c=e.core.statuses[l.id];t.push({type:"STATUS_EXPIRED",side:r.side,unitId:r.unitId,unitName:r.name,statusId:l.id,statusName:(c==null?void 0:c.name)??l.id});continue}o.push(l);continue}if(l.duration-=1,l.duration<=0){const c=e.core.statuses[l.id];t.push({type:"STATUS_EXPIRED",side:r.side,unitId:r.unitId,unitName:r.name,statusId:l.id,statusName:(c==null?void 0:c.name)??l.id}),l.id==="stunned"&&(s=!0)}else o.push(l)}r.statuses=o,s&&!a&&Sn(r,e,t,{id:"stun_immune",duration:2}),a&&(r.hp=0,r.statuses=[],t.push({type:"UNIT_KO",side:r.side,unitId:r.unitId,unitName:r.name,reason:"undead_expired"}))}}function ki(i,e){const t=i.player.units.some(Ze),n=i.enemy.units.some(Ze);if(t&&n)return!1;const r=n?"enemy":"player";i.phase="FINISHED",i.winner=r;const s=r==="player"?Ja(i.player.units.map(a=>({unitId:a.unitId,baseStats:a.baseStats,level:a.level,xp:a.xp,rank:a.rank})),i.xpReward):[];return e.push({type:"BATTLE_END",winner:r,round:i.round,xpResults:s}),!0}const cs="ab-hud-styles",So=`
.ab-root {
  position: relative;
  display: flex;
  flex-direction: column;
  width: 100%;
  height: 100%;
  min-height: 540px;
  background: #12100e;
  color: #eae0d0;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
  font-size: 14px;
  line-height: 1.35;
  overflow: hidden;
  user-select: none;
  -webkit-user-select: none;
  -webkit-tap-highlight-color: transparent;
  box-sizing: border-box;
}

.ab-root *,
.ab-root *::before,
.ab-root *::after {
  box-sizing: border-box;
}

/* ── Top HUD Bar ─────────────────────────────────────────────────────────── */
.ab-top-bar {
  position: relative;
  z-index: 20;
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: calc(8px + env(safe-area-inset-top, 0px)) 10px 8px;
  background: linear-gradient(180deg, rgba(18, 16, 14, 0.96) 0%, rgba(22, 19, 16, 0.88) 100%);
  border-bottom: 1px solid rgba(122, 92, 50, 0.45);
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
}

.ab-top-meta {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  min-height: 28px;
}

.ab-round-badge {
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: #a99d8b;
  background: rgba(39, 34, 28, 0.85);
  border: 1px solid rgba(122, 92, 50, 0.35);
  border-radius: 999px;
  padding: 3px 9px;
  white-space: nowrap;
}

.ab-weather-pill {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 3px 11px;
  border-radius: 999px;
  background: rgba(34, 42, 48, 0.9);
  border: 1px solid rgba(136, 194, 216, 0.45);
  color: #dcebf2;
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.02em;
  max-width: 52%;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.ab-weather-pill.ab-hidden {
  visibility: hidden;
  pointer-events: none;
}

.ab-weather-turns {
  font-size: 11px;
  color: #9ec4d4;
  font-variant-numeric: tabular-nums;
}

.ab-top-tools {
  display: flex;
  align-items: center;
  gap: 6px;
}

.ab-icon-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 32px;
  height: 30px;
  padding: 0 8px;
  border-radius: 7px;
  border: 1px solid rgba(122, 92, 50, 0.45);
  background: rgba(30, 27, 23, 0.92);
  color: #eae0d0;
  font-size: 12px;
  font-weight: 600;
  cursor: pointer;
  touch-action: manipulation;
  transition: background 120ms ease, border-color 120ms ease;
}

.ab-icon-btn:hover {
  background: rgba(48, 41, 33, 0.96);
  border-color: #d8a24c;
}

.ab-icon-btn.ab-active {
  background: rgba(216, 162, 76, 0.22);
  border-color: #d8a24c;
  color: #f6d598;
}

/* ── Symmetrical Unit Frames ─────────────────────────────────────────────── */
.ab-frames-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 8px;
}

.ab-unit-frame {
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding: 7px 9px;
  border-radius: 8px;
  background: rgba(30, 27, 23, 0.9);
  border: 1px solid rgba(122, 92, 50, 0.35);
  min-width: 0;
}

.ab-unit-frame.ab-enemy {
  text-align: right;
}

.ab-unit-header {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  justify-content: space-between;
  gap: 2px 6px;
  min-width: 0;
}

.ab-unit-frame.ab-enemy .ab-unit-header {
  flex-direction: row-reverse;
}

.ab-unit-name {
  font-family: "Iowan Old Style", "Palatino Linotype", Georgia, serif;
  font-size: 13px;
  font-weight: 700;
  line-height: 1.2;
  color: #f3eadb;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  flex: 1 1 auto;
  min-width: 82px;
}

.ab-unit-level {
  font-size: 11px;
  font-weight: 700;
  color: #d8a24c;
  white-space: nowrap;
  font-variant-numeric: tabular-nums;
}

.ab-unit-subrow {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
  font-size: 11px;
  color: #a99d8b;
}

.ab-unit-frame.ab-enemy .ab-unit-subrow {
  flex-direction: row-reverse;
}

.ab-family-tag {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  font-weight: 600;
  white-space: nowrap;
}

.ab-family-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  flex-shrink: 0;
}

.ab-boss-tag {
  display: inline-block;
  padding: 1px 5px;
  border-radius: 4px;
  background: rgba(199, 107, 92, 0.25);
  border: 1px solid rgba(217, 107, 92, 0.65);
  color: #f5a69b;
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.04em;
  text-transform: uppercase;
}

.ab-reserve-pips {
  display: inline-flex;
  align-items: center;
  gap: 4px;
}

.ab-pip {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  border: 1px solid rgba(234, 224, 208, 0.45);
  background: rgba(109, 168, 130, 0.85);
}

.ab-pip.ab-pip-active {
  background: #d8a24c;
  border-color: #f7dca8;
  box-shadow: 0 0 6px rgba(216, 162, 76, 0.65);
}

.ab-pip.ab-pip-ko {
  background: rgba(60, 52, 46, 0.7);
  border-color: rgba(130, 118, 106, 0.4);
}

.ab-hp-track {
  position: relative;
  height: 14px;
  border-radius: 7px;
  background: rgba(14, 12, 10, 0.9);
  border: 1px solid rgba(122, 92, 50, 0.35);
  overflow: hidden;
}

.ab-hp-fill {
  height: 100%;
  background: linear-gradient(90deg, #4f8e66 0%, #6da882 100%);
  transition: width 240ms ease;
}

.ab-hp-fill.ab-hp-mid {
  background: linear-gradient(90deg, #b88234 0%, #d8a24c 100%);
}

.ab-hp-fill.ab-hp-low {
  background: linear-gradient(90deg, #9d4237 0%, #d96b5c 100%);
}

.ab-hp-text {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 10px;
  font-weight: 700;
  color: #f8f2e8;
  text-shadow: 0 1px 2px rgba(0, 0, 0, 0.9);
  font-variant-numeric: tabular-nums;
}

.ab-status-row {
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
  min-height: 16px;
}

.ab-unit-frame.ab-enemy .ab-status-row {
  justify-content: flex-end;
}

.ab-status-pill {
  display: inline-flex;
  align-items: center;
  gap: 3px;
  padding: 1px 6px;
  border-radius: 4px;
  font-size: 10px;
  font-weight: 600;
  background: rgba(45, 39, 33, 0.95);
  border: 1px solid rgba(169, 157, 139, 0.35);
  color: #e2d8c7;
}

.ab-status-pill.ab-status-buff,
.ab-status-pill.ab-status-hot {
  border-color: rgba(109, 168, 130, 0.65);
  color: #bce4ca;
}

.ab-status-pill.ab-status-debuff,
.ab-status-pill.ab-status-dot {
  border-color: rgba(217, 107, 92, 0.65);
  color: #f3b8ae;
}

/* ── Stage Viewport ──────────────────────────────────────────────────────── */
.ab-stage-wrap {
  position: relative;
  flex: 1 1 auto;
  min-height: 220px;
  overflow: hidden;
  background: #141210;
}

.ab-stage-slot {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
}

/* ── Floating Combat Callouts ────────────────────────────────────────────── */
.ab-callouts-layer {
  position: absolute;
  inset: 0;
  pointer-events: none;
  z-index: 15;
  overflow: hidden;
}

.ab-callout {
  position: absolute;
  top: 42%;
  transform: translate(-50%, 0);
  font-family: "Iowan Old Style", Georgia, serif;
  font-size: 19px;
  font-weight: 800;
  letter-spacing: 0.02em;
  white-space: nowrap;
  text-shadow: 0 2px 6px rgba(0, 0, 0, 0.95), 0 0 2px rgba(0, 0, 0, 1);
  animation: ab-callout-rise 950ms cubic-bezier(0.22, 1, 0.36, 1) forwards;
}

.ab-callout.ab-side-player { left: 26%; }
.ab-callout.ab-side-enemy { left: 74%; }
.ab-callout.ab-side-center { left: 50%; top: 26%; }

.ab-callout-damage { color: #f6e7cf; }
.ab-callout-strong { color: #7ee29f; font-size: 22px; }
.ab-callout-weak { color: #e89c8f; font-size: 17px; }
.ab-callout-heal { color: #7ee29f; }
.ab-callout-miss { color: #b7c2c8; font-style: italic; }
.ab-callout-status { color: #e8c374; font-size: 16px; }
.ab-callout-passive { color: #d8b5ff; font-size: 16px; }
.ab-callout-weather { color: #9fd8ef; font-size: 17px; }

@keyframes ab-callout-rise {
  0% {
    opacity: 0;
    transform: translate(-50%, 10px) scale(0.92);
  }
  18% {
    opacity: 1;
    transform: translate(-50%, -4px) scale(1.04);
  }
  80% {
    opacity: 1;
    transform: translate(-50%, -32px) scale(1);
  }
  100% {
    opacity: 0;
    transform: translate(-50%, -46px) scale(0.96);
  }
}

/* ── Collapsible Tactical Combat Log & Settings Popover ──────────────────── */
.ab-popover {
  position: absolute;
  top: 8px;
  right: 10px;
  z-index: 35;
  width: min(320px, calc(100% - 20px));
  border-radius: 10px;
  background: rgba(24, 21, 18, 0.96);
  border: 1px solid rgba(166, 128, 72, 0.55);
  box-shadow: 0 12px 28px rgba(0, 0, 0, 0.65);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  overflow: hidden;
}

.ab-popover.ab-hidden {
  display: none;
}

.ab-popover-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 8px 11px;
  border-bottom: 1px solid rgba(122, 92, 50, 0.35);
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  color: #d8a24c;
}

.ab-log-body {
  max-height: 220px;
  overflow-y: auto;
  padding: 8px 10px;
  display: flex;
  flex-direction: column;
  gap: 4px;
  font-size: 12px;
  font-variant-numeric: tabular-nums;
}

.ab-log-row {
  padding: 3px 6px;
  border-radius: 4px;
  background: rgba(255, 255, 255, 0.03);
  color: #dfd5c4;
}

.ab-log-row.ab-tone-system {
  text-align: center;
  background: transparent;
  color: #a99d8b;
  font-weight: 600;
  padding-top: 6px;
}

.ab-log-row.ab-tone-strong { color: #8be0a7; }
.ab-log-row.ab-tone-weak { color: #e2a498; }
.ab-log-row.ab-tone-heal { color: #8be0a7; }
.ab-log-row.ab-tone-weather { color: #9fd8ef; }
.ab-log-row.ab-tone-status { color: #e9c983; }
.ab-log-row.ab-tone-ko { color: #f28a7c; font-weight: 700; }

.ab-settings-body {
  padding: 10px 12px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.ab-setting-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  font-size: 13px;
}

.ab-segmented {
  display: inline-flex;
  border-radius: 7px;
  border: 1px solid rgba(122, 92, 50, 0.5);
  overflow: hidden;
  background: rgba(16, 14, 12, 0.85);
}

.ab-segmented button {
  border: 0;
  background: transparent;
  color: #a99d8b;
  padding: 5px 10px;
  font-size: 12px;
  font-weight: 600;
  cursor: pointer;
}

.ab-segmented button.ab-active {
  background: rgba(216, 162, 76, 0.25);
  color: #f6d598;
}

/* ── Ability Tooltip Popover ─────────────────────────────────────────────── */
.ab-tooltip {
  position: absolute;
  left: 10px;
  right: 10px;
  bottom: 10px;
  z-index: 30;
  max-width: 440px;
  margin: 0 auto;
  padding: 10px 12px;
  border-radius: 10px;
  background: rgba(21, 18, 15, 0.96);
  border: 1px solid rgba(216, 162, 76, 0.55);
  box-shadow: 0 10px 26px rgba(0, 0, 0, 0.7);
  pointer-events: none;
}

.ab-tooltip.ab-hidden {
  display: none;
}

.ab-tooltip-title {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  font-family: "Iowan Old Style", Georgia, serif;
  font-size: 15px;
  font-weight: 700;
  color: #f5ecdc;
  margin-bottom: 4px;
}

.ab-tooltip-meta {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  font-size: 11px;
  color: #b8ac98;
  margin-bottom: 6px;
}

.ab-tooltip-desc {
  font-size: 12.5px;
  color: #e4dac9;
  line-height: 1.4;
}

/* ── Bottom Action Dock (Portrait-First 44px+ Touch Targets) ─────────────── */
.ab-dock {
  position: relative;
  z-index: 20;
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 8px 10px calc(10px + env(safe-area-inset-bottom, 0px));
  background: linear-gradient(0deg, rgba(16, 14, 12, 0.98) 0%, rgba(24, 21, 17, 0.94) 100%);
  border-top: 1px solid rgba(122, 92, 50, 0.45);
}

.ab-dock-banner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 6px 10px;
  border-radius: 8px;
  background: rgba(216, 162, 76, 0.14);
  border: 1px solid rgba(216, 162, 76, 0.45);
  color: #f5dca6;
  font-size: 12px;
  font-weight: 600;
}

.ab-dock-banner.ab-hidden {
  display: none;
}

.ab-pass-btn {
  min-height: 44px;
  padding: 6px 14px;
  border-radius: 7px;
  border: 1px solid #d8a24c;
  background: rgba(216, 162, 76, 0.24);
  color: #fbf0d8;
  font-size: 12px;
  font-weight: 700;
  cursor: pointer;
  touch-action: manipulation;
  white-space: nowrap;
}

.ab-pass-btn:hover:not(:disabled) {
  background: rgba(216, 162, 76, 0.38);
}

.ab-dock-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 8px;
}

@media (min-width: 680px) {
  .ab-dock-grid {
    grid-template-columns: repeat(5, minmax(0, 1fr));
  }
}

.ab-action-btn {
  position: relative;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 4px;
  min-height: 56px;
  padding: 8px 10px;
  border-radius: 9px;
  border: 1px solid rgba(122, 92, 50, 0.5);
  border-left-width: 4px;
  background: linear-gradient(180deg, rgba(39, 34, 28, 0.96) 0%, rgba(28, 24, 20, 0.96) 100%);
  color: #f2e8d8;
  text-align: left;
  cursor: pointer;
  touch-action: manipulation;
  transition: transform 90ms ease, border-color 120ms ease, background 120ms ease;
}

.ab-action-btn:hover:not(:disabled) {
  border-color: #d8a24c;
  background: linear-gradient(180deg, rgba(50, 43, 34, 0.98) 0%, rgba(35, 30, 24, 0.98) 100%);
}

.ab-action-btn:active:not(:disabled) {
  transform: translateY(1px);
}

.ab-action-btn:disabled {
  opacity: 0.48;
  cursor: not-allowed;
}

.ab-action-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
  width: 100%;
}

.ab-action-name {
  font-size: 12px;
  font-weight: 700;
  line-height: 1.2;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.ab-hotkey {
  font-size: 10px;
  font-weight: 700;
  color: #a99d8b;
  background: rgba(14, 12, 10, 0.7);
  border: 1px solid rgba(122, 92, 50, 0.35);
  border-radius: 4px;
  padding: 1px 5px;
  flex-shrink: 0;
}

.ab-action-badges {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 4px;
  font-size: 11px;
  color: #a99d8b;
}

.ab-badge {
  display: inline-flex;
  align-items: center;
  padding: 1px 5px;
  border-radius: 4px;
  font-size: 10px;
  font-weight: 700;
  line-height: 1.25;
}

.ab-badge-strong {
  background: rgba(109, 168, 130, 0.22);
  border: 1px solid rgba(109, 168, 130, 0.65);
  color: #8ee5ac;
}

.ab-badge-weak {
  background: rgba(217, 107, 92, 0.2);
  border: 1px solid rgba(217, 107, 92, 0.6);
  color: #f3a498;
}

.ab-badge-cd {
  background: rgba(130, 118, 106, 0.25);
  border: 1px solid rgba(169, 157, 139, 0.45);
  color: #d4c8b6;
}

.ab-badge-acc {
  background: rgba(136, 194, 216, 0.16);
  border: 1px solid rgba(136, 194, 216, 0.45);
  color: #a9d9ec;
}

.ab-badge-stunned {
  background: rgba(217, 107, 92, 0.28);
  border: 1px solid rgba(217, 107, 92, 0.7);
  color: #ffb8ad;
}

.ab-badge-bonus {
  background: rgba(216, 162, 76, 0.24);
  border: 1px solid rgba(216, 162, 76, 0.7);
  color: #f7d795;
}

.ab-swap-btn {
  border-left-color: #d8a24c;
}

.ab-heal-btn {
  border-left-color: #6da882;
  min-height: 44px;
  grid-column: 1 / -1;
}

@media (min-width: 680px) {
  .ab-heal-btn {
    grid-column: auto;
    min-height: 56px;
  }
}

/* ── Slide-Up Swap Drawer ────────────────────────────────────────────────── */
.ab-drawer-backdrop {
  position: absolute;
  inset: 0;
  z-index: 40;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  background: rgba(10, 9, 8, 0.62);
  backdrop-filter: blur(3px);
  -webkit-backdrop-filter: blur(3px);
}

.ab-drawer-backdrop.ab-hidden {
  display: none;
}

.ab-drawer {
  background: #1b1814;
  border-top: 1px solid rgba(216, 162, 76, 0.55);
  border-radius: 14px 14px 0 0;
  padding: 12px 12px calc(14px + env(safe-area-inset-bottom, 0px));
  display: flex;
  flex-direction: column;
  gap: 10px;
  max-height: 75%;
  overflow-y: auto;
  box-shadow: 0 -10px 30px rgba(0, 0, 0, 0.7);
}

.ab-drawer-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.ab-drawer-title {
  font-family: "Iowan Old Style", Georgia, serif;
  font-size: 16px;
  font-weight: 700;
  color: #f3eadb;
}

.ab-swap-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.ab-swap-card {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  min-height: 52px;
  padding: 9px 11px;
  border-radius: 9px;
  border: 1px solid rgba(122, 92, 50, 0.45);
  background: rgba(34, 29, 24, 0.95);
  color: #f2e8d8;
  cursor: pointer;
  text-align: left;
  width: 100%;
  touch-action: manipulation;
}

.ab-swap-card:hover:not(:disabled) {
  border-color: #d8a24c;
  background: rgba(46, 39, 31, 0.98);
}

.ab-swap-card:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

/* ── Full In-Stage Modal Overlays (Team Select, Victory, Defeat) ─────────── */
.ab-overlay {
  position: absolute;
  inset: 0;
  z-index: 50;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: calc(14px + env(safe-area-inset-top, 0px)) 12px calc(14px + env(safe-area-inset-bottom, 0px));
  background: rgba(12, 10, 9, 0.84);
  backdrop-filter: blur(6px);
  -webkit-backdrop-filter: blur(6px);
}

.ab-overlay.ab-hidden {
  display: none;
}

.ab-modal {
  width: min(520px, 100%);
  max-height: 100%;
  display: flex;
  flex-direction: column;
  border-radius: 12px;
  background: #1c1814;
  border: 1px solid rgba(186, 142, 74, 0.55);
  box-shadow: 0 18px 44px rgba(0, 0, 0, 0.78);
  overflow: hidden;
}

.ab-modal-header {
  padding: 12px 14px;
  border-bottom: 1px solid rgba(122, 92, 50, 0.35);
  background: rgba(30, 26, 21, 0.95);
}

.ab-modal-kicker {
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: #d8a24c;
}

.ab-modal-title {
  font-family: "Iowan Old Style", Georgia, serif;
  font-size: 20px;
  font-weight: 700;
  color: #f6eedf;
  margin-top: 2px;
}

.ab-modal-body {
  padding: 12px 14px;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.ab-modal-footer {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 8px;
  padding: 10px 14px;
  border-top: 1px solid rgba(122, 92, 50, 0.35);
  background: rgba(24, 20, 17, 0.95);
}

.ab-btn-primary {
  min-height: 44px;
  padding: 9px 18px;
  border-radius: 8px;
  border: 1px solid #d8a24c;
  background: linear-gradient(180deg, #c68e3b 0%, #9b6b24 100%);
  color: #16120e;
  font-size: 14px;
  font-weight: 800;
  cursor: pointer;
  touch-action: manipulation;
}

.ab-btn-primary:hover:not(:disabled) {
  filter: brightness(1.08);
}

.ab-btn-primary:disabled {
  opacity: 0.45;
  cursor: not-allowed;
}

.ab-btn-secondary {
  min-height: 44px;
  padding: 9px 16px;
  border-radius: 8px;
  border: 1px solid rgba(169, 157, 139, 0.45);
  background: rgba(36, 31, 26, 0.95);
  color: #eae0d0;
  font-size: 14px;
  font-weight: 700;
  cursor: pointer;
  touch-action: manipulation;
}

.ab-btn-secondary:hover {
  border-color: #d8a24c;
}

.ab-enemy-preview {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  padding: 8px 10px;
  border-radius: 8px;
  background: rgba(14, 12, 10, 0.65);
  border: 1px solid rgba(122, 92, 50, 0.25);
}

.ab-enemy-chip {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 3px 8px;
  border-radius: 6px;
  background: rgba(39, 34, 28, 0.9);
  font-size: 12px;
  color: #e4dac9;
}

.ab-roster-grid {
  display: flex;
  flex-direction: column;
  gap: 7px;
}

.ab-roster-card {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  min-height: 52px;
  padding: 8px 10px;
  border-radius: 9px;
  border: 1px solid rgba(122, 92, 50, 0.35);
  background: rgba(31, 27, 22, 0.92);
  color: #eae0d0;
  cursor: pointer;
  text-align: left;
  width: 100%;
  touch-action: manipulation;
}

.ab-roster-card.ab-selected {
  border-color: #d8a24c;
  background: rgba(216, 162, 76, 0.14);
}

.ab-roster-card:disabled {
  opacity: 0.48;
  cursor: not-allowed;
}

.ab-roster-slot-num {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 24px;
  height: 24px;
  border-radius: 50%;
  border: 1px solid rgba(169, 157, 139, 0.45);
  font-size: 12px;
  font-weight: 800;
  color: #a99d8b;
  flex-shrink: 0;
}

.ab-roster-card.ab-selected .ab-roster-slot-num {
  background: #d8a24c;
  border-color: #f4d69e;
  color: #16120e;
}

.ab-notice-banner {
  padding: 7px 10px;
  border-radius: 7px;
  background: rgba(216, 162, 76, 0.14);
  border: 1px solid rgba(216, 162, 76, 0.45);
  color: #f5dba5;
  font-size: 12px;
}

.ab-xp-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.ab-xp-row {
  display: flex;
  flex-direction: column;
  gap: 5px;
  padding: 9px 11px;
  border-radius: 8px;
  background: rgba(31, 27, 22, 0.92);
  border: 1px solid rgba(122, 92, 50, 0.35);
}

.ab-xp-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.ab-levelup-chip {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 2px 7px;
  border-radius: 999px;
  background: rgba(109, 168, 130, 0.24);
  border: 1px solid rgba(109, 168, 130, 0.7);
  color: #98ebb5;
  font-size: 11px;
  font-weight: 700;
}

.ab-xp-bar {
  height: 7px;
  border-radius: 999px;
  background: rgba(14, 12, 10, 0.85);
  overflow: hidden;
}

.ab-xp-bar-fill {
  height: 100%;
  background: linear-gradient(90deg, #b88234 0%, #e5b762 100%);
}

.ab-stat-deltas {
  font-size: 11.5px;
  color: #a8dfb9;
}
`;function Mo(){if(typeof document>"u"||document.getElementById(cs))return;const i=document.createElement("style");i.id=cs,i.textContent=So,document.head.appendChild(i)}const Fn={humanoid:"#d4a65a",mechanical:"#c7853a",undead:"#7eb89a",magic:"#a478e8",aquatic:"#4ca8c9",elemental:"#e86a3a",beast:"#c45a4a",critter:"#96a868",flying:"#88c2d8",dragonkin:"#d95b7a"};function bo(i,e,t=!1){const n=tt(i,"player"),r=tt(i,"enemy"),s=Vt(i,"player",e);return[0,1,2].map(o=>{const l=n.abilities[o],c=e.getAbility(l),d=os(i,n,r,c,e),h=n.cooldowns[o]??0,u=c.effects.some(_=>_.kind==="damage"||_.kind==="multiHit"||_.kind==="ramp"||_.kind==="conditionalBonus"||_.kind==="delayedHit"||_.kind==="dot")?d.effectiveness:"neutral",g=t||i.phase!=="AWAITING_ACTION"||!s.canUseAbility[o];return{slot:o,hotkey:String(o+1),ability:c,familyName:e.getFamilyDisplayName(c.family),effectiveness:u,accuracy:d.accuracy,cooldown:h,estimatedDamage:d.estimatedDamage,conditionMet:d.conditionMet,disabled:g,stunned:s.isStunned}})}function Eo(i,e,t,n=3){const r=Math.max(1,Math.min(n,i.length)),s=c=>!t||c.hp>0,a=new Map;for(const c of i)a.set(c.unitId,c);const o=[],l=new Set;for(const c of e){if(o.length>=r)break;if(l.has(c))continue;const d=a.get(c);d&&s(d)&&(o.push(c),l.add(c))}if(o.length===0)for(const c of i){if(o.length>=r)break;!l.has(c.unitId)&&s(c)&&(o.push(c.unitId),l.add(c.unitId))}return o}function To(i,e,t){const n=`Rd ${e} · `;switch(i.type){case"ROUND_START":return{round:i.round,text:`— Round ${i.round} (${i.firstSide==="player"?"Your":"Enemy"} initiative${i.speedTie?", tie-break":""}) —`,tone:"system"};case"ABILITY_USED":return{round:e,text:`${n}${i.unitName} uses ${i.abilityName}`,tone:"neutral"};case"DAMAGE":{const r=i.effectiveness==="strong"?" (Strong ▲)":i.effectiveness==="weak"?" (Weak ▼)":"",s=i.totalHits&&i.totalHits>1?` [${i.hitIndex??1}/${i.totalHits}]`:"",a=[];i.amplifiedByHowl&&a.push("2× Amp"),i.cappedByMagic&&a.push("Magic Cap"),i.reducedByBoss&&a.push("Boss DR"),i.reducedBySandstorm&&a.push("Squall DR");const o=a.length>0?` · ${a.join(", ")}`:"",l=i.sourceKind==="dot"?"DoT":i.sourceKind==="weather"?"Weather":i.sourceKind==="delayed"?"Delayed strike":"",c=l?`${l} → `:"→ ";return{round:e,text:`${n}${c}${i.targetName} takes ${i.amount} dmg${s}${r}${o}`,tone:i.effectiveness==="strong"?"strong":i.effectiveness==="weak"?"weak":"damage"}}case"HEAL":return{round:e,text:`${n}${i.unitName} restores +${i.amount} HP`,tone:"heal"};case"ATTACK_MISSED":return{round:e,text:i.reason==="deflected"?`${n}Attack deflected!`:`${n}Attack missed!`,tone:"neutral"};case"STATUS_APPLIED":return{round:e,text:`${n}${i.unitName} afflicted with ${i.statusName} (${i.duration} rd${i.duration===1?"":"s"})`,tone:"status"};case"STATUS_EXPIRED":return{round:e,text:`${n}${i.statusName} fades from ${i.unitName}`,tone:"neutral"};case"STATUS_IMMUNE":return{round:e,text:`${n}${i.unitName} resists ${i.statusId} (${i.reason})`,tone:"status"};case"WEATHER_CHANGED":{const r=t.getWeatherDisplayName(i.weatherId)||i.weatherName;return{round:e,text:`${n}Weather shifts to ${r} (${i.duration} rds)`,tone:"weather"}}case"WEATHER_EXPIRED":{const r=t.getWeatherDisplayName(i.weatherId)||i.weatherName;return{round:e,text:`${n}${r} clears`,tone:"weather"}}case"DELAYED_STRIKE_QUEUED":return{round:e,text:`${n}${i.abilityName} looms (${i.roundsRemaining} rd${i.roundsRemaining===1?"":"s"})`,tone:"status"};case"PASSIVE_TRIGGERED":return{round:e,text:`${n}${i.unitName} triggers ${cd(i.passive)}${i.detail?` (${i.detail})`:""}`,tone:"status"};case"UNIT_SWAPPED":return{round:e,text:`${n}${i.side==="player"?"You send":"Foe sends"} in ${i.unitName}${i.forced?" (forced)":""}`,tone:"neutral"};case"TURN_PASSED":return{round:e,text:`${n}${i.unitName} passes the turn`,tone:"neutral"};case"TURN_SKIPPED":return{round:e,text:`${n}${i.unitName} is stunned and skips turn`,tone:"status"};case"UNIT_KO":return{round:e,text:`${n}${i.unitName} falls!`,tone:"ko"};case"BATTLE_END":return{round:i.round,text:i.winner==="player"?"— Victory! —":"— Defeat —",tone:"system"};case"FORCED_SWAP_REQUIRED":return null}}function wo(i,e,t){const n=[];let r=e;for(let s=0;s<i.length;s++){const a=i[s];a.type==="ROUND_START"&&(r=a.round);const o=i[s+1];if(a.type==="ABILITY_USED"&&o&&o.type==="DAMAGE"&&o.sourceKind==="ability"&&(!o.totalHits||o.totalHits<=1)){const c=o.effectiveness==="strong"?" (Strong ▲)":o.effectiveness==="weak"?" (Weak ▼)":"";n.push({round:r,text:`Rd ${r} · ${a.unitName} uses ${a.abilityName} → ${o.amount} dmg${c}`,tone:o.effectiveness==="strong"?"strong":o.effectiveness==="weak"?"weak":"damage"}),s+=1;continue}const l=To(a,r,t);l&&n.push(l)}return n}function cd(i){return i.split("_").map(e=>e?e[0].toUpperCase()+e.slice(1):"").join(" ")}const dd=350,ud=980,Ao=120;class Ro{constructor(e){V(this,"container");V(this,"pack");V(this,"callbacks");V(this,"root");V(this,"roundBadge");V(this,"weatherPill");V(this,"logToggleBtn");V(this,"inspectToggleBtn");V(this,"settingsToggleBtn");V(this,"playerFrame");V(this,"enemyFrame");V(this,"stageSlot");V(this,"calloutsLayer");V(this,"logPopover");V(this,"logBody");V(this,"settingsPopover");V(this,"camGentleBtn");V(this,"camStaticBtn");V(this,"tooltipEl");V(this,"dockBanner");V(this,"dockBannerText");V(this,"passBtn");V(this,"abilityBtns");V(this,"swapBtn");V(this,"healBtn");V(this,"swapBackdrop");V(this,"swapTitle");V(this,"swapCloseBtn");V(this,"swapList");V(this,"teamOverlay");V(this,"resultOverlay");V(this,"cameraMode");V(this,"inspectMode",!1);V(this,"logOpen",!1);V(this,"settingsOpen",!1);V(this,"swapOpen",!1);V(this,"swapForced",!1);V(this,"allyTargetSlot",null);V(this,"inputLocked",!1);V(this,"disposed",!1);V(this,"currentState",null);V(this,"currentViewModels",[]);V(this,"logEntries",[]);V(this,"holdTimer",null);V(this,"suppressClickSlot",null);V(this,"calloutTimers",new Set);V(this,"onKeyDownBound");this.container=e.container,this.pack=e.pack,this.callbacks=e.callbacks??{},this.cameraMode=e.cameraMode??"gentle_pan",Mo(),this.root=B("div","ab-root");const t=B("header","ab-top-bar"),n=B("div","ab-top-meta");this.roundBadge=B("span","ab-round-badge","Rd 1"),this.weatherPill=B("div","ab-weather-pill ab-hidden");const r=B("div","ab-top-tools");this.logToggleBtn=ht("ab-icon-btn","Log","Toggle combat log"),this.inspectToggleBtn=ht("ab-icon-btn","?","Toggle ability tooltip inspect mode"),this.settingsToggleBtn=ht("ab-icon-btn","⚙","Battle settings"),this.logToggleBtn.addEventListener("click",()=>this.toggleLog()),this.inspectToggleBtn.addEventListener("click",()=>this.toggleInspectMode()),this.settingsToggleBtn.addEventListener("click",()=>this.toggleSettings()),r.append(this.logToggleBtn,this.inspectToggleBtn,this.settingsToggleBtn),n.append(this.roundBadge,this.weatherPill,r);const s=B("div","ab-frames-row");this.playerFrame=B("div","ab-unit-frame ab-player"),this.enemyFrame=B("div","ab-unit-frame ab-enemy"),s.append(this.playerFrame,this.enemyFrame),t.append(n,s);const a=B("div","ab-stage-wrap");this.stageSlot=B("div","ab-stage-slot"),this.calloutsLayer=B("div","ab-callouts-layer"),this.logPopover=B("aside","ab-popover ab-hidden");const o=B("div","ab-popover-header");o.append(B("span","","Tactical Log"));const l=ht("ab-icon-btn","✕","Close log");l.addEventListener("click",()=>this.setLogOpen(!1)),o.append(l),this.logBody=B("div","ab-log-body"),this.logPopover.append(o,this.logBody),this.settingsPopover=B("aside","ab-popover ab-hidden");const c=B("div","ab-popover-header");c.append(B("span","","Settings"));const d=ht("ab-icon-btn","✕","Close settings");d.addEventListener("click",()=>this.setSettingsOpen(!1)),c.append(d);const h=B("div","ab-settings-body"),p=B("div","ab-setting-row");p.append(B("span","","Camera"));const u=B("div","ab-segmented");this.camGentleBtn=ht("","Gentle Pan"),this.camStaticBtn=ht("","Locked Static"),this.camGentleBtn.addEventListener("click",()=>this.handleCameraSelect("gentle_pan")),this.camStaticBtn.addEventListener("click",()=>this.handleCameraSelect("static")),u.append(this.camGentleBtn,this.camStaticBtn),p.append(u),h.append(p),this.settingsPopover.append(c,h),this.syncCameraButtons(),this.tooltipEl=B("div","ab-tooltip ab-hidden"),this.tooltipEl.setAttribute("role","tooltip"),this.swapBackdrop=B("div","ab-drawer-backdrop ab-hidden"),this.swapBackdrop.addEventListener("click",R=>{R.target===this.swapBackdrop&&!this.swapForced&&this.closeSwapDrawer()});const g=B("div","ab-drawer"),_=B("div","ab-drawer-header");this.swapTitle=B("div","ab-drawer-title","Swap Companion"),this.swapCloseBtn=ht("ab-icon-btn","✕","Close swap drawer"),this.swapCloseBtn.addEventListener("click",()=>this.closeSwapDrawer()),_.append(this.swapTitle,this.swapCloseBtn),this.swapList=B("div","ab-swap-list"),g.append(_,this.swapList),this.swapBackdrop.append(g),a.append(this.stageSlot,this.calloutsLayer,this.logPopover,this.settingsPopover,this.tooltipEl,this.swapBackdrop);const m=B("footer","ab-dock");this.dockBanner=B("div","ab-dock-banner ab-hidden"),this.dockBannerText=B("span","","Active companion is stunned."),this.passBtn=ht("ab-pass-btn","Pass Turn [P]"),this.passBtn.addEventListener("click",()=>{var R,w;this.inputLocked||(this.hideTooltip(),(w=(R=this.callbacks).onAction)==null||w.call(R,{type:"PASS"}))}),this.dockBanner.append(this.dockBannerText,this.passBtn);const f=B("div","ab-dock-grid"),E=this.createAbilityButton(0),M=this.createAbilityButton(1),S=this.createAbilityButton(2);this.abilityBtns=[E,M,S],this.swapBtn=ht("ab-action-btn ab-swap-btn",""),this.swapBtn.addEventListener("click",()=>{!this.currentState||this.inputLocked||(this.hideTooltip(),this.openSwapDrawer(this.currentState,!1))}),this.healBtn=ht("ab-action-btn ab-heal-btn",""),this.healBtn.addEventListener("click",()=>{var R,w;!this.currentState||this.inputLocked||this.healBtn.disabled||(this.hideTooltip(),(w=(R=this.callbacks).onAction)==null||w.call(R,{type:"HEAL"}))}),f.append(E,M,S,this.swapBtn,this.healBtn),m.append(this.dockBanner,f),this.teamOverlay=B("div","ab-overlay ab-hidden"),this.resultOverlay=B("div","ab-overlay ab-hidden"),this.root.append(t,a,m,this.teamOverlay,this.resultOverlay),this.container.appendChild(this.root),this.onKeyDownBound=R=>this.handleKeyDown(R),typeof window<"u"&&window.addEventListener("keydown",this.onKeyDownBound)}getStageContainer(){return this.stageSlot}renderBattle(e,t=!1){this.disposed||(this.currentState=e,this.inputLocked=t,this.roundBadge.textContent=`Rd ${e.round}`,this.renderWeatherPill(e),this.renderUnitFrame(this.playerFrame,e.player,!1),this.renderUnitFrame(this.enemyFrame,e.enemy,!0),this.renderDock(e,t),e.phase==="AWAITING_FORCED_SWAP"&&!t?this.openSwapDrawer(e,!0):this.swapOpen&&!this.swapForced&&(this.allyTargetSlot!==null?this.populateAllyTargetDrawer(e,this.allyTargetSlot):this.populateSwapDrawer(e)))}appendLogEvents(e,t){if(this.disposed)return;const n=wo(e,t,this.pack);if(n.length!==0){for(const r of n)this.logEntries.push(r);this.logEntries.length>Ao&&(this.logEntries=this.logEntries.slice(-Ao)),this.renderLogBody()}}clearLog(){this.logEntries=[],this.logBody.textContent=""}showCallout(e){if(this.disposed)return;const t=B("div",`ab-callout ab-side-${e.side} ab-callout-${e.kind}`,e.text);this.calloutsLayer.appendChild(t);const n=setTimeout(()=>{this.calloutTimers.delete(n),t.remove()},ud);this.calloutTimers.add(n)}showTeamSelect(e){if(this.disposed)return;const t=e.maxSquadSize??3;let n=Eo(e.roster,e.lastSquadIds,e.hardMode,t);const r=()=>{this.teamOverlay.textContent="";const s=B("div","ab-modal"),a=B("div","ab-modal-header");a.append(B("div","ab-modal-kicker",e.hardMode?"Team Select · Hard Mode":"Team Select"),B("div","ab-modal-title",e.encounter.title));const o=B("div","ab-modal-body"),l=B("div","ab-enemy-preview");for(const u of e.encounter.enemies){const g=e.pack.getUnit(u.unitId),_=B("span","ab-enemy-chip"),m=B("span","ab-family-dot");m.style.backgroundColor=Fn[g.family]??"#d8a24c",_.append(m,document.createTextNode(`${g.name} · Lv ${u.level} ${e.pack.getFamilyDisplayName(g.family)}`)),e.encounter.isBoss&&_.append(B("span","ab-boss-tag","Boss")),l.append(_)}o.append(l),e.autoRallied&&o.append(B("div","ab-notice-banner","All companions were Downed — rallied your squad at 1 HP to prevent soft-lock."));const c=B("div","ab-roster-grid");for(const u of e.roster){const g=e.hardMode&&u.hp<=0,_=n.indexOf(u.unitId),m=_>=0,f=ht(`ab-roster-card${m?" ab-selected":""}`,"");f.disabled=g;const E=B("div","");E.style.display="flex",E.style.alignItems="center",E.style.gap="9px";const M=B("span","ab-roster-slot-num",m?String(_+1):""),S=B("div",""),R=B("div","ab-unit-name",u.name),w=B("div","ab-unit-subrow"),C=B("span","ab-family-tag"),D=B("span","ab-family-dot");D.style.backgroundColor=Fn[u.family]??"#d8a24c",C.append(D,document.createTextNode(`${e.pack.getFamilyDisplayName(u.family)} · Lv ${u.level}`)),w.append(C),S.append(R,w),E.append(M,S);const b=B("div","");if(b.style.textAlign="right",g)b.append(B("span","ab-badge ab-badge-stunned","Downed · 0 HP"));else{const y=e.hardMode?u.hp:u.maxHp;b.append(B("div","ab-unit-level",`${y} / ${u.maxHp} HP`))}f.append(E,b),f.addEventListener("click",()=>{g||(m?n=n.filter(y=>y!==u.unitId):n.length<t&&(n=[...n,u.unitId]),r())}),c.append(f)}o.append(c);const d=B("div","ab-modal-footer"),h=B("span","ab-round-badge",`${n.length} / ${t} Selected`),p=ht("ab-btn-primary","Start Battle");p.disabled=n.length===0,p.addEventListener("click",()=>{var u,g;n.length!==0&&(this.hideTeamSelect(),(g=(u=this.callbacks).onTeamConfirm)==null||g.call(u,[...n]))}),d.append(h,p),s.append(a,o,d),this.teamOverlay.append(s)};r(),this.teamOverlay.classList.remove("ab-hidden")}hideTeamSelect(){this.teamOverlay.classList.add("ab-hidden"),this.teamOverlay.textContent=""}openSwapDrawer(e,t=!1){this.disposed||(this.currentState=e,this.allyTargetSlot=null,this.swapOpen=!0,this.swapForced=t,this.swapTitle.textContent=t?"Choose Next Companion":"Swap Companion (Braced 50% DR)",this.swapCloseBtn.style.display=t?"none":"",this.populateSwapDrawer(e),this.swapBackdrop.classList.remove("ab-hidden"))}openAllyTargetDrawer(e,t,n){this.disposed||(this.currentState=e,this.allyTargetSlot=t,this.swapOpen=!0,this.swapForced=!1,this.swapTitle.textContent=`${n} — Choose Ally`,this.swapCloseBtn.style.display="",this.populateAllyTargetDrawer(e,t),this.swapBackdrop.classList.remove("ab-hidden"))}closeSwapDrawer(){this.swapForced||(this.swapOpen=!1,this.allyTargetSlot=null,this.swapBackdrop.classList.add("ab-hidden"))}showVictory(e,t){if(this.disposed)return;this.swapForced=!1,this.closeSwapDrawer(),this.hideTooltip(),this.resultOverlay.textContent="";const n=B("div","ab-modal"),r=B("div","ab-modal-header");r.append(B("div","ab-modal-kicker","Victory"),B("div","ab-modal-title",e.encounterTitle));const s=B("div","ab-modal-body"),a=B("div","ab-xp-list");for(const c of t){const d=e.player.units.find(M=>M.unitId===c.unitId),h=(d==null?void 0:d.name)??this.pack.getUnit(c.unitId).name,p=B("div","ab-xp-row"),u=B("div","ab-xp-top");u.append(B("span","ab-unit-name",h));const g=B("div","");g.style.display="flex",g.style.alignItems="center",g.style.gap="6px",g.append(B("span","ab-unit-level",`+${c.xpGained} XP`)),c.leveledUp?g.append(B("span","ab-levelup-chip",`Lv ${c.oldLevel} → Lv ${c.newLevel}`)):g.append(B("span","ab-round-badge",`Lv ${c.newLevel}`)),u.append(g),p.append(u);const _=ar(c.newLevel),m=_>0?Math.min(100,Math.round(c.newXp/_*100)):100,f=B("div","ab-xp-bar"),E=B("div","ab-xp-bar-fill");if(E.style.width=`${m}%`,f.append(E),p.append(f),c.leveledUp){const M=c.newStats.maxHp-c.oldStats.maxHp,S=c.newStats.power-c.oldStats.power,R=c.newStats.speed-c.oldStats.speed;p.append(B("div","ab-stat-deltas",`Level Up! +${M} HP · +${S} Power · +${R} Speed`))}a.append(p)}s.append(a);const o=B("div","ab-modal-footer"),l=ht("ab-btn-primary","Continue");l.addEventListener("click",()=>{var c,d;this.hideResultOverlay(),(d=(c=this.callbacks).onVictoryContinue)==null||d.call(c)}),o.append(l),n.append(r,s,o),this.resultOverlay.append(n),this.resultOverlay.classList.remove("ab-hidden")}showDefeat(e){if(this.disposed)return;this.swapForced=!1,this.closeSwapDrawer(),this.hideTooltip(),this.resultOverlay.textContent="";const t=B("div","ab-modal"),n=B("div","ab-modal-header");n.append(B("div","ab-modal-kicker","Defeat"),B("div","ab-modal-title",e.encounterTitle));const r=B("div","ab-modal-body");r.append(B("div","","Your squad has fallen. Retry this encounter from Turn 1 or continue on."));const s=B("div","ab-modal-footer"),a=ht("ab-btn-secondary","Retry Battle");a.addEventListener("click",()=>{var l,c;this.hideResultOverlay(),(c=(l=this.callbacks).onDefeatRetry)==null||c.call(l)});const o=ht("ab-btn-primary","Continue");o.addEventListener("click",()=>{var l,c;this.hideResultOverlay(),(c=(l=this.callbacks).onDefeatContinue)==null||c.call(l)}),s.append(a,o),t.append(n,r,s),this.resultOverlay.append(t),this.resultOverlay.classList.remove("ab-hidden")}hideResultOverlay(){this.resultOverlay.classList.add("ab-hidden"),this.resultOverlay.textContent=""}setCameraMode(e){this.cameraMode=e,this.syncCameraButtons()}dispose(){if(!this.disposed){this.disposed=!0,this.holdTimer&&(clearTimeout(this.holdTimer),this.holdTimer=null);for(const e of this.calloutTimers)clearTimeout(e);this.calloutTimers.clear(),typeof window<"u"&&window.removeEventListener("keydown",this.onKeyDownBound),this.root.remove()}}renderWeatherPill(e){if(!e.weather){this.weatherPill.classList.add("ab-hidden"),this.weatherPill.textContent="";return}const t=this.pack.core.weathers[e.weather.id],n=this.pack.getWeatherDisplayName(e.weather.id)||e.weather.name;this.weatherPill.textContent="",this.weatherPill.append(B("span","",n),B("span","ab-weather-turns",`${e.weather.roundsRemaining}r`)),this.weatherPill.title=(t==null?void 0:t.description)??n,this.weatherPill.classList.remove("ab-hidden")}renderUnitFrame(e,t,n){const r=t.units[t.activeIndex];if(e.textContent="",!r)return;const s=B("div","ab-unit-header"),a=B("div","");a.style.display="flex",a.style.alignItems="center",a.style.gap="5px",a.style.minWidth="0",n&&(a.style.flexDirection="row-reverse"),a.append(B("span","ab-unit-name",r.name)),r.isBoss&&a.append(B("span","ab-boss-tag","Boss")),s.append(a,B("span","ab-unit-level",`Lv ${r.level}`));const o=B("div","ab-unit-subrow"),l=B("span","ab-family-tag"),c=B("span","ab-family-dot");c.style.backgroundColor=Fn[r.family]??"#d8a24c",l.append(c,document.createTextNode(this.pack.getFamilyDisplayName(r.family)));const d=B("span","ab-reserve-pips");t.units.forEach((m,f)=>{const E=B("span",`ab-pip${f===t.activeIndex?" ab-pip-active":m.hp<=0?" ab-pip-ko":""}`);E.title=`${m.name} (${m.hp}/${m.maxHp} HP)`,d.append(E)}),o.append(l,d);const h=r.maxHp>0?Math.max(0,Math.min(100,r.hp/r.maxHp*100)):0,p=B("div","ab-hp-track"),u=B("div",`ab-hp-fill${h<=25?" ab-hp-low":h<=55?" ab-hp-mid":""}`);u.style.width=`${h}%`;const g=B("div","ab-hp-text",`${r.hp} / ${r.maxHp}`);p.append(u,g);const _=B("div","ab-status-row");for(const m of r.statuses){const f=this.pack.core.statuses[m.id],E=B("span",`ab-status-pill ab-status-${(f==null?void 0:f.kind)??"buff"}`,`${(f==null?void 0:f.name)??m.id} ${m.duration}r`);E.title=(f==null?void 0:f.description)??m.id,_.append(E)}e.append(s,o,p,_)}renderDock(e,t){const n=Vt(e,"player",this.pack),r=bo(e,this.pack,t);this.currentViewModels=r;for(let u=0;u<3;u++){const g=r[u],_=this.abilityBtns[u];_.disabled=g.disabled&&!this.inspectMode,_.style.borderLeftColor=Fn[g.ability.family]??"#d8a24c",_.textContent="";const m=B("div","ab-action-top");m.append(B("span","ab-action-name",g.ability.name),B("span","ab-hotkey",`[${g.hotkey}]`));const f=B("div","ab-action-badges");g.stunned?f.append(B("span","ab-badge ab-badge-stunned","Stunned")):(g.effectiveness==="strong"?f.append(B("span","ab-badge ab-badge-strong","Strong ▲")):g.effectiveness==="weak"&&f.append(B("span","ab-badge ab-badge-weak","Weak ▼")),g.cooldown>0&&f.append(B("span","ab-badge ab-badge-cd",`CD ${g.cooldown}`)),g.accuracy<100&&f.append(B("span","ab-badge ab-badge-acc",`${g.accuracy}%`)),g.conditionMet&&f.append(B("span","ab-badge ab-badge-bonus","★ Bonus")),f.childNodes.length===0&&f.append(B("span","",g.familyName))),_.append(m,f)}const s=!t&&(e.phase==="AWAITING_ACTION"||e.phase==="AWAITING_FORCED_SWAP")&&n.legalSwapIndices.length>0;this.swapBtn.disabled=!s,this.swapBtn.textContent="";const a=B("div","ab-action-top");a.append(B("span","ab-action-name","Swap"),B("span","ab-hotkey","[4]"));const o=B("div","ab-action-badges");o.append(B("span","",n.legalSwapIndices.length>0?`${n.legalSwapIndices.length} reserve${n.legalSwapIndices.length===1?"":"s"} · 50% Guard`:"No reserves")),this.swapBtn.append(a,o);const l=tt(e,"player"),c=!t&&e.phase==="AWAITING_ACTION"&&n.canHeal;this.healBtn.disabled=!c,this.healBtn.textContent="";const d=B("div","ab-action-top");d.append(B("span","ab-action-name","Field Draught"),B("span","ab-hotkey","[H]"));const h=B("div","ab-action-badges");if(n.isStunned)h.append(B("span","ab-badge ab-badge-stunned","Stunned"));else if(l.healCooldown>0)h.append(B("span","ab-badge ab-badge-cd",`CD ${l.healCooldown}`));else{const u=Math.max(1,Math.round(l.maxHp*.35));h.append(B("span","ab-badge ab-badge-strong",`+${u} HP (35%)`))}if(this.healBtn.append(d,h),!t&&e.phase==="AWAITING_ACTION"&&n.canPass){const u=tt(e,"player");this.dockBannerText.textContent=n.isStunned?`${u.name} is stunned — Swap or Pass Turn`:"No abilities ready — Pass Turn",this.passBtn.disabled=!1,this.dockBanner.classList.remove("ab-hidden")}else this.dockBanner.classList.add("ab-hidden")}createAbilityButton(e){const t=ht("ab-action-btn","");t.addEventListener("pointerenter",r=>{if(r.pointerType==="mouse"){const s=this.currentViewModels[e];s&&this.showTooltip(s)}}),t.addEventListener("pointerleave",r=>{r.pointerType==="mouse"&&this.hideTooltip()}),t.addEventListener("pointerdown",r=>{r.pointerType!=="mouse"&&(this.clearHoldTimer(),this.suppressClickSlot=null,this.holdTimer=setTimeout(()=>{this.holdTimer=null,this.suppressClickSlot=e;const s=this.currentViewModels[e];s&&this.showTooltip(s)},dd))});const n=()=>{this.clearHoldTimer()};return t.addEventListener("pointerup",n),t.addEventListener("pointercancel",n),t.addEventListener("click",()=>{if(this.suppressClickSlot===e){this.suppressClickSlot=null;return}const r=this.currentViewModels[e];if(r){if(this.inspectMode){this.showTooltip(r);return}r.disabled||this.inputLocked||(this.hideTooltip(),this.triggerAbilitySlot(e))}}),t}triggerAbilitySlot(e){var n,r,s,a;const t=this.currentViewModels[e];if(!(!t||t.disabled||this.inputLocked||!this.currentState)){if(t.ability.targetAlly){if(this.currentState.player.units.filter(l=>l.hp>0).length>1){this.openAllyTargetDrawer(this.currentState,e,t.ability.name);return}(r=(n=this.callbacks).onAction)==null||r.call(n,{type:"ABILITY",abilityIndex:e,allyTargetIndex:this.currentState.player.activeIndex});return}(a=(s=this.callbacks).onAction)==null||a.call(s,{type:"ABILITY",abilityIndex:e})}}populateAllyTargetDrawer(e,t){this.swapList.textContent="",e.player.units.forEach((n,r)=>{const s=r===e.player.activeIndex,a=n.hp<=0,o=ht("ab-swap-card","");o.disabled=a||this.inputLocked;const l=B("div","");l.append(B("div","ab-unit-name",n.name));const c=B("div","ab-unit-subrow"),d=B("span","ab-family-tag"),h=B("span","ab-family-dot");h.style.backgroundColor=Fn[n.family]??"#d8a24c",d.append(h,document.createTextNode(`${this.pack.getFamilyDisplayName(n.family)} · ${s?"Active":"Backline"}`)),c.append(d),l.append(c);const p=B("div","");p.style.textAlign="right",a?p.append(B("span","ab-badge ab-badge-stunned","KO")):p.append(B("div","ab-unit-level",`${n.hp} / ${n.maxHp} HP`)),o.append(l,p),o.addEventListener("click",()=>{var u,g;o.disabled||(this.closeSwapDrawer(),(g=(u=this.callbacks).onAction)==null||g.call(u,{type:"ABILITY",abilityIndex:t,allyTargetIndex:r}))}),this.swapList.append(o)})}populateSwapDrawer(e){this.swapList.textContent="",e.player.units.forEach((t,n)=>{const r=n===e.player.activeIndex,s=t.hp<=0,a=ht("ab-swap-card","");a.disabled=r||s||this.inputLocked;const o=B("div","");o.append(B("div","ab-unit-name",t.name));const l=B("div","ab-unit-subrow"),c=B("span","ab-family-tag"),d=B("span","ab-family-dot");d.style.backgroundColor=Fn[t.family]??"#d8a24c",c.append(d,document.createTextNode(`${this.pack.getFamilyDisplayName(t.family)} · Lv ${t.level}`)),l.append(c),o.append(l);const h=B("div","");h.style.textAlign="right",r?h.append(B("span","ab-badge ab-badge-bonus","Active")):s?h.append(B("span","ab-badge ab-badge-stunned","KO")):h.append(B("div","ab-unit-level",`${t.hp} / ${t.maxHp} HP`)),a.append(o,h),a.addEventListener("click",()=>{var p,u;a.disabled||(this.swapForced=!1,this.closeSwapDrawer(),(u=(p=this.callbacks).onAction)==null||u.call(p,{type:"SWAP",targetIndex:n}))}),this.swapList.append(a)})}showTooltip(e){this.tooltipEl.textContent="";const t=B("div","ab-tooltip-title");t.append(B("span","",e.ability.name),B("span","ab-unit-level",e.familyName));const n=B("div","ab-tooltip-meta"),r=[`Hit ${e.accuracy}%`,e.ability.cooldown>0?`CD ${e.ability.cooldown}r`:"No CD"];e.ability.priority>0&&r.push("Priority +1"),e.estimatedDamage>0&&r.push(`Est. ~${e.estimatedDamage} dmg`),e.effectiveness==="strong"&&r.push("Strong ▲ (+50%)"),e.effectiveness==="weak"&&r.push("Weak ▼ (-33%)"),e.conditionMet&&r.push("★ Bonus Active");for(const a of r)n.append(B("span","",a));const s=B("div","ab-tooltip-desc",e.ability.description);this.tooltipEl.append(t,n,s),this.tooltipEl.classList.remove("ab-hidden")}hideTooltip(){this.tooltipEl.classList.add("ab-hidden")}renderLogBody(){this.logBody.textContent="";for(const e of this.logEntries)this.logBody.append(B("div",`ab-log-row ab-tone-${e.tone}`,e.text));this.logBody.scrollTop=this.logBody.scrollHeight}toggleLog(){this.setLogOpen(!this.logOpen)}setLogOpen(e){this.logOpen=e,e&&this.setSettingsOpen(!1),this.logPopover.classList.toggle("ab-hidden",!e),this.logToggleBtn.classList.toggle("ab-active",e),e&&(this.logBody.scrollTop=this.logBody.scrollHeight)}toggleSettings(){this.setSettingsOpen(!this.settingsOpen)}setSettingsOpen(e){this.settingsOpen=e,e&&this.setLogOpen(!1),this.settingsPopover.classList.toggle("ab-hidden",!e),this.settingsToggleBtn.classList.toggle("ab-active",e)}toggleInspectMode(){this.inspectMode=!this.inspectMode,this.inspectToggleBtn.classList.toggle("ab-active",this.inspectMode),this.inspectMode||this.hideTooltip(),this.currentState&&this.renderDock(this.currentState,this.inputLocked)}handleCameraSelect(e){var t,n;this.cameraMode!==e&&(this.cameraMode=e,this.syncCameraButtons(),(n=(t=this.callbacks).onCameraModeChange)==null||n.call(t,e))}syncCameraButtons(){this.camGentleBtn.classList.toggle("ab-active",this.cameraMode==="gentle_pan"),this.camStaticBtn.classList.toggle("ab-active",this.cameraMode==="static")}handleKeyDown(e){var n,r,s,a,o;if(this.disposed)return;const t=(n=e.target)==null?void 0:n.tagName;if(!(t==="INPUT"||t==="TEXTAREA"||t==="SELECT")){if(e.key==="Escape"){this.hideTooltip(),this.logOpen&&this.setLogOpen(!1),this.settingsOpen&&this.setSettingsOpen(!1),this.swapOpen&&!this.swapForced&&this.closeSwapDrawer();return}if(!(this.inputLocked||!this.currentState||this.swapOpen||!this.teamOverlay.classList.contains("ab-hidden")||!this.resultOverlay.classList.contains("ab-hidden"))){if(e.key==="1"||e.key==="2"||e.key==="3"){const l=Number(e.key)-1,c=this.currentViewModels[l];c&&!c.disabled&&(this.hideTooltip(),this.triggerAbilitySlot(l));return}if(e.key==="4"){this.swapBtn.disabled||(this.hideTooltip(),this.openSwapDrawer(this.currentState,!1));return}if(e.key==="h"||e.key==="H"){this.healBtn.disabled||(this.hideTooltip(),(s=(r=this.callbacks).onAction)==null||s.call(r,{type:"HEAL"}));return}if(e.key==="p"||e.key==="P"){const l=Vt(this.currentState,"player",this.pack);this.currentState.phase==="AWAITING_ACTION"&&l.canPass&&(this.hideTooltip(),(o=(a=this.callbacks).onAction)==null||o.call(a,{type:"PASS"}))}}}}clearHoldTimer(){this.holdTimer&&(clearTimeout(this.holdTimer),this.holdTimer=null)}}function Co(i){return new Ro(i)}function B(i,e,t){const n=document.createElement(i);return e&&(n.className=e),t!==void 0&&(n.textContent=t),n}function ht(i,e,t){const n=document.createElement("button");return n.type="button",i&&(n.className=i),e&&(n.textContent=e),t&&n.setAttribute("aria-label",t),n}const ii={x:0,y:4.1,z:11.8},zi={x:0,y:1.35,z:0};function ds(i,e){const t=Math.max(1,i),n=Math.max(1,e),r=t/n;if(r>=1.15)return{x:ii.x,y:ii.y,z:ii.z,lookAtX:zi.x,lookAtY:zi.y,lookAtZ:zi.z,fov:38,isPortrait:!1};const s=Math.max(0,Math.min(1,(1.15-r)/(1.15-.45))),a=ii.z+s*5.8,o=ii.y+s*1.15,l=38+s*6;return{x:0,y:Number(o.toFixed(3)),z:Number(a.toFixed(3)),lookAtX:0,lookAtY:Number((zi.y+s*.25).toFixed(3)),lookAtZ:0,fov:Number(l.toFixed(2)),isPortrait:r<1}}function Io(i,e,t,n){if(i==="static")return{x:0,y:0,z:0};const r=Math.sin(e*.42)*.34,s=Math.cos(e*.31)*.11,a=n>.001?Math.sin(e*58)*n:0,o=n>.001?Math.cos(e*49)*n*.6:0;return{x:r+t+a,y:s+o,z:0}}/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const us="174",hd=0,Po=1,fd=2,Lo=1,Do=2,on=3,Mn=0,At=1,Wt=2,bn=0,ri=1,Uo=2,No=3,Fo=4,pd=5,On=100,md=101,gd=102,_d=103,xd=104,vd=200,yd=201,Sd=202,Md=203,hs=204,fs=205,bd=206,Ed=207,Td=208,wd=209,Ad=210,Rd=211,Cd=212,Id=213,Pd=214,ps=0,ms=1,gs=2,si=3,_s=4,xs=5,vs=6,ys=7,Oo=0,Ld=1,Dd=2,En=0,Ud=1,Nd=2,Fd=3,Bo=4,Od=5,Bd=6,kd=7,ko=300,ai=301,oi=302,Ss=303,Ms=304,hr=306,bs=1e3,Bn=1001,Es=1002,Xt=1003,zd=1004,fr=1005,$t=1006,Ts=1007,Tn=1008,ln=1009,zo=1010,Ho=1011,Hi=1012,ws=1013,kn=1014,cn=1015,Gi=1016,As=1017,Rs=1018,li=1020,Go=35902,Vo=1021,Wo=1022,qt=1023,Xo=1024,$o=1025,ci=1026,di=1027,qo=1028,Cs=1029,Yo=1030,Is=1031,Ps=1033,pr=33776,mr=33777,gr=33778,_r=33779,Ls=35840,Ds=35841,Us=35842,Ns=35843,Fs=36196,Os=37492,Bs=37496,ks=37808,zs=37809,Hs=37810,Gs=37811,Vs=37812,Ws=37813,Xs=37814,$s=37815,qs=37816,Ys=37817,Ks=37818,js=37819,Zs=37820,Js=37821,xr=36492,Qs=36494,ea=36495,Ko=36283,ta=36284,na=36285,ia=36286,Hd=3200,Gd=3201,jo=0,Vd=1,wn="",_t="srgb",ui="srgb-linear",vr="linear",Je="srgb",hi=7680,Zo=519,Wd=512,Xd=513,$d=514,Jo=515,qd=516,Yd=517,Kd=518,jd=519,Qo=35044,el="300 es",dn=2e3,yr=2001;class fi{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const r=n[e];if(r!==void 0){const s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const r=n.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}}const vt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ra=Math.PI/180,sa=180/Math.PI;function Vi(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(vt[i&255]+vt[i>>8&255]+vt[i>>16&255]+vt[i>>24&255]+"-"+vt[e&255]+vt[e>>8&255]+"-"+vt[e>>16&15|64]+vt[e>>24&255]+"-"+vt[t&63|128]+vt[t>>8&255]+"-"+vt[t>>16&255]+vt[t>>24&255]+vt[n&255]+vt[n>>8&255]+vt[n>>16&255]+vt[n>>24&255]).toLowerCase()}function Oe(i,e,t){return Math.max(e,Math.min(t,i))}function Zd(i,e){return(i%e+e)%e}function aa(i,e,t){return(1-t)*i+t*e}function Wi(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Rt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}class We{constructor(e=0,t=0){We.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Oe(this.x,e.x,t.x),this.y=Oe(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Oe(this.x,e,t),this.y=Oe(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Oe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Oe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*n-a*r+e.x,this.y=s*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Pe{constructor(e,t,n,r,s,a,o,l,c){Pe.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,l,c)}set(e,t,n,r,s,a,o,l,c){const d=this.elements;return d[0]=e,d[1]=r,d[2]=o,d[3]=t,d[4]=s,d[5]=l,d[6]=n,d[7]=a,d[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],d=n[4],h=n[7],p=n[2],u=n[5],g=n[8],_=r[0],m=r[3],f=r[6],E=r[1],M=r[4],S=r[7],R=r[2],w=r[5],C=r[8];return s[0]=a*_+o*E+l*R,s[3]=a*m+o*M+l*w,s[6]=a*f+o*S+l*C,s[1]=c*_+d*E+h*R,s[4]=c*m+d*M+h*w,s[7]=c*f+d*S+h*C,s[2]=p*_+u*E+g*R,s[5]=p*m+u*M+g*w,s[8]=p*f+u*S+g*C,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],d=e[8];return t*a*d-t*o*c-n*s*d+n*o*l+r*s*c-r*a*l}invert(){const e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],d=e[8],h=d*a-o*c,p=o*l-d*s,u=c*s-a*l,g=t*h+n*p+r*u;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return e[0]=h*_,e[1]=(r*c-d*n)*_,e[2]=(o*n-r*a)*_,e[3]=p*_,e[4]=(d*t-r*l)*_,e[5]=(r*s-o*t)*_,e[6]=u*_,e[7]=(n*l-c*t)*_,e[8]=(a*t-n*s)*_,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,a,o){const l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-r*c,r*l,-r*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(oa.makeScale(e,t)),this}rotate(e){return this.premultiply(oa.makeRotation(-e)),this}translate(e,t){return this.premultiply(oa.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const oa=new Pe;function tl(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Xi(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Jd(){const i=Xi("canvas");return i.style.display="block",i}const nl={};function zn(i){i in nl||(nl[i]=!0,console.warn(i))}function Qd(i,e,t){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}function eu(i){const e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function tu(i){const e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const il=new Pe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),rl=new Pe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function nu(){const i={enabled:!0,workingColorSpace:ui,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===Je&&(r.r=un(r.r),r.g=un(r.g),r.b=un(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Je&&(r.r=pi(r.r),r.g=pi(r.g),r.b=pi(r.b))),r},fromWorkingColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},toWorkingColorSpace:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===wn?vr:this.spaces[r].transfer},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ui]:{primaries:e,whitePoint:n,transfer:vr,toXYZ:il,fromXYZ:rl,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:_t},outputColorSpaceConfig:{drawingBufferColorSpace:_t}},[_t]:{primaries:e,whitePoint:n,transfer:Je,toXYZ:il,fromXYZ:rl,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:_t}}}),i}const Xe=nu();function un(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function pi(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let mi;class iu{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{mi===void 0&&(mi=Xi("canvas")),mi.width=e.width,mi.height=e.height;const n=mi.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=mi}return t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Xi("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=un(s[a]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(un(t[n]/255)*255):t[n]=un(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let ru=0;class la{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:ru++}),this.uuid=Vi(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(ca(r[a].image)):s.push(ca(r[a]))}else s=ca(r);n.url=s}return t||(e.images[this.uuid]=n),n}}function ca(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?iu.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let su=0;class yt extends fi{constructor(e=yt.DEFAULT_IMAGE,t=yt.DEFAULT_MAPPING,n=Bn,r=Bn,s=$t,a=Tn,o=qt,l=ln,c=yt.DEFAULT_ANISOTROPY,d=wn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:su++}),this.uuid=Vi(),this.name="",this.source=new la(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new We(0,0),this.repeat=new We(1,1),this.center=new We(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Pe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==ko)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case bs:e.x=e.x-Math.floor(e.x);break;case Bn:e.x=e.x<0?0:1;break;case Es:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case bs:e.y=e.y-Math.floor(e.y);break;case Bn:e.y=e.y<0?0:1;break;case Es:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}yt.DEFAULT_IMAGE=null,yt.DEFAULT_MAPPING=ko,yt.DEFAULT_ANISOTROPY=1;class at{constructor(e=0,t=0,n=0,r=1){at.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s;const l=e.elements,c=l[0],d=l[4],h=l[8],p=l[1],u=l[5],g=l[9],_=l[2],m=l[6],f=l[10];if(Math.abs(d-p)<.01&&Math.abs(h-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(d+p)<.1&&Math.abs(h+_)<.1&&Math.abs(g+m)<.1&&Math.abs(c+u+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const M=(c+1)/2,S=(u+1)/2,R=(f+1)/2,w=(d+p)/4,C=(h+_)/4,D=(g+m)/4;return M>S&&M>R?M<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(M),r=w/n,s=C/n):S>R?S<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(S),n=w/r,s=D/r):R<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(R),n=C/s,r=D/s),this.set(n,r,s,t),this}let E=Math.sqrt((m-g)*(m-g)+(h-_)*(h-_)+(p-d)*(p-d));return Math.abs(E)<.001&&(E=1),this.x=(m-g)/E,this.y=(h-_)/E,this.z=(p-d)/E,this.w=Math.acos((c+u+f-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Oe(this.x,e.x,t.x),this.y=Oe(this.y,e.y,t.y),this.z=Oe(this.z,e.z,t.z),this.w=Oe(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Oe(this.x,e,t),this.y=Oe(this.y,e,t),this.z=Oe(this.z,e,t),this.w=Oe(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Oe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class au extends fi{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new at(0,0,e,t),this.scissorTest=!1,this.viewport=new at(0,0,e,t);const r={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:$t,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const s=new yt(r,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);s.flipY=!1,s.generateMipmaps=n.generateMipmaps,s.internalFormat=n.internalFormat,this.textures=[];const a=n.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const r=Object.assign({},e.textures[t].image);this.textures[t].source=new la(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Hn extends au{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class sl extends yt{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Xt,this.minFilter=Xt,this.wrapR=Bn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class ou extends yt{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Xt,this.minFilter=Xt,this.wrapR=Bn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class $i{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,a,o){let l=n[r+0],c=n[r+1],d=n[r+2],h=n[r+3];const p=s[a+0],u=s[a+1],g=s[a+2],_=s[a+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=d,e[t+3]=h;return}if(o===1){e[t+0]=p,e[t+1]=u,e[t+2]=g,e[t+3]=_;return}if(h!==_||l!==p||c!==u||d!==g){let m=1-o;const f=l*p+c*u+d*g+h*_,E=f>=0?1:-1,M=1-f*f;if(M>Number.EPSILON){const R=Math.sqrt(M),w=Math.atan2(R,f*E);m=Math.sin(m*w)/R,o=Math.sin(o*w)/R}const S=o*E;if(l=l*m+p*S,c=c*m+u*S,d=d*m+g*S,h=h*m+_*S,m===1-o){const R=1/Math.sqrt(l*l+c*c+d*d+h*h);l*=R,c*=R,d*=R,h*=R}}e[t]=l,e[t+1]=c,e[t+2]=d,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,r,s,a){const o=n[r],l=n[r+1],c=n[r+2],d=n[r+3],h=s[a],p=s[a+1],u=s[a+2],g=s[a+3];return e[t]=o*g+d*h+l*u-c*p,e[t+1]=l*g+d*p+c*h-o*u,e[t+2]=c*g+d*u+o*p-l*h,e[t+3]=d*g-o*h-l*p-c*u,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),d=o(r/2),h=o(s/2),p=l(n/2),u=l(r/2),g=l(s/2);switch(a){case"XYZ":this._x=p*d*h+c*u*g,this._y=c*u*h-p*d*g,this._z=c*d*g+p*u*h,this._w=c*d*h-p*u*g;break;case"YXZ":this._x=p*d*h+c*u*g,this._y=c*u*h-p*d*g,this._z=c*d*g-p*u*h,this._w=c*d*h+p*u*g;break;case"ZXY":this._x=p*d*h-c*u*g,this._y=c*u*h+p*d*g,this._z=c*d*g+p*u*h,this._w=c*d*h-p*u*g;break;case"ZYX":this._x=p*d*h-c*u*g,this._y=c*u*h+p*d*g,this._z=c*d*g-p*u*h,this._w=c*d*h+p*u*g;break;case"YZX":this._x=p*d*h+c*u*g,this._y=c*u*h+p*d*g,this._z=c*d*g-p*u*h,this._w=c*d*h-p*u*g;break;case"XZY":this._x=p*d*h-c*u*g,this._y=c*u*h-p*d*g,this._z=c*d*g+p*u*h,this._w=c*d*h+p*u*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],r=t[4],s=t[8],a=t[1],o=t[5],l=t[9],c=t[2],d=t[6],h=t[10],p=n+o+h;if(p>0){const u=.5/Math.sqrt(p+1);this._w=.25/u,this._x=(d-l)*u,this._y=(s-c)*u,this._z=(a-r)*u}else if(n>o&&n>h){const u=2*Math.sqrt(1+n-o-h);this._w=(d-l)/u,this._x=.25*u,this._y=(r+a)/u,this._z=(s+c)/u}else if(o>h){const u=2*Math.sqrt(1+o-n-h);this._w=(s-c)/u,this._x=(r+a)/u,this._y=.25*u,this._z=(l+d)/u}else{const u=2*Math.sqrt(1+h-n-o);this._w=(a-r)/u,this._x=(s+c)/u,this._y=(l+d)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Oe(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,r=e._y,s=e._z,a=e._w,o=t._x,l=t._y,c=t._z,d=t._w;return this._x=n*d+a*o+r*c-s*l,this._y=r*d+a*l+s*o-n*c,this._z=s*d+a*c+n*l-r*o,this._w=a*d-n*o-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,r=this._y,s=this._z,a=this._w;let o=a*e._w+n*e._x+r*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=r,this._z=s,this;const l=1-o*o;if(l<=Number.EPSILON){const u=1-t;return this._w=u*a+t*this._w,this._x=u*n+t*this._x,this._y=u*r+t*this._y,this._z=u*s+t*this._z,this.normalize(),this}const c=Math.sqrt(l),d=Math.atan2(c,o),h=Math.sin((1-t)*d)/c,p=Math.sin(t*d)/c;return this._w=a*h+this._w*p,this._x=n*h+this._x*p,this._y=r*h+this._y*p,this._z=s*h+this._z*p,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class F{constructor(e=0,t=0,n=0){F.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(al.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(al.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*a,this}applyQuaternion(e){const t=this.x,n=this.y,r=this.z,s=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*r-o*n),d=2*(o*t-s*r),h=2*(s*n-a*t);return this.x=t+l*c+a*h-o*d,this.y=n+l*d+o*c-s*h,this.z=r+l*h+s*d-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Oe(this.x,e.x,t.x),this.y=Oe(this.y,e.y,t.y),this.z=Oe(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Oe(this.x,e,t),this.y=Oe(this.y,e,t),this.z=Oe(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Oe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,r=e.y,s=e.z,a=t.x,o=t.y,l=t.z;return this.x=r*l-s*o,this.y=s*a-n*l,this.z=n*o-r*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return da.copy(this).projectOnVector(e),this.sub(da)}reflect(e){return this.sub(da.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Oe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const da=new F,al=new $i;class qi{constructor(e=new F(1/0,1/0,1/0),t=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Yt.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Yt.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=Yt.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Yt):Yt.fromBufferAttribute(s,a),Yt.applyMatrix4(e.matrixWorld),this.expandByPoint(Yt);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Sr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Sr.copy(n.boundingBox)),Sr.applyMatrix4(e.matrixWorld),this.union(Sr)}const r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Yt),Yt.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Yi),Mr.subVectors(this.max,Yi),gi.subVectors(e.a,Yi),_i.subVectors(e.b,Yi),xi.subVectors(e.c,Yi),An.subVectors(_i,gi),Rn.subVectors(xi,_i),Gn.subVectors(gi,xi);let t=[0,-An.z,An.y,0,-Rn.z,Rn.y,0,-Gn.z,Gn.y,An.z,0,-An.x,Rn.z,0,-Rn.x,Gn.z,0,-Gn.x,-An.y,An.x,0,-Rn.y,Rn.x,0,-Gn.y,Gn.x,0];return!ua(t,gi,_i,xi,Mr)||(t=[1,0,0,0,1,0,0,0,1],!ua(t,gi,_i,xi,Mr))?!1:(br.crossVectors(An,Rn),t=[br.x,br.y,br.z],ua(t,gi,_i,xi,Mr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Yt).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Yt).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(hn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),hn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),hn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),hn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),hn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),hn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),hn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),hn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(hn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const hn=[new F,new F,new F,new F,new F,new F,new F,new F],Yt=new F,Sr=new qi,gi=new F,_i=new F,xi=new F,An=new F,Rn=new F,Gn=new F,Yi=new F,Mr=new F,br=new F,Vn=new F;function ua(i,e,t,n,r){for(let s=0,a=i.length-3;s<=a;s+=3){Vn.fromArray(i,s);const o=r.x*Math.abs(Vn.x)+r.y*Math.abs(Vn.y)+r.z*Math.abs(Vn.z),l=e.dot(Vn),c=t.dot(Vn),d=n.dot(Vn);if(Math.max(-Math.max(l,c,d),Math.min(l,c,d))>o)return!1}return!0}const lu=new qi,Ki=new F,ha=new F;class Er{constructor(e=new F,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):lu.setFromPoints(e).getCenter(n);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ki.subVectors(e,this.center);const t=Ki.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(Ki,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ha.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ki.copy(e.center).add(ha)),this.expandByPoint(Ki.copy(e.center).sub(ha))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const fn=new F,fa=new F,Tr=new F,Cn=new F,pa=new F,wr=new F,ma=new F;class ol{constructor(e=new F,t=new F(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,fn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=fn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(fn.copy(this.origin).addScaledVector(this.direction,t),fn.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){fa.copy(e).add(t).multiplyScalar(.5),Tr.copy(t).sub(e).normalize(),Cn.copy(this.origin).sub(fa);const s=e.distanceTo(t)*.5,a=-this.direction.dot(Tr),o=Cn.dot(this.direction),l=-Cn.dot(Tr),c=Cn.lengthSq(),d=Math.abs(1-a*a);let h,p,u,g;if(d>0)if(h=a*l-o,p=a*o-l,g=s*d,h>=0)if(p>=-g)if(p<=g){const _=1/d;h*=_,p*=_,u=h*(h+a*p+2*o)+p*(a*h+p+2*l)+c}else p=s,h=Math.max(0,-(a*p+o)),u=-h*h+p*(p+2*l)+c;else p=-s,h=Math.max(0,-(a*p+o)),u=-h*h+p*(p+2*l)+c;else p<=-g?(h=Math.max(0,-(-a*s+o)),p=h>0?-s:Math.min(Math.max(-s,-l),s),u=-h*h+p*(p+2*l)+c):p<=g?(h=0,p=Math.min(Math.max(-s,-l),s),u=p*(p+2*l)+c):(h=Math.max(0,-(a*s+o)),p=h>0?s:Math.min(Math.max(-s,-l),s),u=-h*h+p*(p+2*l)+c);else p=a>0?-s:s,h=Math.max(0,-(a*p+o)),u=-h*h+p*(p+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(fa).addScaledVector(Tr,p),u}intersectSphere(e,t){fn.subVectors(e.center,this.origin);const n=fn.dot(this.direction),r=fn.dot(fn)-n*n,s=e.radius*e.radius;if(r>s)return null;const a=Math.sqrt(s-r),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,a,o,l;const c=1/this.direction.x,d=1/this.direction.y,h=1/this.direction.z,p=this.origin;return c>=0?(n=(e.min.x-p.x)*c,r=(e.max.x-p.x)*c):(n=(e.max.x-p.x)*c,r=(e.min.x-p.x)*c),d>=0?(s=(e.min.y-p.y)*d,a=(e.max.y-p.y)*d):(s=(e.max.y-p.y)*d,a=(e.min.y-p.y)*d),n>a||s>r||((s>n||isNaN(n))&&(n=s),(a<r||isNaN(r))&&(r=a),h>=0?(o=(e.min.z-p.z)*h,l=(e.max.z-p.z)*h):(o=(e.max.z-p.z)*h,l=(e.min.z-p.z)*h),n>l||o>r)||((o>n||n!==n)&&(n=o),(l<r||r!==r)&&(r=l),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,fn)!==null}intersectTriangle(e,t,n,r,s){pa.subVectors(t,e),wr.subVectors(n,e),ma.crossVectors(pa,wr);let a=this.direction.dot(ma),o;if(a>0){if(r)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Cn.subVectors(this.origin,e);const l=o*this.direction.dot(wr.crossVectors(Cn,wr));if(l<0)return null;const c=o*this.direction.dot(pa.cross(Cn));if(c<0||l+c>a)return null;const d=-o*Cn.dot(ma);return d<0?null:this.at(d/a,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class rt{constructor(e,t,n,r,s,a,o,l,c,d,h,p,u,g,_,m){rt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,l,c,d,h,p,u,g,_,m)}set(e,t,n,r,s,a,o,l,c,d,h,p,u,g,_,m){const f=this.elements;return f[0]=e,f[4]=t,f[8]=n,f[12]=r,f[1]=s,f[5]=a,f[9]=o,f[13]=l,f[2]=c,f[6]=d,f[10]=h,f[14]=p,f[3]=u,f[7]=g,f[11]=_,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new rt().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,r=1/vi.setFromMatrixColumn(e,0).length(),s=1/vi.setFromMatrixColumn(e,1).length(),a=1/vi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,r=e.y,s=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(r),c=Math.sin(r),d=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){const p=a*d,u=a*h,g=o*d,_=o*h;t[0]=l*d,t[4]=-l*h,t[8]=c,t[1]=u+g*c,t[5]=p-_*c,t[9]=-o*l,t[2]=_-p*c,t[6]=g+u*c,t[10]=a*l}else if(e.order==="YXZ"){const p=l*d,u=l*h,g=c*d,_=c*h;t[0]=p+_*o,t[4]=g*o-u,t[8]=a*c,t[1]=a*h,t[5]=a*d,t[9]=-o,t[2]=u*o-g,t[6]=_+p*o,t[10]=a*l}else if(e.order==="ZXY"){const p=l*d,u=l*h,g=c*d,_=c*h;t[0]=p-_*o,t[4]=-a*h,t[8]=g+u*o,t[1]=u+g*o,t[5]=a*d,t[9]=_-p*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){const p=a*d,u=a*h,g=o*d,_=o*h;t[0]=l*d,t[4]=g*c-u,t[8]=p*c+_,t[1]=l*h,t[5]=_*c+p,t[9]=u*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){const p=a*l,u=a*c,g=o*l,_=o*c;t[0]=l*d,t[4]=_-p*h,t[8]=g*h+u,t[1]=h,t[5]=a*d,t[9]=-o*d,t[2]=-c*d,t[6]=u*h+g,t[10]=p-_*h}else if(e.order==="XZY"){const p=a*l,u=a*c,g=o*l,_=o*c;t[0]=l*d,t[4]=-h,t[8]=c*d,t[1]=p*h+_,t[5]=a*d,t[9]=u*h-g,t[2]=g*h-u,t[6]=o*d,t[10]=_*h+p}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(cu,e,du)}lookAt(e,t,n){const r=this.elements;return Pt.subVectors(e,t),Pt.lengthSq()===0&&(Pt.z=1),Pt.normalize(),In.crossVectors(n,Pt),In.lengthSq()===0&&(Math.abs(n.z)===1?Pt.x+=1e-4:Pt.z+=1e-4,Pt.normalize(),In.crossVectors(n,Pt)),In.normalize(),Ar.crossVectors(Pt,In),r[0]=In.x,r[4]=Ar.x,r[8]=Pt.x,r[1]=In.y,r[5]=Ar.y,r[9]=Pt.y,r[2]=In.z,r[6]=Ar.z,r[10]=Pt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],d=n[1],h=n[5],p=n[9],u=n[13],g=n[2],_=n[6],m=n[10],f=n[14],E=n[3],M=n[7],S=n[11],R=n[15],w=r[0],C=r[4],D=r[8],b=r[12],y=r[1],I=r[5],W=r[9],z=r[13],N=r[2],q=r[6],G=r[10],ee=r[14],X=r[3],oe=r[7],fe=r[11],Se=r[15];return s[0]=a*w+o*y+l*N+c*X,s[4]=a*C+o*I+l*q+c*oe,s[8]=a*D+o*W+l*G+c*fe,s[12]=a*b+o*z+l*ee+c*Se,s[1]=d*w+h*y+p*N+u*X,s[5]=d*C+h*I+p*q+u*oe,s[9]=d*D+h*W+p*G+u*fe,s[13]=d*b+h*z+p*ee+u*Se,s[2]=g*w+_*y+m*N+f*X,s[6]=g*C+_*I+m*q+f*oe,s[10]=g*D+_*W+m*G+f*fe,s[14]=g*b+_*z+m*ee+f*Se,s[3]=E*w+M*y+S*N+R*X,s[7]=E*C+M*I+S*q+R*oe,s[11]=E*D+M*W+S*G+R*fe,s[15]=E*b+M*z+S*ee+R*Se,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],a=e[1],o=e[5],l=e[9],c=e[13],d=e[2],h=e[6],p=e[10],u=e[14],g=e[3],_=e[7],m=e[11],f=e[15];return g*(+s*l*h-r*c*h-s*o*p+n*c*p+r*o*u-n*l*u)+_*(+t*l*u-t*c*p+s*a*p-r*a*u+r*c*d-s*l*d)+m*(+t*c*h-t*o*u-s*a*h+n*a*u+s*o*d-n*c*d)+f*(-r*o*d-t*l*h+t*o*p+r*a*h-n*a*p+n*l*d)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],d=e[8],h=e[9],p=e[10],u=e[11],g=e[12],_=e[13],m=e[14],f=e[15],E=h*m*c-_*p*c+_*l*u-o*m*u-h*l*f+o*p*f,M=g*p*c-d*m*c-g*l*u+a*m*u+d*l*f-a*p*f,S=d*_*c-g*h*c+g*o*u-a*_*u-d*o*f+a*h*f,R=g*h*l-d*_*l-g*o*p+a*_*p+d*o*m-a*h*m,w=t*E+n*M+r*S+s*R;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const C=1/w;return e[0]=E*C,e[1]=(_*p*s-h*m*s-_*r*u+n*m*u+h*r*f-n*p*f)*C,e[2]=(o*m*s-_*l*s+_*r*c-n*m*c-o*r*f+n*l*f)*C,e[3]=(h*l*s-o*p*s-h*r*c+n*p*c+o*r*u-n*l*u)*C,e[4]=M*C,e[5]=(d*m*s-g*p*s+g*r*u-t*m*u-d*r*f+t*p*f)*C,e[6]=(g*l*s-a*m*s-g*r*c+t*m*c+a*r*f-t*l*f)*C,e[7]=(a*p*s-d*l*s+d*r*c-t*p*c-a*r*u+t*l*u)*C,e[8]=S*C,e[9]=(g*h*s-d*_*s-g*n*u+t*_*u+d*n*f-t*h*f)*C,e[10]=(a*_*s-g*o*s+g*n*c-t*_*c-a*n*f+t*o*f)*C,e[11]=(d*o*s-a*h*s-d*n*c+t*h*c+a*n*u-t*o*u)*C,e[12]=R*C,e[13]=(d*_*r-g*h*r+g*n*p-t*_*p-d*n*m+t*h*m)*C,e[14]=(g*o*r-a*_*r-g*n*l+t*_*l+a*n*m-t*o*m)*C,e[15]=(a*h*r-d*o*r+d*n*l-t*h*l-a*n*p+t*o*p)*C,this}scale(e){const t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),r=Math.sin(t),s=1-n,a=e.x,o=e.y,l=e.z,c=s*a,d=s*o;return this.set(c*a+n,c*o-r*l,c*l+r*o,0,c*o+r*l,d*o+n,d*l-r*a,0,c*l-r*o,d*l+r*a,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,a){return this.set(1,n,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){const r=this.elements,s=t._x,a=t._y,o=t._z,l=t._w,c=s+s,d=a+a,h=o+o,p=s*c,u=s*d,g=s*h,_=a*d,m=a*h,f=o*h,E=l*c,M=l*d,S=l*h,R=n.x,w=n.y,C=n.z;return r[0]=(1-(_+f))*R,r[1]=(u+S)*R,r[2]=(g-M)*R,r[3]=0,r[4]=(u-S)*w,r[5]=(1-(p+f))*w,r[6]=(m+E)*w,r[7]=0,r[8]=(g+M)*C,r[9]=(m-E)*C,r[10]=(1-(p+_))*C,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){const r=this.elements;let s=vi.set(r[0],r[1],r[2]).length();const a=vi.set(r[4],r[5],r[6]).length(),o=vi.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],Kt.copy(this);const c=1/s,d=1/a,h=1/o;return Kt.elements[0]*=c,Kt.elements[1]*=c,Kt.elements[2]*=c,Kt.elements[4]*=d,Kt.elements[5]*=d,Kt.elements[6]*=d,Kt.elements[8]*=h,Kt.elements[9]*=h,Kt.elements[10]*=h,t.setFromRotationMatrix(Kt),n.x=s,n.y=a,n.z=o,this}makePerspective(e,t,n,r,s,a,o=dn){const l=this.elements,c=2*s/(t-e),d=2*s/(n-r),h=(t+e)/(t-e),p=(n+r)/(n-r);let u,g;if(o===dn)u=-(a+s)/(a-s),g=-2*a*s/(a-s);else if(o===yr)u=-a/(a-s),g=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=d,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=u,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,r,s,a,o=dn){const l=this.elements,c=1/(t-e),d=1/(n-r),h=1/(a-s),p=(t+e)*c,u=(n+r)*d;let g,_;if(o===dn)g=(a+s)*h,_=-2*h;else if(o===yr)g=s*h,_=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-p,l[1]=0,l[5]=2*d,l[9]=0,l[13]=-u,l[2]=0,l[6]=0,l[10]=_,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const vi=new F,Kt=new rt,cu=new F(0,0,0),du=new F(1,1,1),In=new F,Ar=new F,Pt=new F,ll=new rt,cl=new $i;class nn{constructor(e=0,t=0,n=0,r=nn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const r=e.elements,s=r[0],a=r[4],o=r[8],l=r[1],c=r[5],d=r[9],h=r[2],p=r[6],u=r[10];switch(t){case"XYZ":this._y=Math.asin(Oe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-d,u),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(p,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Oe(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(o,u),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(Oe(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-h,u),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Oe(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(p,u),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Oe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,c),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(o,u));break;case"XZY":this._z=Math.asin(-Oe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(p,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-d,u),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return ll.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ll,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return cl.setFromEuler(this),this.setFromQuaternion(cl,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}nn.DEFAULT_ORDER="XYZ";class dl{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let uu=0;const ul=new F,yi=new $i,pn=new rt,Rr=new F,ji=new F,hu=new F,fu=new $i,hl=new F(1,0,0),fl=new F(0,1,0),pl=new F(0,0,1),ml={type:"added"},pu={type:"removed"},Si={type:"childadded",child:null},ga={type:"childremoved",child:null};class mt extends fi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:uu++}),this.uuid=Vi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=mt.DEFAULT_UP.clone();const e=new F,t=new nn,n=new $i,r=new F(1,1,1);function s(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new rt},normalMatrix:{value:new Pe}}),this.matrix=new rt,this.matrixWorld=new rt,this.matrixAutoUpdate=mt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=mt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new dl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return yi.setFromAxisAngle(e,t),this.quaternion.multiply(yi),this}rotateOnWorldAxis(e,t){return yi.setFromAxisAngle(e,t),this.quaternion.premultiply(yi),this}rotateX(e){return this.rotateOnAxis(hl,e)}rotateY(e){return this.rotateOnAxis(fl,e)}rotateZ(e){return this.rotateOnAxis(pl,e)}translateOnAxis(e,t){return ul.copy(e).applyQuaternion(this.quaternion),this.position.add(ul.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(hl,e)}translateY(e){return this.translateOnAxis(fl,e)}translateZ(e){return this.translateOnAxis(pl,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(pn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Rr.copy(e):Rr.set(e,t,n);const r=this.parent;this.updateWorldMatrix(!0,!1),ji.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?pn.lookAt(ji,Rr,this.up):pn.lookAt(Rr,ji,this.up),this.quaternion.setFromRotationMatrix(pn),r&&(pn.extractRotation(r.matrixWorld),yi.setFromRotationMatrix(pn),this.quaternion.premultiply(yi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ml),Si.child=e,this.dispatchEvent(Si),Si.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(pu),ga.child=e,this.dispatchEvent(ga),ga.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),pn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),pn.multiply(e.parent.matrixWorld)),e.applyMatrix4(pn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ml),Si.child=e,this.dispatchEvent(Si),Si.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){const a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ji,e,hu),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ji,fu,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,d=l.length;c<d;c++){const h=l[c];s(e.shapes,h)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(e.materials,this.material[l]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];r.animations.push(s(e.animations,l))}}if(t){const o=a(e.geometries),l=a(e.materials),c=a(e.textures),d=a(e.images),h=a(e.shapes),p=a(e.skeletons),u=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),d.length>0&&(n.images=d),h.length>0&&(n.shapes=h),p.length>0&&(n.skeletons=p),u.length>0&&(n.animations=u),g.length>0&&(n.nodes=g)}return n.object=r,n;function a(o){const l=[];for(const c in o){const d=o[c];delete d.metadata,l.push(d)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const r=e.children[n];this.add(r.clone())}return this}}mt.DEFAULT_UP=new F(0,1,0),mt.DEFAULT_MATRIX_AUTO_UPDATE=!0,mt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const jt=new F,mn=new F,_a=new F,gn=new F,Mi=new F,bi=new F,gl=new F,xa=new F,va=new F,ya=new F,Sa=new at,Ma=new at,ba=new at;class Zt{constructor(e=new F,t=new F,n=new F){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),jt.subVectors(e,t),r.cross(jt);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){jt.subVectors(r,t),mn.subVectors(n,t),_a.subVectors(e,t);const a=jt.dot(jt),o=jt.dot(mn),l=jt.dot(_a),c=mn.dot(mn),d=mn.dot(_a),h=a*c-o*o;if(h===0)return s.set(0,0,0),null;const p=1/h,u=(c*l-o*d)*p,g=(a*d-o*l)*p;return s.set(1-u-g,g,u)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,gn)===null?!1:gn.x>=0&&gn.y>=0&&gn.x+gn.y<=1}static getInterpolation(e,t,n,r,s,a,o,l){return this.getBarycoord(e,t,n,r,gn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,gn.x),l.addScaledVector(a,gn.y),l.addScaledVector(o,gn.z),l)}static getInterpolatedAttribute(e,t,n,r,s,a){return Sa.setScalar(0),Ma.setScalar(0),ba.setScalar(0),Sa.fromBufferAttribute(e,t),Ma.fromBufferAttribute(e,n),ba.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Sa,s.x),a.addScaledVector(Ma,s.y),a.addScaledVector(ba,s.z),a}static isFrontFacing(e,t,n,r){return jt.subVectors(n,t),mn.subVectors(e,t),jt.cross(mn).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return jt.subVectors(this.c,this.b),mn.subVectors(this.a,this.b),jt.cross(mn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(.3333333333333333)}getNormal(e){return Zt.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Zt.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return Zt.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return Zt.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Zt.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,r=this.b,s=this.c;let a,o;Mi.subVectors(r,n),bi.subVectors(s,n),xa.subVectors(e,n);const l=Mi.dot(xa),c=bi.dot(xa);if(l<=0&&c<=0)return t.copy(n);va.subVectors(e,r);const d=Mi.dot(va),h=bi.dot(va);if(d>=0&&h<=d)return t.copy(r);const p=l*h-d*c;if(p<=0&&l>=0&&d<=0)return a=l/(l-d),t.copy(n).addScaledVector(Mi,a);ya.subVectors(e,s);const u=Mi.dot(ya),g=bi.dot(ya);if(g>=0&&u<=g)return t.copy(s);const _=u*c-l*g;if(_<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(n).addScaledVector(bi,o);const m=d*g-u*h;if(m<=0&&h-d>=0&&u-g>=0)return gl.subVectors(s,r),o=(h-d)/(h-d+(u-g)),t.copy(r).addScaledVector(gl,o);const f=1/(m+_+p);return a=_*f,o=p*f,t.copy(n).addScaledVector(Mi,a).addScaledVector(bi,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const _l={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Pn={h:0,s:0,l:0},Cr={h:0,s:0,l:0};function Ea(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<.16666666666666666?i+(e-i)*6*t:t<.5?e:t<.6666666666666666?i+(e-i)*6*(.6666666666666666-t):i}class Ne{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=_t){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Xe.toWorkingColorSpace(this,t),this}setRGB(e,t,n,r=Xe.workingColorSpace){return this.r=e,this.g=t,this.b=n,Xe.toWorkingColorSpace(this,r),this}setHSL(e,t,n,r=Xe.workingColorSpace){if(e=Zd(e,1),t=Oe(t,0,1),n=Oe(n,0,1),t===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+t):n+t-n*t,a=2*n-s;this.r=Ea(a,s,e+.3333333333333333),this.g=Ea(a,s,e),this.b=Ea(a,s,e-.3333333333333333)}return Xe.toWorkingColorSpace(this,r),this}setStyle(e,t=_t){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=_t){const n=_l[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=un(e.r),this.g=un(e.g),this.b=un(e.b),this}copyLinearToSRGB(e){return this.r=pi(e.r),this.g=pi(e.g),this.b=pi(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=_t){return Xe.fromWorkingColorSpace(St.copy(this),e),Math.round(Oe(St.r*255,0,255))*65536+Math.round(Oe(St.g*255,0,255))*256+Math.round(Oe(St.b*255,0,255))}getHexString(e=_t){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Xe.workingColorSpace){Xe.fromWorkingColorSpace(St.copy(this),t);const n=St.r,r=St.g,s=St.b,a=Math.max(n,r,s),o=Math.min(n,r,s);let l,c;const d=(o+a)/2;if(o===a)l=0,c=0;else{const h=a-o;switch(c=d<=.5?h/(a+o):h/(2-a-o),a){case n:l=(r-s)/h+(r<s?6:0);break;case r:l=(s-n)/h+2;break;case s:l=(n-r)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=d,e}getRGB(e,t=Xe.workingColorSpace){return Xe.fromWorkingColorSpace(St.copy(this),t),e.r=St.r,e.g=St.g,e.b=St.b,e}getStyle(e=_t){Xe.fromWorkingColorSpace(St.copy(this),e);const t=St.r,n=St.g,r=St.b;return e!==_t?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(Pn),this.setHSL(Pn.h+e,Pn.s+t,Pn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Pn),e.getHSL(Cr);const n=aa(Pn.h,Cr.h,t),r=aa(Pn.s,Cr.s,t),s=aa(Pn.l,Cr.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const St=new Ne;Ne.NAMES=_l;let mu=0;class Ei extends fi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:mu++}),this.uuid=Vi(),this.name="",this.type="Material",this.blending=ri,this.side=Mn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=hs,this.blendDst=fs,this.blendEquation=On,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ne(0,0,0),this.blendAlpha=0,this.depthFunc=si,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Zo,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=hi,this.stencilZFail=hi,this.stencilZPass=hi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ri&&(n.blending=this.blending),this.side!==Mn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==hs&&(n.blendSrc=this.blendSrc),this.blendDst!==fs&&(n.blendDst=this.blendDst),this.blendEquation!==On&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==si&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Zo&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==hi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==hi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==hi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){const a=[];for(const o in s){const l=s[o];delete l.metadata,a.push(l)}return a}if(t){const s=r(e.textures),a=r(e.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Ir extends Ei{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ne(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new nn,this.combine=Oo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const dt=new F,Pr=new We;let gu=0;class Jt{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:gu++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Qo,this.updateRanges=[],this.gpuType=cn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Pr.fromBufferAttribute(this,t),Pr.applyMatrix3(e),this.setXY(t,Pr.x,Pr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)dt.fromBufferAttribute(this,t),dt.applyMatrix3(e),this.setXYZ(t,dt.x,dt.y,dt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)dt.fromBufferAttribute(this,t),dt.applyMatrix4(e),this.setXYZ(t,dt.x,dt.y,dt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)dt.fromBufferAttribute(this,t),dt.applyNormalMatrix(e),this.setXYZ(t,dt.x,dt.y,dt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)dt.fromBufferAttribute(this,t),dt.transformDirection(e),this.setXYZ(t,dt.x,dt.y,dt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Wi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Rt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Wi(t,this.array)),t}setX(e,t){return this.normalized&&(t=Rt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Wi(t,this.array)),t}setY(e,t){return this.normalized&&(t=Rt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Wi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Rt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Wi(t,this.array)),t}setW(e,t){return this.normalized&&(t=Rt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Rt(t,this.array),n=Rt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=Rt(t,this.array),n=Rt(n,this.array),r=Rt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=Rt(t,this.array),n=Rt(n,this.array),r=Rt(r,this.array),s=Rt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Qo&&(e.usage=this.usage),e}}class xl extends Jt{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class vl extends Jt{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class Mt extends Jt{constructor(e,t,n){super(new Float32Array(e),t,n)}}let _u=0;const Ft=new rt,Ta=new mt,Ti=new F,Lt=new qi,Zi=new qi,gt=new F;class Ot extends fi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:_u++}),this.uuid=Vi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(tl(e)?vl:xl)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new Pe().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Ft.makeRotationFromQuaternion(e),this.applyMatrix4(Ft),this}rotateX(e){return Ft.makeRotationX(e),this.applyMatrix4(Ft),this}rotateY(e){return Ft.makeRotationY(e),this.applyMatrix4(Ft),this}rotateZ(e){return Ft.makeRotationZ(e),this.applyMatrix4(Ft),this}translate(e,t,n){return Ft.makeTranslation(e,t,n),this.applyMatrix4(Ft),this}scale(e,t,n){return Ft.makeScale(e,t,n),this.applyMatrix4(Ft),this}lookAt(e){return Ta.lookAt(e),Ta.updateMatrix(),this.applyMatrix4(Ta.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ti).negate(),this.translate(Ti.x,Ti.y,Ti.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let r=0,s=e.length;r<s;r++){const a=e[r];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Mt(n,3))}else{const n=Math.min(e.length,t.count);for(let r=0;r<n;r++){const s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new qi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){const s=t[n];Lt.setFromBufferAttribute(s),this.morphTargetsRelative?(gt.addVectors(this.boundingBox.min,Lt.min),this.boundingBox.expandByPoint(gt),gt.addVectors(this.boundingBox.max,Lt.max),this.boundingBox.expandByPoint(gt)):(this.boundingBox.expandByPoint(Lt.min),this.boundingBox.expandByPoint(Lt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Er);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(e){const n=this.boundingSphere.center;if(Lt.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){const o=t[s];Zi.setFromBufferAttribute(o),this.morphTargetsRelative?(gt.addVectors(Lt.min,Zi.min),Lt.expandByPoint(gt),gt.addVectors(Lt.max,Zi.max),Lt.expandByPoint(gt)):(Lt.expandByPoint(Zi.min),Lt.expandByPoint(Zi.max))}Lt.getCenter(n);let r=0;for(let s=0,a=e.count;s<a;s++)gt.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(gt));if(t)for(let s=0,a=t.length;s<a;s++){const o=t[s],l=this.morphTargetsRelative;for(let c=0,d=o.count;c<d;c++)gt.fromBufferAttribute(o,c),l&&(Ti.fromBufferAttribute(e,c),gt.add(Ti)),r=Math.max(r,n.distanceToSquared(gt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Jt(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let D=0;D<n.count;D++)o[D]=new F,l[D]=new F;const c=new F,d=new F,h=new F,p=new We,u=new We,g=new We,_=new F,m=new F;function f(D,b,y){c.fromBufferAttribute(n,D),d.fromBufferAttribute(n,b),h.fromBufferAttribute(n,y),p.fromBufferAttribute(s,D),u.fromBufferAttribute(s,b),g.fromBufferAttribute(s,y),d.sub(c),h.sub(c),u.sub(p),g.sub(p);const I=1/(u.x*g.y-g.x*u.y);isFinite(I)&&(_.copy(d).multiplyScalar(g.y).addScaledVector(h,-u.y).multiplyScalar(I),m.copy(h).multiplyScalar(u.x).addScaledVector(d,-g.x).multiplyScalar(I),o[D].add(_),o[b].add(_),o[y].add(_),l[D].add(m),l[b].add(m),l[y].add(m))}let E=this.groups;E.length===0&&(E=[{start:0,count:e.count}]);for(let D=0,b=E.length;D<b;++D){const y=E[D],I=y.start,W=y.count;for(let z=I,N=I+W;z<N;z+=3)f(e.getX(z+0),e.getX(z+1),e.getX(z+2))}const M=new F,S=new F,R=new F,w=new F;function C(D){R.fromBufferAttribute(r,D),w.copy(R);const b=o[D];M.copy(b),M.sub(R.multiplyScalar(R.dot(b))).normalize(),S.crossVectors(w,b);const I=S.dot(l[D])<0?-1:1;a.setXYZW(D,M.x,M.y,M.z,I)}for(let D=0,b=E.length;D<b;++D){const y=E[D],I=y.start,W=y.count;for(let z=I,N=I+W;z<N;z+=3)C(e.getX(z+0)),C(e.getX(z+1)),C(e.getX(z+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Jt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let p=0,u=n.count;p<u;p++)n.setXYZ(p,0,0,0);const r=new F,s=new F,a=new F,o=new F,l=new F,c=new F,d=new F,h=new F;if(e)for(let p=0,u=e.count;p<u;p+=3){const g=e.getX(p+0),_=e.getX(p+1),m=e.getX(p+2);r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,_),a.fromBufferAttribute(t,m),d.subVectors(a,s),h.subVectors(r,s),d.cross(h),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,m),o.add(d),l.add(d),c.add(d),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let p=0,u=t.count;p<u;p+=3)r.fromBufferAttribute(t,p+0),s.fromBufferAttribute(t,p+1),a.fromBufferAttribute(t,p+2),d.subVectors(a,s),h.subVectors(r,s),d.cross(h),n.setXYZ(p+0,d.x,d.y,d.z),n.setXYZ(p+1,d.x,d.y,d.z),n.setXYZ(p+2,d.x,d.y,d.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)gt.fromBufferAttribute(e,t),gt.normalize(),e.setXYZ(t,gt.x,gt.y,gt.z)}toNonIndexed(){function e(o,l){const c=o.array,d=o.itemSize,h=o.normalized,p=new c.constructor(l.length*d);let u=0,g=0;for(let _=0,m=l.length;_<m;_++){o.isInterleavedBufferAttribute?u=l[_]*o.data.stride+o.offset:u=l[_]*d;for(let f=0;f<d;f++)p[g++]=c[u++]}return new Jt(p,d,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Ot,n=this.index.array,r=this.attributes;for(const o in r){const l=r[o],c=e(l,n);t.setAttribute(o,c)}const s=this.morphAttributes;for(const o in s){const l=[],c=s[o];for(let d=0,h=c.length;d<h;d++){const p=c[d],u=e(p,n);l.push(u)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const c=n[l];e.data.attributes[l]=c.toJSON(e.data)}const r={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],d=[];for(let h=0,p=c.length;h<p;h++){const u=c[h];d.push(u.toJSON(e.data))}d.length>0&&(r[l]=d,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone(t));const r=e.attributes;for(const c in r){const d=r[c];this.setAttribute(c,d.clone(t))}const s=e.morphAttributes;for(const c in s){const d=[],h=s[c];for(let p=0,u=h.length;p<u;p++)d.push(h[p].clone(t));this.morphAttributes[c]=d}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let c=0,d=a.length;c<d;c++){const h=a[c];this.addGroup(h.start,h.count,h.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const yl=new rt,Wn=new ol,Lr=new Er,Sl=new F,Dr=new F,Ur=new F,Nr=new F,wa=new F,Fr=new F,Ml=new F,Or=new F;class bt extends mt{constructor(e=new Ot,t=new Ir){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){const n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);const o=this.morphTargetInfluences;if(s&&o){Fr.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const d=o[l],h=s[l];d!==0&&(wa.fromBufferAttribute(h,e),a?Fr.addScaledVector(wa,d):Fr.addScaledVector(wa.sub(t),d))}t.add(Fr)}return t}raycast(e,t){const n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Lr.copy(n.boundingSphere),Lr.applyMatrix4(s),Wn.copy(e.ray).recast(e.near),!(Lr.containsPoint(Wn.origin)===!1&&(Wn.intersectSphere(Lr,Sl)===null||Wn.origin.distanceToSquared(Sl)>(e.far-e.near)**2))&&(yl.copy(s).invert(),Wn.copy(e.ray).applyMatrix4(yl),!(n.boundingBox!==null&&Wn.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Wn)))}_computeIntersections(e,t,n){let r;const s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,d=s.attributes.uv1,h=s.attributes.normal,p=s.groups,u=s.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,_=p.length;g<_;g++){const m=p[g],f=a[m.materialIndex],E=Math.max(m.start,u.start),M=Math.min(o.count,Math.min(m.start+m.count,u.start+u.count));for(let S=E,R=M;S<R;S+=3){const w=o.getX(S),C=o.getX(S+1),D=o.getX(S+2);r=Br(this,f,e,n,c,d,h,w,C,D),r&&(r.faceIndex=Math.floor(S/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{const g=Math.max(0,u.start),_=Math.min(o.count,u.start+u.count);for(let m=g,f=_;m<f;m+=3){const E=o.getX(m),M=o.getX(m+1),S=o.getX(m+2);r=Br(this,a,e,n,c,d,h,E,M,S),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,_=p.length;g<_;g++){const m=p[g],f=a[m.materialIndex],E=Math.max(m.start,u.start),M=Math.min(l.count,Math.min(m.start+m.count,u.start+u.count));for(let S=E,R=M;S<R;S+=3){const w=S,C=S+1,D=S+2;r=Br(this,f,e,n,c,d,h,w,C,D),r&&(r.faceIndex=Math.floor(S/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{const g=Math.max(0,u.start),_=Math.min(l.count,u.start+u.count);for(let m=g,f=_;m<f;m+=3){const E=m,M=m+1,S=m+2;r=Br(this,a,e,n,c,d,h,E,M,S),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}}function xu(i,e,t,n,r,s,a,o){let l;if(e.side===At?l=n.intersectTriangle(a,s,r,!0,o):l=n.intersectTriangle(r,s,a,e.side===Mn,o),l===null)return null;Or.copy(o),Or.applyMatrix4(i.matrixWorld);const c=t.ray.origin.distanceTo(Or);return c<t.near||c>t.far?null:{distance:c,point:Or.clone(),object:i}}function Br(i,e,t,n,r,s,a,o,l,c){i.getVertexPosition(o,Dr),i.getVertexPosition(l,Ur),i.getVertexPosition(c,Nr);const d=xu(i,e,t,n,Dr,Ur,Nr,Ml);if(d){const h=new F;Zt.getBarycoord(Ml,Dr,Ur,Nr,h),r&&(d.uv=Zt.getInterpolatedAttribute(r,o,l,c,h,new We)),s&&(d.uv1=Zt.getInterpolatedAttribute(s,o,l,c,h,new We)),a&&(d.normal=Zt.getInterpolatedAttribute(a,o,l,c,h,new F),d.normal.dot(n.direction)>0&&d.normal.multiplyScalar(-1));const p={a:o,b:l,c,normal:new F,materialIndex:0};Zt.getNormal(Dr,Ur,Nr,p.normal),d.face=p,d.barycoord=h}return d}class Ji extends Ot{constructor(e=1,t=1,n=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:a};const o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);const l=[],c=[],d=[],h=[];let p=0,u=0;g("z","y","x",-1,-1,n,t,e,a,s,0),g("z","y","x",1,-1,n,t,-e,a,s,1),g("x","z","y",1,1,e,n,t,r,a,2),g("x","z","y",1,-1,e,n,-t,r,a,3),g("x","y","z",1,-1,e,t,n,r,s,4),g("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(l),this.setAttribute("position",new Mt(c,3)),this.setAttribute("normal",new Mt(d,3)),this.setAttribute("uv",new Mt(h,2));function g(_,m,f,E,M,S,R,w,C,D,b){const y=S/C,I=R/D,W=S/2,z=R/2,N=w/2,q=C+1,G=D+1;let ee=0,X=0;const oe=new F;for(let fe=0;fe<G;fe++){const Se=fe*I-z;for(let Fe=0;Fe<q;Fe++){const Qe=Fe*y-W;oe[_]=Qe*E,oe[m]=Se*M,oe[f]=N,c.push(oe.x,oe.y,oe.z),oe[_]=0,oe[m]=0,oe[f]=w>0?1:-1,d.push(oe.x,oe.y,oe.z),h.push(Fe/C),h.push(1-fe/D),ee+=1}}for(let fe=0;fe<D;fe++)for(let Se=0;Se<C;Se++){const Fe=p+Se+q*fe,Qe=p+Se+q*(fe+1),K=p+(Se+1)+q*(fe+1),ie=p+(Se+1)+q*fe;l.push(Fe,Qe,ie),l.push(Qe,K,ie),X+=6}o.addGroup(u,X,b),u+=X,p+=ee}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ji(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function wi(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const r=i[t][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone():Array.isArray(r)?e[t][n]=r.slice():e[t][n]=r}}return e}function Tt(i){const e={};for(let t=0;t<i.length;t++){const n=wi(i[t]);for(const r in n)e[r]=n[r]}return e}function vu(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function bl(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Xe.workingColorSpace}const yu={clone:wi,merge:Tt};var Su=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Mu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ln extends Ei{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Su,this.fragmentShader=Mu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=wi(e.uniforms),this.uniformsGroups=vu(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class El extends mt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new rt,this.projectionMatrix=new rt,this.projectionMatrixInverse=new rt,this.coordinateSystem=dn}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Dn=new F,Tl=new We,wl=new We;class Bt extends El{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=sa*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(ra*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return sa*2*Math.atan(Math.tan(ra*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Dn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Dn.x,Dn.y).multiplyScalar(-e/Dn.z),Dn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Dn.x,Dn.y).multiplyScalar(-e/Dn.z)}getViewSize(e,t){return this.getViewBounds(e,Tl,wl),t.subVectors(wl,Tl)}setViewOffset(e,t,n,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(ra*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*r/l,t-=a.offsetY*n/c,r*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Ai=-90,Ri=1;class bu extends mt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new Bt(Ai,Ri,e,t);r.layers=this.layers,this.add(r);const s=new Bt(Ai,Ri,e,t);s.layers=this.layers,this.add(s);const a=new Bt(Ai,Ri,e,t);a.layers=this.layers,this.add(a);const o=new Bt(Ai,Ri,e,t);o.layers=this.layers,this.add(o);const l=new Bt(Ai,Ri,e,t);l.layers=this.layers,this.add(l);const c=new Bt(Ai,Ri,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,r,s,a,o,l]=t;for(const c of t)this.remove(c);if(e===dn)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===yr)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,a,o,l,c,d]=this.children,h=e.getRenderTarget(),p=e.getActiveCubeFace(),u=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,r),e.render(t,s),e.setRenderTarget(n,1,r),e.render(t,a),e.setRenderTarget(n,2,r),e.render(t,o),e.setRenderTarget(n,3,r),e.render(t,l),e.setRenderTarget(n,4,r),e.render(t,c),n.texture.generateMipmaps=_,e.setRenderTarget(n,5,r),e.render(t,d),e.setRenderTarget(h,p,u),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class Al extends yt{constructor(e,t,n,r,s,a,o,l,c,d){e=e!==void 0?e:[],t=t!==void 0?t:ai,super(e,t,n,r,s,a,o,l,c,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Eu extends Hn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Al(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:$t}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new Ji(5,5,5),s=new Ln({name:"CubemapFromEquirect",uniforms:wi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:At,blending:bn});s.uniforms.tEquirect.value=t;const a=new bt(r,s),o=t.minFilter;return t.minFilter===Tn&&(t.minFilter=$t),new bu(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,r){const s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,r);e.setRenderTarget(s)}}class Xn extends mt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Tu={type:"move"};class Aa{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Xn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Xn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Xn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(const _ of e.hand.values()){const m=t.getJointPose(_,n),f=this._getHandJoint(c,_);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}const d=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],p=d.position.distanceTo(h.position),u=.02,g=.005;c.inputState.pinching&&p>u+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&p<=u-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Tu)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new Xn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}class Ra{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ne(e),this.density=t}clone(){return new Ra(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class wu extends mt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new nn,this.environmentIntensity=1,this.environmentRotation=new nn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}const Ca=new F,Au=new F,Ru=new Pe;class $n{constructor(e=new F(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const r=Ca.subVectors(n,t).cross(Au.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(Ca),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||Ru.getNormalMatrix(e),r=this.coplanarPoint(Ca).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const qn=new Er,kr=new F;class Ia{constructor(e=new $n,t=new $n,n=new $n,r=new $n,s=new $n,a=new $n){this.planes=[e,t,n,r,s,a]}set(e,t,n,r,s,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=dn){const n=this.planes,r=e.elements,s=r[0],a=r[1],o=r[2],l=r[3],c=r[4],d=r[5],h=r[6],p=r[7],u=r[8],g=r[9],_=r[10],m=r[11],f=r[12],E=r[13],M=r[14],S=r[15];if(n[0].setComponents(l-s,p-c,m-u,S-f).normalize(),n[1].setComponents(l+s,p+c,m+u,S+f).normalize(),n[2].setComponents(l+a,p+d,m+g,S+E).normalize(),n[3].setComponents(l-a,p-d,m-g,S-E).normalize(),n[4].setComponents(l-o,p-h,m-_,S-M).normalize(),t===dn)n[5].setComponents(l+o,p+h,m+_,S+M).normalize();else if(t===yr)n[5].setComponents(o,h,_,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),qn.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),qn.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(qn)}intersectsSprite(e){return qn.center.set(0,0,0),qn.radius=.7071067811865476,qn.applyMatrix4(e.matrixWorld),this.intersectsSphere(qn)}intersectsSphere(e){const t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const r=t[n];if(kr.x=r.normal.x>0?e.max.x:e.min.x,kr.y=r.normal.y>0?e.max.y:e.min.y,kr.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(kr)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Rl extends Ei{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ne(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Cl=new rt,Pa=new ol,zr=new Er,Hr=new F;class Cu extends mt{constructor(e=new Ot,t=new Rl){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),zr.copy(n.boundingSphere),zr.applyMatrix4(r),zr.radius+=s,e.ray.intersectsSphere(zr)===!1)return;Cl.copy(r).invert(),Pa.copy(e.ray).applyMatrix4(Cl);const o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,h=n.attributes.position;if(c!==null){const p=Math.max(0,a.start),u=Math.min(c.count,a.start+a.count);for(let g=p,_=u;g<_;g++){const m=c.getX(g);Hr.fromBufferAttribute(h,m),Il(Hr,m,l,r,e,t,this)}}else{const p=Math.max(0,a.start),u=Math.min(h.count,a.start+a.count);for(let g=p,_=u;g<_;g++)Hr.fromBufferAttribute(h,g),Il(Hr,g,l,r,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function Il(i,e,t,n,r,s,a){const o=Pa.distanceSqToPoint(i);if(o<t){const l=new F;Pa.closestPointToPoint(i,l),l.applyMatrix4(n);const c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;s.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}class Pl extends yt{constructor(e,t,n,r,s,a,o,l,c){super(e,t,n,r,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Ll extends yt{constructor(e,t,n,r,s,a,o,l,c,d=ci){if(d!==ci&&d!==di)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&d===ci&&(n=kn),n===void 0&&d===di&&(n=li),super(null,r,s,a,o,l,d,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:Xt,this.minFilter=l!==void 0?l:Xt,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new la(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class Gr extends Ot{constructor(e=1,t=1,n=1,r=32,s=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};const c=this;r=Math.floor(r),s=Math.floor(s);const d=[],h=[],p=[],u=[];let g=0;const _=[],m=n/2;let f=0;E(),a===!1&&(e>0&&M(!0),t>0&&M(!1)),this.setIndex(d),this.setAttribute("position",new Mt(h,3)),this.setAttribute("normal",new Mt(p,3)),this.setAttribute("uv",new Mt(u,2));function E(){const S=new F,R=new F;let w=0;const C=(t-e)/n;for(let D=0;D<=s;D++){const b=[],y=D/s,I=y*(t-e)+e;for(let W=0;W<=r;W++){const z=W/r,N=z*l+o,q=Math.sin(N),G=Math.cos(N);R.x=I*q,R.y=-y*n+m,R.z=I*G,h.push(R.x,R.y,R.z),S.set(q,C,G).normalize(),p.push(S.x,S.y,S.z),u.push(z,1-y),b.push(g++)}_.push(b)}for(let D=0;D<r;D++)for(let b=0;b<s;b++){const y=_[b][D],I=_[b+1][D],W=_[b+1][D+1],z=_[b][D+1];(e>0||b!==0)&&(d.push(y,I,z),w+=3),(t>0||b!==s-1)&&(d.push(I,W,z),w+=3)}c.addGroup(f,w,0),f+=w}function M(S){const R=g,w=new We,C=new F;let D=0;const b=S===!0?e:t,y=S===!0?1:-1;for(let W=1;W<=r;W++)h.push(0,m*y,0),p.push(0,y,0),u.push(.5,.5),g++;const I=g;for(let W=0;W<=r;W++){const N=W/r*l+o,q=Math.cos(N),G=Math.sin(N);C.x=b*G,C.y=m*y,C.z=b*q,h.push(C.x,C.y,C.z),p.push(0,y,0),w.x=q*.5+.5,w.y=G*.5*y+.5,u.push(w.x,w.y),g++}for(let W=0;W<r;W++){const z=R+W,N=I+W;S===!0?d.push(N,N+1,z):d.push(N+1,N,z),D+=3}c.addGroup(f,D,S===!0?1:2),f+=D}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Gr(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Ci extends Ot{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};const s=e/2,a=t/2,o=Math.floor(n),l=Math.floor(r),c=o+1,d=l+1,h=e/o,p=t/l,u=[],g=[],_=[],m=[];for(let f=0;f<d;f++){const E=f*p-a;for(let M=0;M<c;M++){const S=M*h-s;g.push(S,-E,0),_.push(0,0,1),m.push(M/o),m.push(1-f/l)}}for(let f=0;f<l;f++)for(let E=0;E<o;E++){const M=E+c*f,S=E+c*(f+1),R=E+1+c*(f+1),w=E+1+c*f;u.push(M,S,w),u.push(S,R,w)}this.setIndex(u),this.setAttribute("position",new Mt(g,3)),this.setAttribute("normal",new Mt(_,3)),this.setAttribute("uv",new Mt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ci(e.width,e.height,e.widthSegments,e.heightSegments)}}class La extends Ot{constructor(e=.5,t=1,n=32,r=1,s=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:s,thetaLength:a},n=Math.max(3,n),r=Math.max(1,r);const o=[],l=[],c=[],d=[];let h=e;const p=(t-e)/r,u=new F,g=new We;for(let _=0;_<=r;_++){for(let m=0;m<=n;m++){const f=s+m/n*a;u.x=h*Math.cos(f),u.y=h*Math.sin(f),l.push(u.x,u.y,u.z),c.push(0,0,1),g.x=(u.x/t+1)/2,g.y=(u.y/t+1)/2,d.push(g.x,g.y)}h+=p}for(let _=0;_<r;_++){const m=_*(n+1);for(let f=0;f<n;f++){const E=f+m,M=E,S=E+n+1,R=E+n+2,w=E+1;o.push(M,S,w),o.push(S,R,w)}}this.setIndex(o),this.setAttribute("position",new Mt(l,3)),this.setAttribute("normal",new Mt(c,3)),this.setAttribute("uv",new Mt(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new La(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class Da extends Ot{constructor(e=1,t=.4,n=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:s},n=Math.floor(n),r=Math.floor(r);const a=[],o=[],l=[],c=[],d=new F,h=new F,p=new F;for(let u=0;u<=n;u++)for(let g=0;g<=r;g++){const _=g/r*s,m=u/n*Math.PI*2;h.x=(e+t*Math.cos(m))*Math.cos(_),h.y=(e+t*Math.cos(m))*Math.sin(_),h.z=t*Math.sin(m),o.push(h.x,h.y,h.z),d.x=e*Math.cos(_),d.y=e*Math.sin(_),p.subVectors(h,d).normalize(),l.push(p.x,p.y,p.z),c.push(g/r),c.push(u/n)}for(let u=1;u<=n;u++)for(let g=1;g<=r;g++){const _=(r+1)*u+g-1,m=(r+1)*(u-1)+g-1,f=(r+1)*(u-1)+g,E=(r+1)*u+g;a.push(_,m,E),a.push(m,f,E)}this.setIndex(a),this.setAttribute("position",new Mt(o,3)),this.setAttribute("normal",new Mt(l,3)),this.setAttribute("uv",new Mt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Da(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class Vr extends Ei{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ne(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ne(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=jo,this.normalScale=new We(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new nn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Iu extends Ei{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Hd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Pu extends Ei{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const Dl={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};class Lu{constructor(e,t,n){const r=this;let s=!1,a=0,o=0,l;const c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(d){o++,s===!1&&r.onStart!==void 0&&r.onStart(d,a,o),s=!0},this.itemEnd=function(d){a++,r.onProgress!==void 0&&r.onProgress(d,a,o),a===o&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(d){r.onError!==void 0&&r.onError(d)},this.resolveURL=function(d){return l?l(d):d},this.setURLModifier=function(d){return l=d,this},this.addHandler=function(d,h){return c.push(d,h),this},this.removeHandler=function(d){const h=c.indexOf(d);return h!==-1&&c.splice(h,2),this},this.getHandler=function(d){for(let h=0,p=c.length;h<p;h+=2){const u=c[h],g=c[h+1];if(u.global&&(u.lastIndex=0),u.test(d))return g}return null}}}const Du=new Lu;class Ua{constructor(e){this.manager=e!==void 0?e:Du,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const n=this;return new Promise(function(r,s){n.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}}Ua.DEFAULT_MATERIAL_NAME="__DEFAULT";class Uu extends Ua{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=this,a=Dl.get(e);if(a!==void 0)return s.manager.itemStart(e),setTimeout(function(){t&&t(a),s.manager.itemEnd(e)},0),a;const o=Xi("img");function l(){d(),Dl.add(e,this),t&&t(this),s.manager.itemEnd(e)}function c(h){d(),r&&r(h),s.manager.itemError(e),s.manager.itemEnd(e)}function d(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),s.manager.itemStart(e),o.src=e,o}}class Ul extends Ua{constructor(e){super(e)}load(e,t,n,r){const s=new yt,a=new Uu(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){s.image=o,s.needsUpdate=!0,t!==void 0&&t(s)},n,r),s}}class Nl extends mt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ne(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class Nu extends Nl{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(mt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ne(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const Na=new rt,Fl=new F,Ol=new F;class Fu{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new We(512,512),this.map=null,this.mapPass=null,this.matrix=new rt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ia,this._frameExtents=new We(1,1),this._viewportCount=1,this._viewports=[new at(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;Fl.setFromMatrixPosition(e.matrixWorld),t.position.copy(Fl),Ol.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Ol),t.updateMatrixWorld(),Na.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Na),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Na)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class Bl extends El{constructor(e=-1,t=1,n=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=n-e,a=n+e,o=r+t,l=r-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=d*this.view.offsetY,l=o-d*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class Ou extends Fu{constructor(){super(new Bl(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class kl extends Nl{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(mt.DEFAULT_UP),this.updateMatrix(),this.target=new mt,this.shadow=new Ou}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class Bu extends Bt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e,this.index=0}}function zl(i,e,t,n){const r=ku(n);switch(t){case Vo:return i*e;case Xo:return i*e;case $o:return i*e*2;case qo:return i*e/r.components*r.byteLength;case Cs:return i*e/r.components*r.byteLength;case Yo:return i*e*2/r.components*r.byteLength;case Is:return i*e*2/r.components*r.byteLength;case Wo:return i*e*3/r.components*r.byteLength;case qt:return i*e*4/r.components*r.byteLength;case Ps:return i*e*4/r.components*r.byteLength;case pr:case mr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case gr:case _r:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ds:case Ns:return Math.max(i,16)*Math.max(e,8)/4;case Ls:case Us:return Math.max(i,8)*Math.max(e,8)/2;case Fs:case Os:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Bs:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ks:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case zs:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Hs:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Gs:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Vs:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Ws:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Xs:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case $s:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case qs:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Ys:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Ks:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case js:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Zs:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Js:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case xr:case Qs:case ea:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Ko:case ta:return Math.ceil(i/4)*Math.ceil(e/4)*8;case na:case ia:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function ku(i){switch(i){case ln:case zo:return{byteLength:1,components:1};case Hi:case Ho:case Gi:return{byteLength:2,components:1};case As:case Rs:return{byteLength:2,components:4};case kn:case ws:case cn:return{byteLength:4,components:1};case Go:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:us}})),typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=us);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Hl(){let i=null,e=!1,t=null,n=null;function r(s,a){t(s,a),n=i.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function zu(i){const e=new WeakMap;function t(o,l){const c=o.array,d=o.usage,h=c.byteLength,p=i.createBuffer();i.bindBuffer(l,p),i.bufferData(l,c,d),o.onUploadCallback();let u;if(c instanceof Float32Array)u=i.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?u=i.HALF_FLOAT:u=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)u=i.SHORT;else if(c instanceof Uint32Array)u=i.UNSIGNED_INT;else if(c instanceof Int32Array)u=i.INT;else if(c instanceof Int8Array)u=i.BYTE;else if(c instanceof Uint8Array)u=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)u=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:p,type:u,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:h}}function n(o,l,c){const d=l.array,h=l.updateRanges;if(i.bindBuffer(c,o),h.length===0)i.bufferSubData(c,0,d);else{h.sort((u,g)=>u.start-g.start);let p=0;for(let u=1;u<h.length;u++){const g=h[p],_=h[u];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++p,h[p]=_)}h.length=p+1;for(let u=0,g=h.length;u<g;u++){const _=h[u];i.bufferSubData(c,_.start*d.BYTES_PER_ELEMENT,d,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const d=e.get(o);(!d||d.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:r,remove:s,update:a}}var Hu=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Gu=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Vu=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Wu=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Xu=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,$u=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,qu=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Yu=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ku=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,ju=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Zu=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ju=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Qu=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,eh=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,th=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,nh=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,ih=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,rh=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,sh=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ah=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,oh=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,lh=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,ch=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,dh=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,uh=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,hh=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,fh=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ph=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,mh=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,gh=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,_h="gl_FragColor = linearToOutputTexel( gl_FragColor );",xh=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,vh=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,yh=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Sh=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Mh=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,bh=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Eh=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Th=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,wh=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ah=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Rh=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Ch=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ih=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ph=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Lh=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,Dh=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Uh=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Nh=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Fh=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Oh=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Bh=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,kh=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,zh=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Hh=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Gh=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Vh=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Wh=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Xh=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,$h=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,qh=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Yh=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Kh=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,jh=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Zh=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Jh=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Qh=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ef=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,tf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,nf=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,rf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,sf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,af=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,of=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,lf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,cf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,df=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,uf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,hf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ff=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,pf=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,mf=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,gf=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,_f=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,xf=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,vf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,yf=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Sf=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Mf=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,bf=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,Ef=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Tf=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,wf=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Af=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Rf=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Cf=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,If=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Pf=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Lf=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Df=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Uf=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Nf=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Ff=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Of=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Bf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,kf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,zf=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const De={alphahash_fragment:Hu,alphahash_pars_fragment:Gu,alphamap_fragment:Vu,alphamap_pars_fragment:Wu,alphatest_fragment:Xu,alphatest_pars_fragment:$u,aomap_fragment:qu,aomap_pars_fragment:Yu,batching_pars_vertex:Ku,batching_vertex:ju,begin_vertex:Zu,beginnormal_vertex:Ju,bsdfs:Qu,iridescence_fragment:eh,bumpmap_pars_fragment:th,clipping_planes_fragment:nh,clipping_planes_pars_fragment:ih,clipping_planes_pars_vertex:rh,clipping_planes_vertex:sh,color_fragment:ah,color_pars_fragment:oh,color_pars_vertex:lh,color_vertex:ch,common:dh,cube_uv_reflection_fragment:uh,defaultnormal_vertex:hh,displacementmap_pars_vertex:fh,displacementmap_vertex:ph,emissivemap_fragment:mh,emissivemap_pars_fragment:gh,colorspace_fragment:_h,colorspace_pars_fragment:xh,envmap_fragment:vh,envmap_common_pars_fragment:yh,envmap_pars_fragment:Sh,envmap_pars_vertex:Mh,envmap_physical_pars_fragment:Dh,envmap_vertex:bh,fog_vertex:Eh,fog_pars_vertex:Th,fog_fragment:wh,fog_pars_fragment:Ah,gradientmap_pars_fragment:Rh,lightmap_pars_fragment:Ch,lights_lambert_fragment:Ih,lights_lambert_pars_fragment:Ph,lights_pars_begin:Lh,lights_toon_fragment:Uh,lights_toon_pars_fragment:Nh,lights_phong_fragment:Fh,lights_phong_pars_fragment:Oh,lights_physical_fragment:Bh,lights_physical_pars_fragment:kh,lights_fragment_begin:zh,lights_fragment_maps:Hh,lights_fragment_end:Gh,logdepthbuf_fragment:Vh,logdepthbuf_pars_fragment:Wh,logdepthbuf_pars_vertex:Xh,logdepthbuf_vertex:$h,map_fragment:qh,map_pars_fragment:Yh,map_particle_fragment:Kh,map_particle_pars_fragment:jh,metalnessmap_fragment:Zh,metalnessmap_pars_fragment:Jh,morphinstance_vertex:Qh,morphcolor_vertex:ef,morphnormal_vertex:tf,morphtarget_pars_vertex:nf,morphtarget_vertex:rf,normal_fragment_begin:sf,normal_fragment_maps:af,normal_pars_fragment:of,normal_pars_vertex:lf,normal_vertex:cf,normalmap_pars_fragment:df,clearcoat_normal_fragment_begin:uf,clearcoat_normal_fragment_maps:hf,clearcoat_pars_fragment:ff,iridescence_pars_fragment:pf,opaque_fragment:mf,packing:gf,premultiplied_alpha_fragment:_f,project_vertex:xf,dithering_fragment:vf,dithering_pars_fragment:yf,roughnessmap_fragment:Sf,roughnessmap_pars_fragment:Mf,shadowmap_pars_fragment:bf,shadowmap_pars_vertex:Ef,shadowmap_vertex:Tf,shadowmask_pars_fragment:wf,skinbase_vertex:Af,skinning_pars_vertex:Rf,skinning_vertex:Cf,skinnormal_vertex:If,specularmap_fragment:Pf,specularmap_pars_fragment:Lf,tonemapping_fragment:Df,tonemapping_pars_fragment:Uf,transmission_fragment:Nf,transmission_pars_fragment:Ff,uv_pars_fragment:Of,uv_pars_vertex:Bf,uv_vertex:kf,worldpos_vertex:zf,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,depth_frag:`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distanceRGBA_vert:`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,distanceRGBA_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,meshbasic_frag:`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshlambert_vert:`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshmatcap_vert:`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,meshmatcap_frag:`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshnormal_vert:`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshphysical_vert:`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,meshphysical_frag:`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshtoon_vert:`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,points_vert:`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,points_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sprite_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`},re={common:{diffuse:{value:new Ne(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Pe},alphaMap:{value:null},alphaMapTransform:{value:new Pe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Pe}},envmap:{envMap:{value:null},envMapRotation:{value:new Pe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Pe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Pe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Pe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Pe},normalScale:{value:new We(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Pe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Pe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Pe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Pe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ne(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ne(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Pe},alphaTest:{value:0},uvTransform:{value:new Pe}},sprite:{diffuse:{value:new Ne(16777215)},opacity:{value:1},center:{value:new We(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Pe},alphaMap:{value:null},alphaMapTransform:{value:new Pe},alphaTest:{value:0}}},rn={basic:{uniforms:Tt([re.common,re.specularmap,re.envmap,re.aomap,re.lightmap,re.fog]),vertexShader:De.meshbasic_vert,fragmentShader:De.meshbasic_frag},lambert:{uniforms:Tt([re.common,re.specularmap,re.envmap,re.aomap,re.lightmap,re.emissivemap,re.bumpmap,re.normalmap,re.displacementmap,re.fog,re.lights,{emissive:{value:new Ne(0)}}]),vertexShader:De.meshlambert_vert,fragmentShader:De.meshlambert_frag},phong:{uniforms:Tt([re.common,re.specularmap,re.envmap,re.aomap,re.lightmap,re.emissivemap,re.bumpmap,re.normalmap,re.displacementmap,re.fog,re.lights,{emissive:{value:new Ne(0)},specular:{value:new Ne(1118481)},shininess:{value:30}}]),vertexShader:De.meshphong_vert,fragmentShader:De.meshphong_frag},standard:{uniforms:Tt([re.common,re.envmap,re.aomap,re.lightmap,re.emissivemap,re.bumpmap,re.normalmap,re.displacementmap,re.roughnessmap,re.metalnessmap,re.fog,re.lights,{emissive:{value:new Ne(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:De.meshphysical_vert,fragmentShader:De.meshphysical_frag},toon:{uniforms:Tt([re.common,re.aomap,re.lightmap,re.emissivemap,re.bumpmap,re.normalmap,re.displacementmap,re.gradientmap,re.fog,re.lights,{emissive:{value:new Ne(0)}}]),vertexShader:De.meshtoon_vert,fragmentShader:De.meshtoon_frag},matcap:{uniforms:Tt([re.common,re.bumpmap,re.normalmap,re.displacementmap,re.fog,{matcap:{value:null}}]),vertexShader:De.meshmatcap_vert,fragmentShader:De.meshmatcap_frag},points:{uniforms:Tt([re.points,re.fog]),vertexShader:De.points_vert,fragmentShader:De.points_frag},dashed:{uniforms:Tt([re.common,re.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:De.linedashed_vert,fragmentShader:De.linedashed_frag},depth:{uniforms:Tt([re.common,re.displacementmap]),vertexShader:De.depth_vert,fragmentShader:De.depth_frag},normal:{uniforms:Tt([re.common,re.bumpmap,re.normalmap,re.displacementmap,{opacity:{value:1}}]),vertexShader:De.meshnormal_vert,fragmentShader:De.meshnormal_frag},sprite:{uniforms:Tt([re.sprite,re.fog]),vertexShader:De.sprite_vert,fragmentShader:De.sprite_frag},background:{uniforms:{uvTransform:{value:new Pe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:De.background_vert,fragmentShader:De.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Pe}},vertexShader:De.backgroundCube_vert,fragmentShader:De.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:De.cube_vert,fragmentShader:De.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:De.equirect_vert,fragmentShader:De.equirect_frag},distanceRGBA:{uniforms:Tt([re.common,re.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:De.distanceRGBA_vert,fragmentShader:De.distanceRGBA_frag},shadow:{uniforms:Tt([re.lights,re.fog,{color:{value:new Ne(0)},opacity:{value:1}}]),vertexShader:De.shadow_vert,fragmentShader:De.shadow_frag}};rn.physical={uniforms:Tt([rn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Pe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Pe},clearcoatNormalScale:{value:new We(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Pe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Pe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Pe},sheen:{value:0},sheenColor:{value:new Ne(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Pe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Pe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Pe},transmissionSamplerSize:{value:new We},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Pe},attenuationDistance:{value:0},attenuationColor:{value:new Ne(0)},specularColor:{value:new Ne(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Pe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Pe},anisotropyVector:{value:new We},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Pe}}]),vertexShader:De.meshphysical_vert,fragmentShader:De.meshphysical_frag};const Wr={r:0,b:0,g:0},Yn=new nn,Hf=new rt;function Gf(i,e,t,n,r,s,a){const o=new Ne(0);let l=s===!0?0:1,c,d,h=null,p=0,u=null;function g(M){let S=M.isScene===!0?M.background:null;return S&&S.isTexture&&(S=(M.backgroundBlurriness>0?t:e).get(S)),S}function _(M){let S=!1;const R=g(M);R===null?f(o,l):R&&R.isColor&&(f(R,1),S=!0);const w=i.xr.getEnvironmentBlendMode();w==="additive"?n.buffers.color.setClear(0,0,0,1,a):w==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||S)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(M,S){const R=g(S);R&&(R.isCubeTexture||R.mapping===hr)?(d===void 0&&(d=new bt(new Ji(1,1,1),new Ln({name:"BackgroundCubeMaterial",uniforms:wi(rn.backgroundCube.uniforms),vertexShader:rn.backgroundCube.vertexShader,fragmentShader:rn.backgroundCube.fragmentShader,side:At,depthTest:!1,depthWrite:!1,fog:!1})),d.geometry.deleteAttribute("normal"),d.geometry.deleteAttribute("uv"),d.onBeforeRender=function(w,C,D){this.matrixWorld.copyPosition(D.matrixWorld)},Object.defineProperty(d.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(d)),Yn.copy(S.backgroundRotation),Yn.x*=-1,Yn.y*=-1,Yn.z*=-1,R.isCubeTexture&&R.isRenderTargetTexture===!1&&(Yn.y*=-1,Yn.z*=-1),d.material.uniforms.envMap.value=R,d.material.uniforms.flipEnvMap.value=R.isCubeTexture&&R.isRenderTargetTexture===!1?-1:1,d.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,d.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,d.material.uniforms.backgroundRotation.value.setFromMatrix4(Hf.makeRotationFromEuler(Yn)),d.material.toneMapped=Xe.getTransfer(R.colorSpace)!==Je,(h!==R||p!==R.version||u!==i.toneMapping)&&(d.material.needsUpdate=!0,h=R,p=R.version,u=i.toneMapping),d.layers.enableAll(),M.unshift(d,d.geometry,d.material,0,0,null)):R&&R.isTexture&&(c===void 0&&(c=new bt(new Ci(2,2),new Ln({name:"BackgroundMaterial",uniforms:wi(rn.background.uniforms),vertexShader:rn.background.vertexShader,fragmentShader:rn.background.fragmentShader,side:Mn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=R,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.toneMapped=Xe.getTransfer(R.colorSpace)!==Je,R.matrixAutoUpdate===!0&&R.updateMatrix(),c.material.uniforms.uvTransform.value.copy(R.matrix),(h!==R||p!==R.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=R,p=R.version,u=i.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function f(M,S){M.getRGB(Wr,bl(i)),n.buffers.color.setClear(Wr.r,Wr.g,Wr.b,S,a)}function E(){d!==void 0&&(d.geometry.dispose(),d.material.dispose(),d=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(M,S=1){o.set(M),l=S,f(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(M){l=M,f(o,l)},render:_,addToRenderList:m,dispose:E}}function Vf(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=p(null);let s=r,a=!1;function o(y,I,W,z,N){let q=!1;const G=h(z,W,I);s!==G&&(s=G,c(s.object)),q=u(y,z,W,N),q&&g(y,z,W,N),N!==null&&e.update(N,i.ELEMENT_ARRAY_BUFFER),(q||a)&&(a=!1,S(y,I,W,z),N!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(N).buffer))}function l(){return i.createVertexArray()}function c(y){return i.bindVertexArray(y)}function d(y){return i.deleteVertexArray(y)}function h(y,I,W){const z=W.wireframe===!0;let N=n[y.id];N===void 0&&(N={},n[y.id]=N);let q=N[I.id];q===void 0&&(q={},N[I.id]=q);let G=q[z];return G===void 0&&(G=p(l()),q[z]=G),G}function p(y){const I=[],W=[],z=[];for(let N=0;N<t;N++)I[N]=0,W[N]=0,z[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:W,attributeDivisors:z,object:y,attributes:{},index:null}}function u(y,I,W,z){const N=s.attributes,q=I.attributes;let G=0;const ee=W.getAttributes();for(const X in ee)if(ee[X].location>=0){const fe=N[X];let Se=q[X];if(Se===void 0&&(X==="instanceMatrix"&&y.instanceMatrix&&(Se=y.instanceMatrix),X==="instanceColor"&&y.instanceColor&&(Se=y.instanceColor)),fe===void 0||fe.attribute!==Se||Se&&fe.data!==Se.data)return!0;G++}return s.attributesNum!==G||s.index!==z}function g(y,I,W,z){const N={},q=I.attributes;let G=0;const ee=W.getAttributes();for(const X in ee)if(ee[X].location>=0){let fe=q[X];fe===void 0&&(X==="instanceMatrix"&&y.instanceMatrix&&(fe=y.instanceMatrix),X==="instanceColor"&&y.instanceColor&&(fe=y.instanceColor));const Se={};Se.attribute=fe,fe&&fe.data&&(Se.data=fe.data),N[X]=Se,G++}s.attributes=N,s.attributesNum=G,s.index=z}function _(){const y=s.newAttributes;for(let I=0,W=y.length;I<W;I++)y[I]=0}function m(y){f(y,0)}function f(y,I){const W=s.newAttributes,z=s.enabledAttributes,N=s.attributeDivisors;W[y]=1,z[y]===0&&(i.enableVertexAttribArray(y),z[y]=1),N[y]!==I&&(i.vertexAttribDivisor(y,I),N[y]=I)}function E(){const y=s.newAttributes,I=s.enabledAttributes;for(let W=0,z=I.length;W<z;W++)I[W]!==y[W]&&(i.disableVertexAttribArray(W),I[W]=0)}function M(y,I,W,z,N,q,G){G===!0?i.vertexAttribIPointer(y,I,W,N,q):i.vertexAttribPointer(y,I,W,z,N,q)}function S(y,I,W,z){_();const N=z.attributes,q=W.getAttributes(),G=I.defaultAttributeValues;for(const ee in q){const X=q[ee];if(X.location>=0){let oe=N[ee];if(oe===void 0&&(ee==="instanceMatrix"&&y.instanceMatrix&&(oe=y.instanceMatrix),ee==="instanceColor"&&y.instanceColor&&(oe=y.instanceColor)),oe!==void 0){const fe=oe.normalized,Se=oe.itemSize,Fe=e.get(oe);if(Fe===void 0)continue;const Qe=Fe.buffer,K=Fe.type,ie=Fe.bytesPerElement,xe=K===i.INT||K===i.UNSIGNED_INT||oe.gpuType===ws;if(oe.isInterleavedBufferAttribute){const le=oe.data,Te=le.stride,qe=oe.offset;if(le.isInstancedInterleavedBuffer){for(let Ae=0;Ae<X.locationSize;Ae++)f(X.location+Ae,le.meshPerAttribute);y.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=le.meshPerAttribute*le.count)}else for(let Ae=0;Ae<X.locationSize;Ae++)m(X.location+Ae);i.bindBuffer(i.ARRAY_BUFFER,Qe);for(let Ae=0;Ae<X.locationSize;Ae++)M(X.location+Ae,Se/X.locationSize,K,fe,Te*ie,(qe+Se/X.locationSize*Ae)*ie,xe)}else{if(oe.isInstancedBufferAttribute){for(let le=0;le<X.locationSize;le++)f(X.location+le,oe.meshPerAttribute);y.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=oe.meshPerAttribute*oe.count)}else for(let le=0;le<X.locationSize;le++)m(X.location+le);i.bindBuffer(i.ARRAY_BUFFER,Qe);for(let le=0;le<X.locationSize;le++)M(X.location+le,Se/X.locationSize,K,fe,Se*ie,Se/X.locationSize*le*ie,xe)}}else if(G!==void 0){const fe=G[ee];if(fe!==void 0)switch(fe.length){case 2:i.vertexAttrib2fv(X.location,fe);break;case 3:i.vertexAttrib3fv(X.location,fe);break;case 4:i.vertexAttrib4fv(X.location,fe);break;default:i.vertexAttrib1fv(X.location,fe)}}}}E()}function R(){D();for(const y in n){const I=n[y];for(const W in I){const z=I[W];for(const N in z)d(z[N].object),delete z[N];delete I[W]}delete n[y]}}function w(y){if(n[y.id]===void 0)return;const I=n[y.id];for(const W in I){const z=I[W];for(const N in z)d(z[N].object),delete z[N];delete I[W]}delete n[y.id]}function C(y){for(const I in n){const W=n[I];if(W[y.id]===void 0)continue;const z=W[y.id];for(const N in z)d(z[N].object),delete z[N];delete W[y.id]}}function D(){b(),a=!0,s!==r&&(s=r,c(s.object))}function b(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:D,resetDefaultState:b,dispose:R,releaseStatesOfGeometry:w,releaseStatesOfProgram:C,initAttributes:_,enableAttribute:m,disableUnusedAttributes:E}}function Wf(i,e,t){let n;function r(c){n=c}function s(c,d){i.drawArrays(n,c,d),t.update(d,n,1)}function a(c,d,h){h!==0&&(i.drawArraysInstanced(n,c,d,h),t.update(d,n,h))}function o(c,d,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,d,0,h);let u=0;for(let g=0;g<h;g++)u+=d[g];t.update(u,n,1)}function l(c,d,h,p){if(h===0)return;const u=e.get("WEBGL_multi_draw");if(u===null)for(let g=0;g<c.length;g++)a(c[g],d[g],p[g]);else{u.multiDrawArraysInstancedWEBGL(n,c,0,d,0,p,0,h);let g=0;for(let _=0;_<h;_++)g+=d[_]*p[_];t.update(g,n,1)}}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function Xf(i,e,t,n){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const C=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(C){return!(C!==qt&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(C){const D=C===Gi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(C!==ln&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==cn&&!D)}function l(C){if(C==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const d=l(c);d!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",d,"instead."),c=d);const h=t.logarithmicDepthBuffer===!0,p=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),E=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),R=g>0,w=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reverseDepthBuffer:p,maxTextures:u,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:E,maxVaryings:M,maxFragmentUniforms:S,vertexTextures:R,maxSamples:w}}function $f(i){const e=this;let t=null,n=0,r=!1,s=!1;const a=new $n,o=new Pe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,p){const u=h.length!==0||p||n!==0||r;return r=p,n=h.length,u},this.beginShadows=function(){s=!0,d(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,p){t=d(h,p,0)},this.setState=function(h,p,u){const g=h.clippingPlanes,_=h.clipIntersection,m=h.clipShadows,f=i.get(h);if(!r||g===null||g.length===0||s&&!m)s?d(null):c();else{const E=s?0:n,M=E*4;let S=f.clippingState||null;l.value=S,S=d(g,p,M,u);for(let R=0;R!==M;++R)S[R]=t[R];f.clippingState=S,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=E}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function d(h,p,u,g){const _=h!==null?h.length:0;let m=null;if(_!==0){if(m=l.value,g!==!0||m===null){const f=u+_*4,E=p.matrixWorldInverse;o.getNormalMatrix(E),(m===null||m.length<f)&&(m=new Float32Array(f));for(let M=0,S=u;M!==_;++M,S+=4)a.copy(h[M]).applyMatrix4(E,o),a.normal.toArray(m,S),m[S+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}function qf(i){let e=new WeakMap;function t(a,o){return o===Ss?a.mapping=ai:o===Ms&&(a.mapping=oi),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===Ss||o===Ms)if(e.has(a)){const l=e.get(a).texture;return t(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new Eu(l.height);return c.fromEquirectangularTexture(i,a),e.set(a,c),a.addEventListener("dispose",r),t(c.texture,a.mapping)}else return null}}return a}function r(a){const o=a.target;o.removeEventListener("dispose",r);const l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}const Ii=4,Gl=[.125,.215,.35,.446,.526,.582],Kn=20,Fa=new Bl,Vl=new Ne;let Oa=null,Ba=0,ka=0,za=!1;const jn=(1+Math.sqrt(5))/2,Pi=1/jn,Wl=[new F(-jn,Pi,0),new F(jn,Pi,0),new F(-Pi,0,jn),new F(Pi,0,jn),new F(0,jn,-Pi),new F(0,jn,Pi),new F(-1,1,-1),new F(1,1,-1),new F(-1,1,1),new F(1,1,1)],Yf=new F;class Xl{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,r=100,s={}){const{size:a=256,position:o=Yf}=s;Oa=this._renderer.getRenderTarget(),Ba=this._renderer.getActiveCubeFace(),ka=this._renderer.getActiveMipmapLevel(),za=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,r,l,o),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Yl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ql(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Oa,Ba,ka),this._renderer.xr.enabled=za,e.scissorTest=!1,Xr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ai||e.mapping===oi?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Oa=this._renderer.getRenderTarget(),Ba=this._renderer.getActiveCubeFace(),ka=this._renderer.getActiveMipmapLevel(),za=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:$t,minFilter:$t,generateMipmaps:!1,type:Gi,format:qt,colorSpace:ui,depthBuffer:!1},r=$l(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=$l(e,t,n);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Kf(s)),this._blurMaterial=jf(s,e,t)}return r}_compileMaterial(e){const t=new bt(this._lodPlanes[0],e);this._renderer.compile(t,Fa)}_sceneToCubeUV(e,t,n,r,s){const l=new Bt(90,1,t,n),c=[1,-1,1,1,1,1],d=[1,1,1,-1,-1,-1],h=this._renderer,p=h.autoClear,u=h.toneMapping;h.getClearColor(Vl),h.toneMapping=En,h.autoClear=!1;const g=new Ir({name:"PMREM.Background",side:At,depthWrite:!1,depthTest:!1}),_=new bt(new Ji,g);let m=!1;const f=e.background;f?f.isColor&&(g.color.copy(f),e.background=null,m=!0):(g.color.copy(Vl),m=!0);for(let E=0;E<6;E++){const M=E%3;M===0?(l.up.set(0,c[E],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+d[E],s.y,s.z)):M===1?(l.up.set(0,0,c[E]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+d[E],s.z)):(l.up.set(0,c[E],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+d[E]));const S=this._cubeSize;Xr(r,M*S,E>2?S:0,S,S),h.setRenderTarget(r),m&&h.render(_,l),h.render(e,l)}_.geometry.dispose(),_.material.dispose(),h.toneMapping=u,h.autoClear=p,e.background=f}_textureToCubeUV(e,t){const n=this._renderer,r=e.mapping===ai||e.mapping===oi;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Yl()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ql());const s=r?this._cubemapMaterial:this._equirectMaterial,a=new bt(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=e;const l=this._cubeSize;Xr(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(a,Fa)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const r=this._lodPlanes.length;for(let s=1;s<r;s++){const a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=Wl[(r-s-1)%Wl.length];this._blur(e,s-1,s,a,o)}t.autoClear=n}_blur(e,t,n,r,s){const a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,r,"latitudinal",s),this._halfBlur(a,e,n,n,r,"longitudinal",s)}_halfBlur(e,t,n,r,s,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const d=3,h=new bt(this._lodPlanes[r],c),p=c.uniforms,u=this._sizeLods[n]-1,g=isFinite(s)?Math.PI/(2*u):2*Math.PI/(2*Kn-1),_=s/g,m=isFinite(s)?1+Math.floor(d*_):Kn;m>Kn&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Kn}`);const f=[];let E=0;for(let C=0;C<Kn;++C){const D=C/_,b=Math.exp(-D*D/2);f.push(b),C===0?E+=b:C<m&&(E+=2*b)}for(let C=0;C<f.length;C++)f[C]=f[C]/E;p.envMap.value=e.texture,p.samples.value=m,p.weights.value=f,p.latitudinal.value=a==="latitudinal",o&&(p.poleAxis.value=o);const{_lodMax:M}=this;p.dTheta.value=g,p.mipInt.value=M-n;const S=this._sizeLods[r],R=3*S*(r>M-Ii?r-M+Ii:0),w=4*(this._cubeSize-S);Xr(t,R,w,3*S,2*S),l.setRenderTarget(t),l.render(h,Fa)}}function Kf(i){const e=[],t=[],n=[];let r=i;const s=i-Ii+1+Gl.length;for(let a=0;a<s;a++){const o=Math.pow(2,r);t.push(o);let l=1/o;a>i-Ii?l=Gl[a-i+Ii-1]:a===0&&(l=0),n.push(l);const c=1/(o-2),d=-c,h=1+c,p=[d,d,h,d,h,h,d,d,h,h,d,h],u=6,g=6,_=3,m=2,f=1,E=new Float32Array(_*g*u),M=new Float32Array(m*g*u),S=new Float32Array(f*g*u);for(let w=0;w<u;w++){const C=w%3*2/3-1,D=w>2?0:-1,b=[C,D,0,C+2/3,D,0,C+2/3,D+1,0,C,D,0,C+2/3,D+1,0,C,D+1,0];E.set(b,_*g*w),M.set(p,m*g*w);const y=[w,w,w,w,w,w];S.set(y,f*g*w)}const R=new Ot;R.setAttribute("position",new Jt(E,_)),R.setAttribute("uv",new Jt(M,m)),R.setAttribute("faceIndex",new Jt(S,f)),e.push(R),r>Ii&&r--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function $l(i,e,t){const n=new Hn(i,e,t);return n.texture.mapping=hr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Xr(i,e,t,n,r){i.viewport.set(e,t,n,r),i.scissor.set(e,t,n,r)}function jf(i,e,t){const n=new Float32Array(Kn),r=new F(0,1,0);return new Ln({name:"SphericalGaussianBlur",defines:{n:Kn,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Ha(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:bn,depthTest:!1,depthWrite:!1})}function ql(){return new Ln({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ha(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:bn,depthTest:!1,depthWrite:!1})}function Yl(){return new Ln({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ha(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:bn,depthTest:!1,depthWrite:!1})}function Ha(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function Zf(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){const l=o.mapping,c=l===Ss||l===Ms,d=l===ai||l===oi;if(c||d){let h=e.get(o);const p=h!==void 0?h.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==p)return t===null&&(t=new Xl(i)),h=c?t.fromEquirectangular(o,h):t.fromCubemap(o,h),h.texture.pmremVersion=o.pmremVersion,e.set(o,h),h.texture;if(h!==void 0)return h.texture;{const u=o.image;return c&&u&&u.height>0||d&&u&&r(u)?(t===null&&(t=new Xl(i)),h=c?t.fromEquirectangular(o):t.fromCubemap(o),h.texture.pmremVersion=o.pmremVersion,e.set(o,h),o.addEventListener("dispose",s),h.texture):null}}}return o}function r(o){let l=0;const c=6;for(let d=0;d<c;d++)o[d]!==void 0&&l++;return l===c}function s(o){const l=o.target;l.removeEventListener("dispose",s);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function Jf(i){const e={};function t(n){if(e[n]!==void 0)return e[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const r=t(n);return r===null&&zn("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function Qf(i,e,t,n){const r={},s=new WeakMap;function a(h){const p=h.target;p.index!==null&&e.remove(p.index);for(const g in p.attributes)e.remove(p.attributes[g]);p.removeEventListener("dispose",a),delete r[p.id];const u=s.get(p);u&&(e.remove(u),s.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function o(h,p){return r[p.id]===!0||(p.addEventListener("dispose",a),r[p.id]=!0,t.memory.geometries++),p}function l(h){const p=h.attributes;for(const u in p)e.update(p[u],i.ARRAY_BUFFER)}function c(h){const p=[],u=h.index,g=h.attributes.position;let _=0;if(u!==null){const E=u.array;_=u.version;for(let M=0,S=E.length;M<S;M+=3){const R=E[M+0],w=E[M+1],C=E[M+2];p.push(R,w,w,C,C,R)}}else if(g!==void 0){const E=g.array;_=g.version;for(let M=0,S=E.length/3-1;M<S;M+=3){const R=M+0,w=M+1,C=M+2;p.push(R,w,w,C,C,R)}}else return;const m=new(tl(p)?vl:xl)(p,1);m.version=_;const f=s.get(h);f&&e.remove(f),s.set(h,m)}function d(h){const p=s.get(h);if(p){const u=h.index;u!==null&&p.version<u.version&&c(h)}else c(h);return s.get(h)}return{get:o,update:l,getWireframeAttribute:d}}function ep(i,e,t){let n;function r(p){n=p}let s,a;function o(p){s=p.type,a=p.bytesPerElement}function l(p,u){i.drawElements(n,u,s,p*a),t.update(u,n,1)}function c(p,u,g){g!==0&&(i.drawElementsInstanced(n,u,s,p*a,g),t.update(u,n,g))}function d(p,u,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,s,p,0,g);let m=0;for(let f=0;f<g;f++)m+=u[f];t.update(m,n,1)}function h(p,u,g,_){if(g===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<p.length;f++)c(p[f]/a,u[f],_[f]);else{m.multiDrawElementsInstancedWEBGL(n,u,0,s,p,0,_,0,g);let f=0;for(let E=0;E<g;E++)f+=u[E]*_[E];t.update(f,n,1)}}this.setMode=r,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=d,this.renderMultiDrawInstances=h}function tp(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(s/3);break;case i.LINES:t.lines+=o*(s/2);break;case i.LINE_STRIP:t.lines+=o*(s-1);break;case i.LINE_LOOP:t.lines+=o*s;break;case i.POINTS:t.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function np(i,e,t){const n=new WeakMap,r=new at;function s(a,o,l){const c=a.morphTargetInfluences,d=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=d!==void 0?d.length:0;let p=n.get(o);if(p===void 0||p.count!==h){let b=function(){C.dispose(),n.delete(o),o.removeEventListener("dispose",b)};p!==void 0&&p.texture.dispose();const u=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],f=o.morphAttributes.normal||[],E=o.morphAttributes.color||[];let M=0;u===!0&&(M=1),g===!0&&(M=2),_===!0&&(M=3);let S=o.attributes.position.count*M,R=1;S>e.maxTextureSize&&(R=Math.ceil(S/e.maxTextureSize),S=e.maxTextureSize);const w=new Float32Array(S*R*4*h),C=new sl(w,S,R,h);C.type=cn,C.needsUpdate=!0;const D=M*4;for(let y=0;y<h;y++){const I=m[y],W=f[y],z=E[y],N=S*R*4*y;for(let q=0;q<I.count;q++){const G=q*D;u===!0&&(r.fromBufferAttribute(I,q),w[N+G+0]=r.x,w[N+G+1]=r.y,w[N+G+2]=r.z,w[N+G+3]=0),g===!0&&(r.fromBufferAttribute(W,q),w[N+G+4]=r.x,w[N+G+5]=r.y,w[N+G+6]=r.z,w[N+G+7]=0),_===!0&&(r.fromBufferAttribute(z,q),w[N+G+8]=r.x,w[N+G+9]=r.y,w[N+G+10]=r.z,w[N+G+11]=z.itemSize===4?r.w:1)}}p={count:h,texture:C,size:new We(S,R)},n.set(o,p),o.addEventListener("dispose",b)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let u=0;for(let _=0;_<c.length;_++)u+=c[_];const g=o.morphTargetsRelative?1:1-u;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",p.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",p.size)}return{update:s}}function ip(i,e,t,n){let r=new WeakMap;function s(l){const c=n.render.frame,d=l.geometry,h=e.get(l,d);if(r.get(h)!==c&&(e.update(h),r.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),r.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){const p=l.skeleton;r.get(p)!==c&&(p.update(),r.set(p,c))}return h}function a(){r=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:s,dispose:a}}const Kl=new yt,jl=new Ll(1,1),Zl=new sl,Jl=new ou,Ql=new Al,ec=[],tc=[],nc=new Float32Array(16),ic=new Float32Array(9),rc=new Float32Array(4);function Li(i,e,t){const n=i[0];if(n<=0||n>0)return i;const r=e*t;let s=ec[r];if(s===void 0&&(s=new Float32Array(r),ec[r]=s),e!==0){n.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(s,o)}return s}function ft(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function pt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function $r(i,e){let t=tc[e];t===void 0&&(t=new Int32Array(e),tc[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function rp(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function sp(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ft(t,e))return;i.uniform2fv(this.addr,e),pt(t,e)}}function ap(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(ft(t,e))return;i.uniform3fv(this.addr,e),pt(t,e)}}function op(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ft(t,e))return;i.uniform4fv(this.addr,e),pt(t,e)}}function lp(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(ft(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),pt(t,e)}else{if(ft(t,n))return;rc.set(n),i.uniformMatrix2fv(this.addr,!1,rc),pt(t,n)}}function cp(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(ft(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),pt(t,e)}else{if(ft(t,n))return;ic.set(n),i.uniformMatrix3fv(this.addr,!1,ic),pt(t,n)}}function dp(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(ft(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),pt(t,e)}else{if(ft(t,n))return;nc.set(n),i.uniformMatrix4fv(this.addr,!1,nc),pt(t,n)}}function up(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function hp(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ft(t,e))return;i.uniform2iv(this.addr,e),pt(t,e)}}function fp(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(ft(t,e))return;i.uniform3iv(this.addr,e),pt(t,e)}}function pp(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ft(t,e))return;i.uniform4iv(this.addr,e),pt(t,e)}}function mp(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function gp(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ft(t,e))return;i.uniform2uiv(this.addr,e),pt(t,e)}}function _p(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(ft(t,e))return;i.uniform3uiv(this.addr,e),pt(t,e)}}function xp(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ft(t,e))return;i.uniform4uiv(this.addr,e),pt(t,e)}}function vp(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?(jl.compareFunction=Jo,s=jl):s=Kl,t.setTexture2D(e||s,r)}function yp(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||Jl,r)}function Sp(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTextureCube(e||Ql,r)}function Mp(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||Zl,r)}function bp(i){switch(i){case 5126:return rp;case 35664:return sp;case 35665:return ap;case 35666:return op;case 35674:return lp;case 35675:return cp;case 35676:return dp;case 5124:case 35670:return up;case 35667:case 35671:return hp;case 35668:case 35672:return fp;case 35669:case 35673:return pp;case 5125:return mp;case 36294:return gp;case 36295:return _p;case 36296:return xp;case 35678:case 36198:case 36298:case 36306:case 35682:return vp;case 35679:case 36299:case 36307:return yp;case 35680:case 36300:case 36308:case 36293:return Sp;case 36289:case 36303:case 36311:case 36292:return Mp}}function Ep(i,e){i.uniform1fv(this.addr,e)}function Tp(i,e){const t=Li(e,this.size,2);i.uniform2fv(this.addr,t)}function wp(i,e){const t=Li(e,this.size,3);i.uniform3fv(this.addr,t)}function Ap(i,e){const t=Li(e,this.size,4);i.uniform4fv(this.addr,t)}function Rp(i,e){const t=Li(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Cp(i,e){const t=Li(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Ip(i,e){const t=Li(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Pp(i,e){i.uniform1iv(this.addr,e)}function Lp(i,e){i.uniform2iv(this.addr,e)}function Dp(i,e){i.uniform3iv(this.addr,e)}function Up(i,e){i.uniform4iv(this.addr,e)}function Np(i,e){i.uniform1uiv(this.addr,e)}function Fp(i,e){i.uniform2uiv(this.addr,e)}function Op(i,e){i.uniform3uiv(this.addr,e)}function Bp(i,e){i.uniform4uiv(this.addr,e)}function kp(i,e,t){const n=this.cache,r=e.length,s=$r(t,r);ft(n,s)||(i.uniform1iv(this.addr,s),pt(n,s));for(let a=0;a!==r;++a)t.setTexture2D(e[a]||Kl,s[a])}function zp(i,e,t){const n=this.cache,r=e.length,s=$r(t,r);ft(n,s)||(i.uniform1iv(this.addr,s),pt(n,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||Jl,s[a])}function Hp(i,e,t){const n=this.cache,r=e.length,s=$r(t,r);ft(n,s)||(i.uniform1iv(this.addr,s),pt(n,s));for(let a=0;a!==r;++a)t.setTextureCube(e[a]||Ql,s[a])}function Gp(i,e,t){const n=this.cache,r=e.length,s=$r(t,r);ft(n,s)||(i.uniform1iv(this.addr,s),pt(n,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||Zl,s[a])}function Vp(i){switch(i){case 5126:return Ep;case 35664:return Tp;case 35665:return wp;case 35666:return Ap;case 35674:return Rp;case 35675:return Cp;case 35676:return Ip;case 5124:case 35670:return Pp;case 35667:case 35671:return Lp;case 35668:case 35672:return Dp;case 35669:case 35673:return Up;case 5125:return Np;case 36294:return Fp;case 36295:return Op;case 36296:return Bp;case 35678:case 36198:case 36298:case 36306:case 35682:return kp;case 35679:case 36299:case 36307:return zp;case 35680:case 36300:case 36308:case 36293:return Hp;case 36289:case 36303:case 36311:case 36292:return Gp}}class Wp{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=bp(t.type)}}class Xp{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Vp(t.type)}}class $p{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const r=this.seq;for(let s=0,a=r.length;s!==a;++s){const o=r[s];o.setValue(e,t[o.id],n)}}}const Ga=/(\w+)(\])?(\[|\.)?/g;function sc(i,e){i.seq.push(e),i.map[e.id]=e}function qp(i,e,t){const n=i.name,r=n.length;for(Ga.lastIndex=0;;){const s=Ga.exec(n),a=Ga.lastIndex;let o=s[1];const l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===r){sc(t,c===void 0?new Wp(o,i,e):new Xp(o,i,e));break}else{let h=t.map[o];h===void 0&&(h=new $p(o),sc(t,h)),t=h}}}class qr{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){const s=e.getActiveUniform(t,r),a=e.getUniformLocation(t,s.name);qp(s,a,this)}}setValue(e,t,n,r){const s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){const r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,a=t.length;s!==a;++s){const o=t[s],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,r)}}static seqWithValue(e,t){const n=[];for(let r=0,s=e.length;r!==s;++r){const a=e[r];a.id in t&&n.push(a)}return n}}function ac(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const Yp=37297;let Kp=0;function jp(i,e){const t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=r;a<s;a++){const o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}const oc=new Pe;function Zp(i){Xe._getMatrix(oc,Xe.workingColorSpace,i);const e=`mat3( ${oc.elements.map(t=>t.toFixed(4))} )`;switch(Xe.getTransfer(i)){case vr:return[e,"LinearTransferOETF"];case Je:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function lc(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),r=i.getShaderInfoLog(e).trim();if(n&&r==="")return"";const s=/ERROR: 0:(\d+)/.exec(r);if(s){const a=parseInt(s[1]);return t.toUpperCase()+`

`+r+`

`+jp(i.getShaderSource(e),a)}else return r}function Jp(i,e){const t=Zp(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Qp(i,e){let t;switch(e){case Ud:t="Linear";break;case Nd:t="Reinhard";break;case Fd:t="Cineon";break;case Bo:t="ACESFilmic";break;case Bd:t="AgX";break;case kd:t="Neutral";break;case Od:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Yr=new F;function em(){Xe.getLuminanceCoefficients(Yr);const i=Yr.x.toFixed(4),e=Yr.y.toFixed(4),t=Yr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function tm(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Qi).join(`
`)}function nm(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function im(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){const s=i.getActiveAttrib(e,r),a=s.name;let o=1;s.type===i.FLOAT_MAT2&&(o=2),s.type===i.FLOAT_MAT3&&(o=3),s.type===i.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Qi(i){return i!==""}function cc(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function dc(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const rm=/^[ \t]*#include +<([\w\d./]+)>/gm;function Va(i){return i.replace(rm,am)}const sm=new Map;function am(i,e){let t=De[e];if(t===void 0){const n=sm.get(e);if(n!==void 0)t=De[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Va(t)}const om=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function uc(i){return i.replace(om,lm)}function lm(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function hc(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function cm(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Lo?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Do?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===on&&(e="SHADOWMAP_TYPE_VSM"),e}function dm(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case ai:case oi:e="ENVMAP_TYPE_CUBE";break;case hr:e="ENVMAP_TYPE_CUBE_UV";break}return e}function um(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case oi:e="ENVMAP_MODE_REFRACTION";break}return e}function hm(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Oo:e="ENVMAP_BLENDING_MULTIPLY";break;case Ld:e="ENVMAP_BLENDING_MIX";break;case Dd:e="ENVMAP_BLENDING_ADD";break}return e}function fm(i){const e=i.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function pm(i,e,t,n){const r=i.getContext(),s=t.defines;let a=t.vertexShader,o=t.fragmentShader;const l=cm(t),c=dm(t),d=um(t),h=hm(t),p=fm(t),u=tm(t),g=nm(s),_=r.createProgram();let m,f,E=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Qi).join(`
`),m.length>0&&(m+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Qi).join(`
`),f.length>0&&(f+=`
`)):(m=[hc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Qi).join(`
`),f=[hc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+d:"",t.envMap?"#define "+h:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==En?"#define TONE_MAPPING":"",t.toneMapping!==En?De.tonemapping_pars_fragment:"",t.toneMapping!==En?Qp("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",De.colorspace_pars_fragment,Jp("linearToOutputTexel",t.outputColorSpace),em(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Qi).join(`
`)),a=Va(a),a=cc(a,t),a=dc(a,t),o=Va(o),o=cc(o,t),o=dc(o,t),a=uc(a),o=uc(o),t.isRawShaderMaterial!==!0&&(E=`#version 300 es
`,m=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,f=["#define varying in",t.glslVersion===el?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===el?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);const M=E+m+a,S=E+f+o,R=ac(r,r.VERTEX_SHADER,M),w=ac(r,r.FRAGMENT_SHADER,S);r.attachShader(_,R),r.attachShader(_,w),t.index0AttributeName!==void 0?r.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(_,0,"position"),r.linkProgram(_);function C(I){if(i.debug.checkShaderErrors){const W=r.getProgramInfoLog(_).trim(),z=r.getShaderInfoLog(R).trim(),N=r.getShaderInfoLog(w).trim();let q=!0,G=!0;if(r.getProgramParameter(_,r.LINK_STATUS)===!1)if(q=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,_,R,w);else{const ee=lc(r,R,"vertex"),X=lc(r,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(_,r.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+W+`
`+ee+`
`+X)}else W!==""?console.warn("THREE.WebGLProgram: Program Info Log:",W):(z===""||N==="")&&(G=!1);G&&(I.diagnostics={runnable:q,programLog:W,vertexShader:{log:z,prefix:m},fragmentShader:{log:N,prefix:f}})}r.deleteShader(R),r.deleteShader(w),D=new qr(r,_),b=im(r,_)}let D;this.getUniforms=function(){return D===void 0&&C(this),D};let b;this.getAttributes=function(){return b===void 0&&C(this),b};let y=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=r.getProgramParameter(_,Yp)),y},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Kp++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=R,this.fragmentShader=w,this}let mm=0;class gm{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new _m(e),t.set(e,n)),n}}class _m{constructor(e){this.id=mm++,this.code=e,this.usedTimes=0}}function xm(i,e,t,n,r,s,a){const o=new dl,l=new gm,c=new Set,d=[],h=r.logarithmicDepthBuffer,p=r.vertexTextures;let u=r.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(b){return c.add(b),b===0?"uv":`uv${b}`}function m(b,y,I,W,z){const N=W.fog,q=z.geometry,G=b.isMeshStandardMaterial?W.environment:null,ee=(b.isMeshStandardMaterial?t:e).get(b.envMap||G),X=ee&&ee.mapping===hr?ee.image.height:null,oe=g[b.type];b.precision!==null&&(u=r.getMaxPrecision(b.precision),u!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",u,"instead."));const fe=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,Se=fe!==void 0?fe.length:0;let Fe=0;q.morphAttributes.position!==void 0&&(Fe=1),q.morphAttributes.normal!==void 0&&(Fe=2),q.morphAttributes.color!==void 0&&(Fe=3);let Qe,K,ie,xe;if(oe){const je=rn[oe];Qe=je.vertexShader,K=je.fragmentShader}else Qe=b.vertexShader,K=b.fragmentShader,l.update(b),ie=l.getVertexShaderID(b),xe=l.getFragmentShaderID(b);const le=i.getRenderTarget(),Te=i.state.buffers.depth.getReversed(),qe=z.isInstancedMesh===!0,Ae=z.isBatchedMesh===!0,ct=!!b.map,st=!!b.matcap,Be=!!ee,A=!!b.aoMap,zt=!!b.lightMap,ke=!!b.bumpMap,ze=!!b.normalMap,Me=!!b.displacementMap,nt=!!b.emissiveMap,ye=!!b.metalnessMap,T=!!b.roughnessMap,x=b.anisotropy>0,O=b.clearcoat>0,j=b.dispersion>0,Q=b.iridescence>0,Y=b.sheen>0,ve=b.transmission>0,ce=x&&!!b.anisotropyMap,pe=O&&!!b.clearcoatMap,Ge=O&&!!b.clearcoatNormalMap,ne=O&&!!b.clearcoatRoughnessMap,me=Q&&!!b.iridescenceMap,we=Q&&!!b.iridescenceThicknessMap,Re=Y&&!!b.sheenColorMap,ge=Y&&!!b.sheenRoughnessMap,He=!!b.specularMap,Ue=!!b.specularColorMap,et=!!b.specularIntensityMap,P=ve&&!!b.transmissionMap,se=ve&&!!b.thicknessMap,$=!!b.gradientMap,Z=!!b.alphaMap,ue=b.alphaTest>0,de=!!b.alphaHash,Le=!!b.extensions;let ot=En;b.toneMapped&&(le===null||le.isXRRenderTarget===!0)&&(ot=i.toneMapping);const Et={shaderID:oe,shaderType:b.type,shaderName:b.name,vertexShader:Qe,fragmentShader:K,defines:b.defines,customVertexShaderID:ie,customFragmentShaderID:xe,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:u,batching:Ae,batchingColor:Ae&&z._colorsTexture!==null,instancing:qe,instancingColor:qe&&z.instanceColor!==null,instancingMorph:qe&&z.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:le===null?i.outputColorSpace:le.isXRRenderTarget===!0?le.texture.colorSpace:ui,alphaToCoverage:!!b.alphaToCoverage,map:ct,matcap:st,envMap:Be,envMapMode:Be&&ee.mapping,envMapCubeUVHeight:X,aoMap:A,lightMap:zt,bumpMap:ke,normalMap:ze,displacementMap:p&&Me,emissiveMap:nt,normalMapObjectSpace:ze&&b.normalMapType===Vd,normalMapTangentSpace:ze&&b.normalMapType===jo,metalnessMap:ye,roughnessMap:T,anisotropy:x,anisotropyMap:ce,clearcoat:O,clearcoatMap:pe,clearcoatNormalMap:Ge,clearcoatRoughnessMap:ne,dispersion:j,iridescence:Q,iridescenceMap:me,iridescenceThicknessMap:we,sheen:Y,sheenColorMap:Re,sheenRoughnessMap:ge,specularMap:He,specularColorMap:Ue,specularIntensityMap:et,transmission:ve,transmissionMap:P,thicknessMap:se,gradientMap:$,opaque:b.transparent===!1&&b.blending===ri&&b.alphaToCoverage===!1,alphaMap:Z,alphaTest:ue,alphaHash:de,combine:b.combine,mapUv:ct&&_(b.map.channel),aoMapUv:A&&_(b.aoMap.channel),lightMapUv:zt&&_(b.lightMap.channel),bumpMapUv:ke&&_(b.bumpMap.channel),normalMapUv:ze&&_(b.normalMap.channel),displacementMapUv:Me&&_(b.displacementMap.channel),emissiveMapUv:nt&&_(b.emissiveMap.channel),metalnessMapUv:ye&&_(b.metalnessMap.channel),roughnessMapUv:T&&_(b.roughnessMap.channel),anisotropyMapUv:ce&&_(b.anisotropyMap.channel),clearcoatMapUv:pe&&_(b.clearcoatMap.channel),clearcoatNormalMapUv:Ge&&_(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ne&&_(b.clearcoatRoughnessMap.channel),iridescenceMapUv:me&&_(b.iridescenceMap.channel),iridescenceThicknessMapUv:we&&_(b.iridescenceThicknessMap.channel),sheenColorMapUv:Re&&_(b.sheenColorMap.channel),sheenRoughnessMapUv:ge&&_(b.sheenRoughnessMap.channel),specularMapUv:He&&_(b.specularMap.channel),specularColorMapUv:Ue&&_(b.specularColorMap.channel),specularIntensityMapUv:et&&_(b.specularIntensityMap.channel),transmissionMapUv:P&&_(b.transmissionMap.channel),thicknessMapUv:se&&_(b.thicknessMap.channel),alphaMapUv:Z&&_(b.alphaMap.channel),vertexTangents:!!q.attributes.tangent&&(ze||x),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!q.attributes.uv&&(ct||Z),fog:!!N,useFog:b.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:Te,skinning:z.isSkinnedMesh===!0,morphTargets:q.morphAttributes.position!==void 0,morphNormals:q.morphAttributes.normal!==void 0,morphColors:q.morphAttributes.color!==void 0,morphTargetsCount:Se,morphTextureStride:Fe,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:b.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:ot,decodeVideoTexture:ct&&b.map.isVideoTexture===!0&&Xe.getTransfer(b.map.colorSpace)===Je,decodeVideoTextureEmissive:nt&&b.emissiveMap.isVideoTexture===!0&&Xe.getTransfer(b.emissiveMap.colorSpace)===Je,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Wt,flipSided:b.side===At,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Le&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Le&&b.extensions.multiDraw===!0||Ae)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Et.vertexUv1s=c.has(1),Et.vertexUv2s=c.has(2),Et.vertexUv3s=c.has(3),c.clear(),Et}function f(b){const y=[];if(b.shaderID?y.push(b.shaderID):(y.push(b.customVertexShaderID),y.push(b.customFragmentShaderID)),b.defines!==void 0)for(const I in b.defines)y.push(I),y.push(b.defines[I]);return b.isRawShaderMaterial===!1&&(E(y,b),M(y,b),y.push(i.outputColorSpace)),y.push(b.customProgramCacheKey),y.join()}function E(b,y){b.push(y.precision),b.push(y.outputColorSpace),b.push(y.envMapMode),b.push(y.envMapCubeUVHeight),b.push(y.mapUv),b.push(y.alphaMapUv),b.push(y.lightMapUv),b.push(y.aoMapUv),b.push(y.bumpMapUv),b.push(y.normalMapUv),b.push(y.displacementMapUv),b.push(y.emissiveMapUv),b.push(y.metalnessMapUv),b.push(y.roughnessMapUv),b.push(y.anisotropyMapUv),b.push(y.clearcoatMapUv),b.push(y.clearcoatNormalMapUv),b.push(y.clearcoatRoughnessMapUv),b.push(y.iridescenceMapUv),b.push(y.iridescenceThicknessMapUv),b.push(y.sheenColorMapUv),b.push(y.sheenRoughnessMapUv),b.push(y.specularMapUv),b.push(y.specularColorMapUv),b.push(y.specularIntensityMapUv),b.push(y.transmissionMapUv),b.push(y.thicknessMapUv),b.push(y.combine),b.push(y.fogExp2),b.push(y.sizeAttenuation),b.push(y.morphTargetsCount),b.push(y.morphAttributeCount),b.push(y.numDirLights),b.push(y.numPointLights),b.push(y.numSpotLights),b.push(y.numSpotLightMaps),b.push(y.numHemiLights),b.push(y.numRectAreaLights),b.push(y.numDirLightShadows),b.push(y.numPointLightShadows),b.push(y.numSpotLightShadows),b.push(y.numSpotLightShadowsWithMaps),b.push(y.numLightProbes),b.push(y.shadowMapType),b.push(y.toneMapping),b.push(y.numClippingPlanes),b.push(y.numClipIntersection),b.push(y.depthPacking)}function M(b,y){o.disableAll(),y.supportsVertexTextures&&o.enable(0),y.instancing&&o.enable(1),y.instancingColor&&o.enable(2),y.instancingMorph&&o.enable(3),y.matcap&&o.enable(4),y.envMap&&o.enable(5),y.normalMapObjectSpace&&o.enable(6),y.normalMapTangentSpace&&o.enable(7),y.clearcoat&&o.enable(8),y.iridescence&&o.enable(9),y.alphaTest&&o.enable(10),y.vertexColors&&o.enable(11),y.vertexAlphas&&o.enable(12),y.vertexUv1s&&o.enable(13),y.vertexUv2s&&o.enable(14),y.vertexUv3s&&o.enable(15),y.vertexTangents&&o.enable(16),y.anisotropy&&o.enable(17),y.alphaHash&&o.enable(18),y.batching&&o.enable(19),y.dispersion&&o.enable(20),y.batchingColor&&o.enable(21),b.push(o.mask),o.disableAll(),y.fog&&o.enable(0),y.useFog&&o.enable(1),y.flatShading&&o.enable(2),y.logarithmicDepthBuffer&&o.enable(3),y.reverseDepthBuffer&&o.enable(4),y.skinning&&o.enable(5),y.morphTargets&&o.enable(6),y.morphNormals&&o.enable(7),y.morphColors&&o.enable(8),y.premultipliedAlpha&&o.enable(9),y.shadowMapEnabled&&o.enable(10),y.doubleSided&&o.enable(11),y.flipSided&&o.enable(12),y.useDepthPacking&&o.enable(13),y.dithering&&o.enable(14),y.transmission&&o.enable(15),y.sheen&&o.enable(16),y.opaque&&o.enable(17),y.pointsUvs&&o.enable(18),y.decodeVideoTexture&&o.enable(19),y.decodeVideoTextureEmissive&&o.enable(20),y.alphaToCoverage&&o.enable(21),b.push(o.mask)}function S(b){const y=g[b.type];let I;if(y){const W=rn[y];I=yu.clone(W.uniforms)}else I=b.uniforms;return I}function R(b,y){let I;for(let W=0,z=d.length;W<z;W++){const N=d[W];if(N.cacheKey===y){I=N,++I.usedTimes;break}}return I===void 0&&(I=new pm(i,y,b,s),d.push(I)),I}function w(b){if(--b.usedTimes===0){const y=d.indexOf(b);d[y]=d[d.length-1],d.pop(),b.destroy()}}function C(b){l.remove(b)}function D(){l.dispose()}return{getParameters:m,getProgramCacheKey:f,getUniforms:S,acquireProgram:R,releaseProgram:w,releaseShaderCache:C,programs:d,dispose:D}}function vm(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function r(a,o,l){i.get(a)[o]=l}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:s}}function ym(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function fc(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function pc(){const i=[];let e=0;const t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function a(h,p,u,g,_,m){let f=i[e];return f===void 0?(f={id:h.id,object:h,geometry:p,material:u,groupOrder:g,renderOrder:h.renderOrder,z:_,group:m},i[e]=f):(f.id=h.id,f.object=h,f.geometry=p,f.material=u,f.groupOrder=g,f.renderOrder=h.renderOrder,f.z=_,f.group=m),e++,f}function o(h,p,u,g,_,m){const f=a(h,p,u,g,_,m);u.transmission>0?n.push(f):u.transparent===!0?r.push(f):t.push(f)}function l(h,p,u,g,_,m){const f=a(h,p,u,g,_,m);u.transmission>0?n.unshift(f):u.transparent===!0?r.unshift(f):t.unshift(f)}function c(h,p){t.length>1&&t.sort(h||ym),n.length>1&&n.sort(p||fc),r.length>1&&r.sort(p||fc)}function d(){for(let h=e,p=i.length;h<p;h++){const u=i[h];if(u.id===null)break;u.id=null,u.object=null,u.geometry=null,u.material=null,u.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:o,unshift:l,finish:d,sort:c}}function Sm(){let i=new WeakMap;function e(n,r){const s=i.get(n);let a;return s===void 0?(a=new pc,i.set(n,[a])):r>=s.length?(a=new pc,s.push(a)):a=s[r],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function Mm(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new F,color:new Ne};break;case"SpotLight":t={position:new F,direction:new F,color:new Ne,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new F,color:new Ne,distance:0,decay:0};break;case"HemisphereLight":t={direction:new F,skyColor:new Ne,groundColor:new Ne};break;case"RectAreaLight":t={color:new Ne,position:new F,halfWidth:new F,halfHeight:new F};break}return i[e.id]=t,t}}}function bm(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new We};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new We};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new We,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let Em=0;function Tm(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function wm(i){const e=new Mm,t=bm(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new F);const r=new F,s=new rt,a=new rt;function o(c){let d=0,h=0,p=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let u=0,g=0,_=0,m=0,f=0,E=0,M=0,S=0,R=0,w=0,C=0;c.sort(Tm);for(let b=0,y=c.length;b<y;b++){const I=c[b],W=I.color,z=I.intensity,N=I.distance,q=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)d+=W.r*z,h+=W.g*z,p+=W.b*z;else if(I.isLightProbe){for(let G=0;G<9;G++)n.probe[G].addScaledVector(I.sh.coefficients[G],z);C++}else if(I.isDirectionalLight){const G=e.get(I);if(G.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){const ee=I.shadow,X=t.get(I);X.shadowIntensity=ee.intensity,X.shadowBias=ee.bias,X.shadowNormalBias=ee.normalBias,X.shadowRadius=ee.radius,X.shadowMapSize=ee.mapSize,n.directionalShadow[u]=X,n.directionalShadowMap[u]=q,n.directionalShadowMatrix[u]=I.shadow.matrix,E++}n.directional[u]=G,u++}else if(I.isSpotLight){const G=e.get(I);G.position.setFromMatrixPosition(I.matrixWorld),G.color.copy(W).multiplyScalar(z),G.distance=N,G.coneCos=Math.cos(I.angle),G.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),G.decay=I.decay,n.spot[_]=G;const ee=I.shadow;if(I.map&&(n.spotLightMap[R]=I.map,R++,ee.updateMatrices(I),I.castShadow&&w++),n.spotLightMatrix[_]=ee.matrix,I.castShadow){const X=t.get(I);X.shadowIntensity=ee.intensity,X.shadowBias=ee.bias,X.shadowNormalBias=ee.normalBias,X.shadowRadius=ee.radius,X.shadowMapSize=ee.mapSize,n.spotShadow[_]=X,n.spotShadowMap[_]=q,S++}_++}else if(I.isRectAreaLight){const G=e.get(I);G.color.copy(W).multiplyScalar(z),G.halfWidth.set(I.width*.5,0,0),G.halfHeight.set(0,I.height*.5,0),n.rectArea[m]=G,m++}else if(I.isPointLight){const G=e.get(I);if(G.color.copy(I.color).multiplyScalar(I.intensity),G.distance=I.distance,G.decay=I.decay,I.castShadow){const ee=I.shadow,X=t.get(I);X.shadowIntensity=ee.intensity,X.shadowBias=ee.bias,X.shadowNormalBias=ee.normalBias,X.shadowRadius=ee.radius,X.shadowMapSize=ee.mapSize,X.shadowCameraNear=ee.camera.near,X.shadowCameraFar=ee.camera.far,n.pointShadow[g]=X,n.pointShadowMap[g]=q,n.pointShadowMatrix[g]=I.shadow.matrix,M++}n.point[g]=G,g++}else if(I.isHemisphereLight){const G=e.get(I);G.skyColor.copy(I.color).multiplyScalar(z),G.groundColor.copy(I.groundColor).multiplyScalar(z),n.hemi[f]=G,f++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=re.LTC_FLOAT_1,n.rectAreaLTC2=re.LTC_FLOAT_2):(n.rectAreaLTC1=re.LTC_HALF_1,n.rectAreaLTC2=re.LTC_HALF_2)),n.ambient[0]=d,n.ambient[1]=h,n.ambient[2]=p;const D=n.hash;(D.directionalLength!==u||D.pointLength!==g||D.spotLength!==_||D.rectAreaLength!==m||D.hemiLength!==f||D.numDirectionalShadows!==E||D.numPointShadows!==M||D.numSpotShadows!==S||D.numSpotMaps!==R||D.numLightProbes!==C)&&(n.directional.length=u,n.spot.length=_,n.rectArea.length=m,n.point.length=g,n.hemi.length=f,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=S,n.spotShadowMap.length=S,n.directionalShadowMatrix.length=E,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=S+R-w,n.spotLightMap.length=R,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=C,D.directionalLength=u,D.pointLength=g,D.spotLength=_,D.rectAreaLength=m,D.hemiLength=f,D.numDirectionalShadows=E,D.numPointShadows=M,D.numSpotShadows=S,D.numSpotMaps=R,D.numLightProbes=C,n.version=Em++)}function l(c,d){let h=0,p=0,u=0,g=0,_=0;const m=d.matrixWorldInverse;for(let f=0,E=c.length;f<E;f++){const M=c[f];if(M.isDirectionalLight){const S=n.directional[h];S.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),S.direction.sub(r),S.direction.transformDirection(m),h++}else if(M.isSpotLight){const S=n.spot[u];S.position.setFromMatrixPosition(M.matrixWorld),S.position.applyMatrix4(m),S.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),S.direction.sub(r),S.direction.transformDirection(m),u++}else if(M.isRectAreaLight){const S=n.rectArea[g];S.position.setFromMatrixPosition(M.matrixWorld),S.position.applyMatrix4(m),a.identity(),s.copy(M.matrixWorld),s.premultiply(m),a.extractRotation(s),S.halfWidth.set(M.width*.5,0,0),S.halfHeight.set(0,M.height*.5,0),S.halfWidth.applyMatrix4(a),S.halfHeight.applyMatrix4(a),g++}else if(M.isPointLight){const S=n.point[p];S.position.setFromMatrixPosition(M.matrixWorld),S.position.applyMatrix4(m),p++}else if(M.isHemisphereLight){const S=n.hemi[_];S.direction.setFromMatrixPosition(M.matrixWorld),S.direction.transformDirection(m),_++}}}return{setup:o,setupView:l,state:n}}function mc(i){const e=new wm(i),t=[],n=[];function r(d){c.camera=d,t.length=0,n.length=0}function s(d){t.push(d)}function a(d){n.push(d)}function o(){e.setup(t)}function l(d){e.setupView(t,d)}const c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:o,setupLightsView:l,pushLight:s,pushShadow:a}}function Am(i){let e=new WeakMap;function t(r,s=0){const a=e.get(r);let o;return a===void 0?(o=new mc(i),e.set(r,[o])):s>=a.length?(o=new mc(i),a.push(o)):o=a[s],o}function n(){e=new WeakMap}return{get:t,dispose:n}}const Rm=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Cm=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function Im(i,e,t){let n=new Ia;const r=new We,s=new We,a=new at,o=new Iu({depthPacking:Gd}),l=new Pu,c={},d=t.maxTextureSize,h={[Mn]:At,[At]:Mn,[Wt]:Wt},p=new Ln({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new We},radius:{value:4}},vertexShader:Rm,fragmentShader:Cm}),u=p.clone();u.defines.HORIZONTAL_PASS=1;const g=new Ot;g.setAttribute("position",new Jt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new bt(g,p),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Lo;let f=this.type;this.render=function(w,C,D){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;const b=i.getRenderTarget(),y=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),W=i.state;W.setBlending(bn),W.buffers.color.setClear(1,1,1,1),W.buffers.depth.setTest(!0),W.setScissorTest(!1);const z=f!==on&&this.type===on,N=f===on&&this.type!==on;for(let q=0,G=w.length;q<G;q++){const ee=w[q],X=ee.shadow;if(X===void 0){console.warn("THREE.WebGLShadowMap:",ee,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;r.copy(X.mapSize);const oe=X.getFrameExtents();if(r.multiply(oe),s.copy(X.mapSize),(r.x>d||r.y>d)&&(r.x>d&&(s.x=Math.floor(d/oe.x),r.x=s.x*oe.x,X.mapSize.x=s.x),r.y>d&&(s.y=Math.floor(d/oe.y),r.y=s.y*oe.y,X.mapSize.y=s.y)),X.map===null||z===!0||N===!0){const Se=this.type!==on?{minFilter:Xt,magFilter:Xt}:{};X.map!==null&&X.map.dispose(),X.map=new Hn(r.x,r.y,Se),X.map.texture.name=ee.name+".shadowMap",X.camera.updateProjectionMatrix()}i.setRenderTarget(X.map),i.clear();const fe=X.getViewportCount();for(let Se=0;Se<fe;Se++){const Fe=X.getViewport(Se);a.set(s.x*Fe.x,s.y*Fe.y,s.x*Fe.z,s.y*Fe.w),W.viewport(a),X.updateMatrices(ee,Se),n=X.getFrustum(),S(C,D,X.camera,ee,this.type)}X.isPointLightShadow!==!0&&this.type===on&&E(X,D),X.needsUpdate=!1}f=this.type,m.needsUpdate=!1,i.setRenderTarget(b,y,I)};function E(w,C){const D=e.update(_);p.defines.VSM_SAMPLES!==w.blurSamples&&(p.defines.VSM_SAMPLES=w.blurSamples,u.defines.VSM_SAMPLES=w.blurSamples,p.needsUpdate=!0,u.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new Hn(r.x,r.y)),p.uniforms.shadow_pass.value=w.map.texture,p.uniforms.resolution.value=w.mapSize,p.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(C,null,D,p,_,null),u.uniforms.shadow_pass.value=w.mapPass.texture,u.uniforms.resolution.value=w.mapSize,u.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(C,null,D,u,_,null)}function M(w,C,D,b){let y=null;const I=D.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(I!==void 0)y=I;else if(y=D.isPointLight===!0?l:o,i.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0){const W=y.uuid,z=C.uuid;let N=c[W];N===void 0&&(N={},c[W]=N);let q=N[z];q===void 0&&(q=y.clone(),N[z]=q,C.addEventListener("dispose",R)),y=q}if(y.visible=C.visible,y.wireframe=C.wireframe,b===on?y.side=C.shadowSide!==null?C.shadowSide:C.side:y.side=C.shadowSide!==null?C.shadowSide:h[C.side],y.alphaMap=C.alphaMap,y.alphaTest=C.alphaTest,y.map=C.map,y.clipShadows=C.clipShadows,y.clippingPlanes=C.clippingPlanes,y.clipIntersection=C.clipIntersection,y.displacementMap=C.displacementMap,y.displacementScale=C.displacementScale,y.displacementBias=C.displacementBias,y.wireframeLinewidth=C.wireframeLinewidth,y.linewidth=C.linewidth,D.isPointLight===!0&&y.isMeshDistanceMaterial===!0){const W=i.properties.get(y);W.light=D}return y}function S(w,C,D,b,y){if(w.visible===!1)return;if(w.layers.test(C.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&y===on)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,w.matrixWorld);const z=e.update(w),N=w.material;if(Array.isArray(N)){const q=z.groups;for(let G=0,ee=q.length;G<ee;G++){const X=q[G],oe=N[X.materialIndex];if(oe&&oe.visible){const fe=M(w,oe,b,y);w.onBeforeShadow(i,w,C,D,z,fe,X),i.renderBufferDirect(D,null,z,fe,w,X),w.onAfterShadow(i,w,C,D,z,fe,X)}}}else if(N.visible){const q=M(w,N,b,y);w.onBeforeShadow(i,w,C,D,z,q,null),i.renderBufferDirect(D,null,z,q,w,null),w.onAfterShadow(i,w,C,D,z,q,null)}}const W=w.children;for(let z=0,N=W.length;z<N;z++)S(W[z],C,D,b,y)}function R(w){w.target.removeEventListener("dispose",R);for(const D in c){const b=c[D],y=w.target.uuid;y in b&&(b[y].dispose(),delete b[y])}}}const Pm={[ps]:ms,[gs]:vs,[_s]:ys,[si]:xs,[ms]:ps,[vs]:gs,[ys]:_s,[xs]:si};function Lm(i,e){function t(){let P=!1;const se=new at;let $=null;const Z=new at(0,0,0,0);return{setMask:function(ue){$!==ue&&!P&&(i.colorMask(ue,ue,ue,ue),$=ue)},setLocked:function(ue){P=ue},setClear:function(ue,de,Le,ot,Et){Et===!0&&(ue*=ot,de*=ot,Le*=ot),se.set(ue,de,Le,ot),Z.equals(se)===!1&&(i.clearColor(ue,de,Le,ot),Z.copy(se))},reset:function(){P=!1,$=null,Z.set(-1,0,0,0)}}}function n(){let P=!1,se=!1,$=null,Z=null,ue=null;return{setReversed:function(de){if(se!==de){const Le=e.get("EXT_clip_control");se?Le.clipControlEXT(Le.LOWER_LEFT_EXT,Le.ZERO_TO_ONE_EXT):Le.clipControlEXT(Le.LOWER_LEFT_EXT,Le.NEGATIVE_ONE_TO_ONE_EXT);const ot=ue;ue=null,this.setClear(ot)}se=de},getReversed:function(){return se},setTest:function(de){de?le(i.DEPTH_TEST):Te(i.DEPTH_TEST)},setMask:function(de){$!==de&&!P&&(i.depthMask(de),$=de)},setFunc:function(de){if(se&&(de=Pm[de]),Z!==de){switch(de){case ps:i.depthFunc(i.NEVER);break;case ms:i.depthFunc(i.ALWAYS);break;case gs:i.depthFunc(i.LESS);break;case si:i.depthFunc(i.LEQUAL);break;case _s:i.depthFunc(i.EQUAL);break;case xs:i.depthFunc(i.GEQUAL);break;case vs:i.depthFunc(i.GREATER);break;case ys:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Z=de}},setLocked:function(de){P=de},setClear:function(de){ue!==de&&(se&&(de=1-de),i.clearDepth(de),ue=de)},reset:function(){P=!1,$=null,Z=null,ue=null,se=!1}}}function r(){let P=!1,se=null,$=null,Z=null,ue=null,de=null,Le=null,ot=null,Et=null;return{setTest:function(je){P||(je?le(i.STENCIL_TEST):Te(i.STENCIL_TEST))},setMask:function(je){se!==je&&!P&&(i.stencilMask(je),se=je)},setFunc:function(je,Qt,_n){($!==je||Z!==Qt||ue!==_n)&&(i.stencilFunc(je,Qt,_n),$=je,Z=Qt,ue=_n)},setOp:function(je,Qt,_n){(de!==je||Le!==Qt||ot!==_n)&&(i.stencilOp(je,Qt,_n),de=je,Le=Qt,ot=_n)},setLocked:function(je){P=je},setClear:function(je){Et!==je&&(i.clearStencil(je),Et=je)},reset:function(){P=!1,se=null,$=null,Z=null,ue=null,de=null,Le=null,ot=null,Et=null}}}const s=new t,a=new n,o=new r,l=new WeakMap,c=new WeakMap;let d={},h={},p=new WeakMap,u=[],g=null,_=!1,m=null,f=null,E=null,M=null,S=null,R=null,w=null,C=new Ne(0,0,0),D=0,b=!1,y=null,I=null,W=null,z=null,N=null;const q=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let G=!1,ee=0;const X=i.getParameter(i.VERSION);X.indexOf("WebGL")!==-1?(ee=parseFloat(/^WebGL (\d)/.exec(X)[1]),G=ee>=1):X.indexOf("OpenGL ES")!==-1&&(ee=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),G=ee>=2);let oe=null,fe={};const Se=i.getParameter(i.SCISSOR_BOX),Fe=i.getParameter(i.VIEWPORT),Qe=new at().fromArray(Se),K=new at().fromArray(Fe);function ie(P,se,$,Z){const ue=new Uint8Array(4),de=i.createTexture();i.bindTexture(P,de),i.texParameteri(P,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(P,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Le=0;Le<$;Le++)P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY?i.texImage3D(se,0,i.RGBA,1,1,Z,0,i.RGBA,i.UNSIGNED_BYTE,ue):i.texImage2D(se+Le,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ue);return de}const xe={};xe[i.TEXTURE_2D]=ie(i.TEXTURE_2D,i.TEXTURE_2D,1),xe[i.TEXTURE_CUBE_MAP]=ie(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),xe[i.TEXTURE_2D_ARRAY]=ie(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),xe[i.TEXTURE_3D]=ie(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),le(i.DEPTH_TEST),a.setFunc(si),ke(!1),ze(Po),le(i.CULL_FACE),A(bn);function le(P){d[P]!==!0&&(i.enable(P),d[P]=!0)}function Te(P){d[P]!==!1&&(i.disable(P),d[P]=!1)}function qe(P,se){return h[P]!==se?(i.bindFramebuffer(P,se),h[P]=se,P===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=se),P===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=se),!0):!1}function Ae(P,se){let $=u,Z=!1;if(P){$=p.get(se),$===void 0&&($=[],p.set(se,$));const ue=P.textures;if($.length!==ue.length||$[0]!==i.COLOR_ATTACHMENT0){for(let de=0,Le=ue.length;de<Le;de++)$[de]=i.COLOR_ATTACHMENT0+de;$.length=ue.length,Z=!0}}else $[0]!==i.BACK&&($[0]=i.BACK,Z=!0);Z&&i.drawBuffers($)}function ct(P){return g!==P?(i.useProgram(P),g=P,!0):!1}const st={[On]:i.FUNC_ADD,[md]:i.FUNC_SUBTRACT,[gd]:i.FUNC_REVERSE_SUBTRACT};st[_d]=i.MIN,st[xd]=i.MAX;const Be={[vd]:i.ZERO,[yd]:i.ONE,[Sd]:i.SRC_COLOR,[hs]:i.SRC_ALPHA,[Ad]:i.SRC_ALPHA_SATURATE,[Td]:i.DST_COLOR,[bd]:i.DST_ALPHA,[Md]:i.ONE_MINUS_SRC_COLOR,[fs]:i.ONE_MINUS_SRC_ALPHA,[wd]:i.ONE_MINUS_DST_COLOR,[Ed]:i.ONE_MINUS_DST_ALPHA,[Rd]:i.CONSTANT_COLOR,[Cd]:i.ONE_MINUS_CONSTANT_COLOR,[Id]:i.CONSTANT_ALPHA,[Pd]:i.ONE_MINUS_CONSTANT_ALPHA};function A(P,se,$,Z,ue,de,Le,ot,Et,je){if(P===bn){_===!0&&(Te(i.BLEND),_=!1);return}if(_===!1&&(le(i.BLEND),_=!0),P!==pd){if(P!==m||je!==b){if((f!==On||S!==On)&&(i.blendEquation(i.FUNC_ADD),f=On,S=On),je)switch(P){case ri:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Uo:i.blendFunc(i.ONE,i.ONE);break;case No:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Fo:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",P);break}else switch(P){case ri:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Uo:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case No:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Fo:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",P);break}E=null,M=null,R=null,w=null,C.set(0,0,0),D=0,m=P,b=je}return}ue=ue||se,de=de||$,Le=Le||Z,(se!==f||ue!==S)&&(i.blendEquationSeparate(st[se],st[ue]),f=se,S=ue),($!==E||Z!==M||de!==R||Le!==w)&&(i.blendFuncSeparate(Be[$],Be[Z],Be[de],Be[Le]),E=$,M=Z,R=de,w=Le),(ot.equals(C)===!1||Et!==D)&&(i.blendColor(ot.r,ot.g,ot.b,Et),C.copy(ot),D=Et),m=P,b=!1}function zt(P,se){P.side===Wt?Te(i.CULL_FACE):le(i.CULL_FACE);let $=P.side===At;se&&($=!$),ke($),P.blending===ri&&P.transparent===!1?A(bn):A(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),a.setFunc(P.depthFunc),a.setTest(P.depthTest),a.setMask(P.depthWrite),s.setMask(P.colorWrite);const Z=P.stencilWrite;o.setTest(Z),Z&&(o.setMask(P.stencilWriteMask),o.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),o.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),nt(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?le(i.SAMPLE_ALPHA_TO_COVERAGE):Te(i.SAMPLE_ALPHA_TO_COVERAGE)}function ke(P){y!==P&&(P?i.frontFace(i.CW):i.frontFace(i.CCW),y=P)}function ze(P){P!==hd?(le(i.CULL_FACE),P!==I&&(P===Po?i.cullFace(i.BACK):P===fd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Te(i.CULL_FACE),I=P}function Me(P){P!==W&&(G&&i.lineWidth(P),W=P)}function nt(P,se,$){P?(le(i.POLYGON_OFFSET_FILL),(z!==se||N!==$)&&(i.polygonOffset(se,$),z=se,N=$)):Te(i.POLYGON_OFFSET_FILL)}function ye(P){P?le(i.SCISSOR_TEST):Te(i.SCISSOR_TEST)}function T(P){P===void 0&&(P=i.TEXTURE0+q-1),oe!==P&&(i.activeTexture(P),oe=P)}function x(P,se,$){$===void 0&&(oe===null?$=i.TEXTURE0+q-1:$=oe);let Z=fe[$];Z===void 0&&(Z={type:void 0,texture:void 0},fe[$]=Z),(Z.type!==P||Z.texture!==se)&&(oe!==$&&(i.activeTexture($),oe=$),i.bindTexture(P,se||xe[P]),Z.type=P,Z.texture=se)}function O(){const P=fe[oe];P!==void 0&&P.type!==void 0&&(i.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function j(){try{i.compressedTexImage2D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function Q(){try{i.compressedTexImage3D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function Y(){try{i.texSubImage2D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function ve(){try{i.texSubImage3D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function ce(){try{i.compressedTexSubImage2D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function pe(){try{i.compressedTexSubImage3D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function Ge(){try{i.texStorage2D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function ne(){try{i.texStorage3D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function me(){try{i.texImage2D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function we(){try{i.texImage3D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function Re(P){Qe.equals(P)===!1&&(i.scissor(P.x,P.y,P.z,P.w),Qe.copy(P))}function ge(P){K.equals(P)===!1&&(i.viewport(P.x,P.y,P.z,P.w),K.copy(P))}function He(P,se){let $=c.get(se);$===void 0&&($=new WeakMap,c.set(se,$));let Z=$.get(P);Z===void 0&&(Z=i.getUniformBlockIndex(se,P.name),$.set(P,Z))}function Ue(P,se){const Z=c.get(se).get(P);l.get(se)!==Z&&(i.uniformBlockBinding(se,Z,P.__bindingPointIndex),l.set(se,Z))}function et(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),d={},oe=null,fe={},h={},p=new WeakMap,u=[],g=null,_=!1,m=null,f=null,E=null,M=null,S=null,R=null,w=null,C=new Ne(0,0,0),D=0,b=!1,y=null,I=null,W=null,z=null,N=null,Qe.set(0,0,i.canvas.width,i.canvas.height),K.set(0,0,i.canvas.width,i.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:le,disable:Te,bindFramebuffer:qe,drawBuffers:Ae,useProgram:ct,setBlending:A,setMaterial:zt,setFlipSided:ke,setCullFace:ze,setLineWidth:Me,setPolygonOffset:nt,setScissorTest:ye,activeTexture:T,bindTexture:x,unbindTexture:O,compressedTexImage2D:j,compressedTexImage3D:Q,texImage2D:me,texImage3D:we,updateUBOMapping:He,uniformBlockBinding:Ue,texStorage2D:Ge,texStorage3D:ne,texSubImage2D:Y,texSubImage3D:ve,compressedTexSubImage2D:ce,compressedTexSubImage3D:pe,scissor:Re,viewport:ge,reset:et}}function Dm(i,e,t,n,r,s,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new We,d=new WeakMap;let h;const p=new WeakMap;let u=!1;try{u=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(T,x){return u?new OffscreenCanvas(T,x):Xi("canvas")}function _(T,x,O){let j=1;const Q=ye(T);if((Q.width>O||Q.height>O)&&(j=O/Math.max(Q.width,Q.height)),j<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){const Y=Math.floor(j*Q.width),ve=Math.floor(j*Q.height);h===void 0&&(h=g(Y,ve));const ce=x?g(Y,ve):h;return ce.width=Y,ce.height=ve,ce.getContext("2d").drawImage(T,0,0,Y,ve),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+Y+"x"+ve+")."),ce}else return"data"in T&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),T;return T}function m(T){return T.generateMipmaps}function f(T){i.generateMipmap(T)}function E(T){return T.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?i.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(T,x,O,j,Q=!1){if(T!==null){if(i[T]!==void 0)return i[T];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let Y=x;if(x===i.RED&&(O===i.FLOAT&&(Y=i.R32F),O===i.HALF_FLOAT&&(Y=i.R16F),O===i.UNSIGNED_BYTE&&(Y=i.R8)),x===i.RED_INTEGER&&(O===i.UNSIGNED_BYTE&&(Y=i.R8UI),O===i.UNSIGNED_SHORT&&(Y=i.R16UI),O===i.UNSIGNED_INT&&(Y=i.R32UI),O===i.BYTE&&(Y=i.R8I),O===i.SHORT&&(Y=i.R16I),O===i.INT&&(Y=i.R32I)),x===i.RG&&(O===i.FLOAT&&(Y=i.RG32F),O===i.HALF_FLOAT&&(Y=i.RG16F),O===i.UNSIGNED_BYTE&&(Y=i.RG8)),x===i.RG_INTEGER&&(O===i.UNSIGNED_BYTE&&(Y=i.RG8UI),O===i.UNSIGNED_SHORT&&(Y=i.RG16UI),O===i.UNSIGNED_INT&&(Y=i.RG32UI),O===i.BYTE&&(Y=i.RG8I),O===i.SHORT&&(Y=i.RG16I),O===i.INT&&(Y=i.RG32I)),x===i.RGB_INTEGER&&(O===i.UNSIGNED_BYTE&&(Y=i.RGB8UI),O===i.UNSIGNED_SHORT&&(Y=i.RGB16UI),O===i.UNSIGNED_INT&&(Y=i.RGB32UI),O===i.BYTE&&(Y=i.RGB8I),O===i.SHORT&&(Y=i.RGB16I),O===i.INT&&(Y=i.RGB32I)),x===i.RGBA_INTEGER&&(O===i.UNSIGNED_BYTE&&(Y=i.RGBA8UI),O===i.UNSIGNED_SHORT&&(Y=i.RGBA16UI),O===i.UNSIGNED_INT&&(Y=i.RGBA32UI),O===i.BYTE&&(Y=i.RGBA8I),O===i.SHORT&&(Y=i.RGBA16I),O===i.INT&&(Y=i.RGBA32I)),x===i.RGB&&O===i.UNSIGNED_INT_5_9_9_9_REV&&(Y=i.RGB9_E5),x===i.RGBA){const ve=Q?vr:Xe.getTransfer(j);O===i.FLOAT&&(Y=i.RGBA32F),O===i.HALF_FLOAT&&(Y=i.RGBA16F),O===i.UNSIGNED_BYTE&&(Y=ve===Je?i.SRGB8_ALPHA8:i.RGBA8),O===i.UNSIGNED_SHORT_4_4_4_4&&(Y=i.RGBA4),O===i.UNSIGNED_SHORT_5_5_5_1&&(Y=i.RGB5_A1)}return(Y===i.R16F||Y===i.R32F||Y===i.RG16F||Y===i.RG32F||Y===i.RGBA16F||Y===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Y}function S(T,x){let O;return T?x===null||x===kn||x===li?O=i.DEPTH24_STENCIL8:x===cn?O=i.DEPTH32F_STENCIL8:x===Hi&&(O=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===kn||x===li?O=i.DEPTH_COMPONENT24:x===cn?O=i.DEPTH_COMPONENT32F:x===Hi&&(O=i.DEPTH_COMPONENT16),O}function R(T,x){return m(T)===!0||T.isFramebufferTexture&&T.minFilter!==Xt&&T.minFilter!==$t?Math.log2(Math.max(x.width,x.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?x.mipmaps.length:1}function w(T){const x=T.target;x.removeEventListener("dispose",w),D(x),x.isVideoTexture&&d.delete(x)}function C(T){const x=T.target;x.removeEventListener("dispose",C),y(x)}function D(T){const x=n.get(T);if(x.__webglInit===void 0)return;const O=T.source,j=p.get(O);if(j){const Q=j[x.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&b(T),Object.keys(j).length===0&&p.delete(O)}n.remove(T)}function b(T){const x=n.get(T);i.deleteTexture(x.__webglTexture);const O=T.source,j=p.get(O);delete j[x.__cacheKey],a.memory.textures--}function y(T){const x=n.get(T);if(T.depthTexture&&(T.depthTexture.dispose(),n.remove(T.depthTexture)),T.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(x.__webglFramebuffer[j]))for(let Q=0;Q<x.__webglFramebuffer[j].length;Q++)i.deleteFramebuffer(x.__webglFramebuffer[j][Q]);else i.deleteFramebuffer(x.__webglFramebuffer[j]);x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer[j])}else{if(Array.isArray(x.__webglFramebuffer))for(let j=0;j<x.__webglFramebuffer.length;j++)i.deleteFramebuffer(x.__webglFramebuffer[j]);else i.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&i.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let j=0;j<x.__webglColorRenderbuffer.length;j++)x.__webglColorRenderbuffer[j]&&i.deleteRenderbuffer(x.__webglColorRenderbuffer[j]);x.__webglDepthRenderbuffer&&i.deleteRenderbuffer(x.__webglDepthRenderbuffer)}const O=T.textures;for(let j=0,Q=O.length;j<Q;j++){const Y=n.get(O[j]);Y.__webglTexture&&(i.deleteTexture(Y.__webglTexture),a.memory.textures--),n.remove(O[j])}n.remove(T)}let I=0;function W(){I=0}function z(){const T=I;return T>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+r.maxTextures),I+=1,T}function N(T){const x=[];return x.push(T.wrapS),x.push(T.wrapT),x.push(T.wrapR||0),x.push(T.magFilter),x.push(T.minFilter),x.push(T.anisotropy),x.push(T.internalFormat),x.push(T.format),x.push(T.type),x.push(T.generateMipmaps),x.push(T.premultiplyAlpha),x.push(T.flipY),x.push(T.unpackAlignment),x.push(T.colorSpace),x.join()}function q(T,x){const O=n.get(T);if(T.isVideoTexture&&Me(T),T.isRenderTargetTexture===!1&&T.version>0&&O.__version!==T.version){const j=T.image;if(j===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{K(O,T,x);return}}t.bindTexture(i.TEXTURE_2D,O.__webglTexture,i.TEXTURE0+x)}function G(T,x){const O=n.get(T);if(T.version>0&&O.__version!==T.version){K(O,T,x);return}t.bindTexture(i.TEXTURE_2D_ARRAY,O.__webglTexture,i.TEXTURE0+x)}function ee(T,x){const O=n.get(T);if(T.version>0&&O.__version!==T.version){K(O,T,x);return}t.bindTexture(i.TEXTURE_3D,O.__webglTexture,i.TEXTURE0+x)}function X(T,x){const O=n.get(T);if(T.version>0&&O.__version!==T.version){ie(O,T,x);return}t.bindTexture(i.TEXTURE_CUBE_MAP,O.__webglTexture,i.TEXTURE0+x)}const oe={[bs]:i.REPEAT,[Bn]:i.CLAMP_TO_EDGE,[Es]:i.MIRRORED_REPEAT},fe={[Xt]:i.NEAREST,[zd]:i.NEAREST_MIPMAP_NEAREST,[fr]:i.NEAREST_MIPMAP_LINEAR,[$t]:i.LINEAR,[Ts]:i.LINEAR_MIPMAP_NEAREST,[Tn]:i.LINEAR_MIPMAP_LINEAR},Se={[Wd]:i.NEVER,[jd]:i.ALWAYS,[Xd]:i.LESS,[Jo]:i.LEQUAL,[$d]:i.EQUAL,[Kd]:i.GEQUAL,[qd]:i.GREATER,[Yd]:i.NOTEQUAL};function Fe(T,x){if(x.type===cn&&e.has("OES_texture_float_linear")===!1&&(x.magFilter===$t||x.magFilter===Ts||x.magFilter===fr||x.magFilter===Tn||x.minFilter===$t||x.minFilter===Ts||x.minFilter===fr||x.minFilter===Tn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(T,i.TEXTURE_WRAP_S,oe[x.wrapS]),i.texParameteri(T,i.TEXTURE_WRAP_T,oe[x.wrapT]),(T===i.TEXTURE_3D||T===i.TEXTURE_2D_ARRAY)&&i.texParameteri(T,i.TEXTURE_WRAP_R,oe[x.wrapR]),i.texParameteri(T,i.TEXTURE_MAG_FILTER,fe[x.magFilter]),i.texParameteri(T,i.TEXTURE_MIN_FILTER,fe[x.minFilter]),x.compareFunction&&(i.texParameteri(T,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(T,i.TEXTURE_COMPARE_FUNC,Se[x.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===Xt||x.minFilter!==fr&&x.minFilter!==Tn||x.type===cn&&e.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||n.get(x).__currentAnisotropy){const O=e.get("EXT_texture_filter_anisotropic");i.texParameterf(T,O.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,r.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy}}}function Qe(T,x){let O=!1;T.__webglInit===void 0&&(T.__webglInit=!0,x.addEventListener("dispose",w));const j=x.source;let Q=p.get(j);Q===void 0&&(Q={},p.set(j,Q));const Y=N(x);if(Y!==T.__cacheKey){Q[Y]===void 0&&(Q[Y]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,O=!0),Q[Y].usedTimes++;const ve=Q[T.__cacheKey];ve!==void 0&&(Q[T.__cacheKey].usedTimes--,ve.usedTimes===0&&b(x)),T.__cacheKey=Y,T.__webglTexture=Q[Y].texture}return O}function K(T,x,O){let j=i.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(j=i.TEXTURE_2D_ARRAY),x.isData3DTexture&&(j=i.TEXTURE_3D);const Q=Qe(T,x),Y=x.source;t.bindTexture(j,T.__webglTexture,i.TEXTURE0+O);const ve=n.get(Y);if(Y.version!==ve.__version||Q===!0){t.activeTexture(i.TEXTURE0+O);const ce=Xe.getPrimaries(Xe.workingColorSpace),pe=x.colorSpace===wn?null:Xe.getPrimaries(x.colorSpace),Ge=x.colorSpace===wn||ce===pe?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ge);let ne=_(x.image,!1,r.maxTextureSize);ne=nt(x,ne);const me=s.convert(x.format,x.colorSpace),we=s.convert(x.type);let Re=M(x.internalFormat,me,we,x.colorSpace,x.isVideoTexture);Fe(j,x);let ge;const He=x.mipmaps,Ue=x.isVideoTexture!==!0,et=ve.__version===void 0||Q===!0,P=Y.dataReady,se=R(x,ne);if(x.isDepthTexture)Re=S(x.format===di,x.type),et&&(Ue?t.texStorage2D(i.TEXTURE_2D,1,Re,ne.width,ne.height):t.texImage2D(i.TEXTURE_2D,0,Re,ne.width,ne.height,0,me,we,null));else if(x.isDataTexture)if(He.length>0){Ue&&et&&t.texStorage2D(i.TEXTURE_2D,se,Re,He[0].width,He[0].height);for(let $=0,Z=He.length;$<Z;$++)ge=He[$],Ue?P&&t.texSubImage2D(i.TEXTURE_2D,$,0,0,ge.width,ge.height,me,we,ge.data):t.texImage2D(i.TEXTURE_2D,$,Re,ge.width,ge.height,0,me,we,ge.data);x.generateMipmaps=!1}else Ue?(et&&t.texStorage2D(i.TEXTURE_2D,se,Re,ne.width,ne.height),P&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ne.width,ne.height,me,we,ne.data)):t.texImage2D(i.TEXTURE_2D,0,Re,ne.width,ne.height,0,me,we,ne.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){Ue&&et&&t.texStorage3D(i.TEXTURE_2D_ARRAY,se,Re,He[0].width,He[0].height,ne.depth);for(let $=0,Z=He.length;$<Z;$++)if(ge=He[$],x.format!==qt)if(me!==null)if(Ue){if(P)if(x.layerUpdates.size>0){const ue=zl(ge.width,ge.height,x.format,x.type);for(const de of x.layerUpdates){const Le=ge.data.subarray(de*ue/ge.data.BYTES_PER_ELEMENT,(de+1)*ue/ge.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,$,0,0,de,ge.width,ge.height,1,me,Le)}x.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,$,0,0,0,ge.width,ge.height,ne.depth,me,ge.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,$,Re,ge.width,ge.height,ne.depth,0,ge.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ue?P&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,$,0,0,0,ge.width,ge.height,ne.depth,me,we,ge.data):t.texImage3D(i.TEXTURE_2D_ARRAY,$,Re,ge.width,ge.height,ne.depth,0,me,we,ge.data)}else{Ue&&et&&t.texStorage2D(i.TEXTURE_2D,se,Re,He[0].width,He[0].height);for(let $=0,Z=He.length;$<Z;$++)ge=He[$],x.format!==qt?me!==null?Ue?P&&t.compressedTexSubImage2D(i.TEXTURE_2D,$,0,0,ge.width,ge.height,me,ge.data):t.compressedTexImage2D(i.TEXTURE_2D,$,Re,ge.width,ge.height,0,ge.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ue?P&&t.texSubImage2D(i.TEXTURE_2D,$,0,0,ge.width,ge.height,me,we,ge.data):t.texImage2D(i.TEXTURE_2D,$,Re,ge.width,ge.height,0,me,we,ge.data)}else if(x.isDataArrayTexture)if(Ue){if(et&&t.texStorage3D(i.TEXTURE_2D_ARRAY,se,Re,ne.width,ne.height,ne.depth),P)if(x.layerUpdates.size>0){const $=zl(ne.width,ne.height,x.format,x.type);for(const Z of x.layerUpdates){const ue=ne.data.subarray(Z*$/ne.data.BYTES_PER_ELEMENT,(Z+1)*$/ne.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Z,ne.width,ne.height,1,me,we,ue)}x.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ne.width,ne.height,ne.depth,me,we,ne.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Re,ne.width,ne.height,ne.depth,0,me,we,ne.data);else if(x.isData3DTexture)Ue?(et&&t.texStorage3D(i.TEXTURE_3D,se,Re,ne.width,ne.height,ne.depth),P&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ne.width,ne.height,ne.depth,me,we,ne.data)):t.texImage3D(i.TEXTURE_3D,0,Re,ne.width,ne.height,ne.depth,0,me,we,ne.data);else if(x.isFramebufferTexture){if(et)if(Ue)t.texStorage2D(i.TEXTURE_2D,se,Re,ne.width,ne.height);else{let $=ne.width,Z=ne.height;for(let ue=0;ue<se;ue++)t.texImage2D(i.TEXTURE_2D,ue,Re,$,Z,0,me,we,null),$>>=1,Z>>=1}}else if(He.length>0){if(Ue&&et){const $=ye(He[0]);t.texStorage2D(i.TEXTURE_2D,se,Re,$.width,$.height)}for(let $=0,Z=He.length;$<Z;$++)ge=He[$],Ue?P&&t.texSubImage2D(i.TEXTURE_2D,$,0,0,me,we,ge):t.texImage2D(i.TEXTURE_2D,$,Re,me,we,ge);x.generateMipmaps=!1}else if(Ue){if(et){const $=ye(ne);t.texStorage2D(i.TEXTURE_2D,se,Re,$.width,$.height)}P&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,me,we,ne)}else t.texImage2D(i.TEXTURE_2D,0,Re,me,we,ne);m(x)&&f(j),ve.__version=Y.version,x.onUpdate&&x.onUpdate(x)}T.__version=x.version}function ie(T,x,O){if(x.image.length!==6)return;const j=Qe(T,x),Q=x.source;t.bindTexture(i.TEXTURE_CUBE_MAP,T.__webglTexture,i.TEXTURE0+O);const Y=n.get(Q);if(Q.version!==Y.__version||j===!0){t.activeTexture(i.TEXTURE0+O);const ve=Xe.getPrimaries(Xe.workingColorSpace),ce=x.colorSpace===wn?null:Xe.getPrimaries(x.colorSpace),pe=x.colorSpace===wn||ve===ce?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,pe);const Ge=x.isCompressedTexture||x.image[0].isCompressedTexture,ne=x.image[0]&&x.image[0].isDataTexture,me=[];for(let Z=0;Z<6;Z++)!Ge&&!ne?me[Z]=_(x.image[Z],!0,r.maxCubemapSize):me[Z]=ne?x.image[Z].image:x.image[Z],me[Z]=nt(x,me[Z]);const we=me[0],Re=s.convert(x.format,x.colorSpace),ge=s.convert(x.type),He=M(x.internalFormat,Re,ge,x.colorSpace),Ue=x.isVideoTexture!==!0,et=Y.__version===void 0||j===!0,P=Q.dataReady;let se=R(x,we);Fe(i.TEXTURE_CUBE_MAP,x);let $;if(Ge){Ue&&et&&t.texStorage2D(i.TEXTURE_CUBE_MAP,se,He,we.width,we.height);for(let Z=0;Z<6;Z++){$=me[Z].mipmaps;for(let ue=0;ue<$.length;ue++){const de=$[ue];x.format!==qt?Re!==null?Ue?P&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ue,0,0,de.width,de.height,Re,de.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ue,He,de.width,de.height,0,de.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ue?P&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ue,0,0,de.width,de.height,Re,ge,de.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ue,He,de.width,de.height,0,Re,ge,de.data)}}}else{if($=x.mipmaps,Ue&&et){$.length>0&&se++;const Z=ye(me[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,se,He,Z.width,Z.height)}for(let Z=0;Z<6;Z++)if(ne){Ue?P&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,me[Z].width,me[Z].height,Re,ge,me[Z].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,He,me[Z].width,me[Z].height,0,Re,ge,me[Z].data);for(let ue=0;ue<$.length;ue++){const Le=$[ue].image[Z].image;Ue?P&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ue+1,0,0,Le.width,Le.height,Re,ge,Le.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ue+1,He,Le.width,Le.height,0,Re,ge,Le.data)}}else{Ue?P&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,Re,ge,me[Z]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,He,Re,ge,me[Z]);for(let ue=0;ue<$.length;ue++){const de=$[ue];Ue?P&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ue+1,0,0,Re,ge,de.image[Z]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ue+1,He,Re,ge,de.image[Z])}}}m(x)&&f(i.TEXTURE_CUBE_MAP),Y.__version=Q.version,x.onUpdate&&x.onUpdate(x)}T.__version=x.version}function xe(T,x,O,j,Q,Y){const ve=s.convert(O.format,O.colorSpace),ce=s.convert(O.type),pe=M(O.internalFormat,ve,ce,O.colorSpace),Ge=n.get(x),ne=n.get(O);if(ne.__renderTarget=x,!Ge.__hasExternalTextures){const me=Math.max(1,x.width>>Y),we=Math.max(1,x.height>>Y);Q===i.TEXTURE_3D||Q===i.TEXTURE_2D_ARRAY?t.texImage3D(Q,Y,pe,me,we,x.depth,0,ve,ce,null):t.texImage2D(Q,Y,pe,me,we,0,ve,ce,null)}t.bindFramebuffer(i.FRAMEBUFFER,T),ze(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,j,Q,ne.__webglTexture,0,ke(x)):(Q===i.TEXTURE_2D||Q>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,j,Q,ne.__webglTexture,Y),t.bindFramebuffer(i.FRAMEBUFFER,null)}function le(T,x,O){if(i.bindRenderbuffer(i.RENDERBUFFER,T),x.depthBuffer){const j=x.depthTexture,Q=j&&j.isDepthTexture?j.type:null,Y=S(x.stencilBuffer,Q),ve=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ce=ke(x);ze(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ce,Y,x.width,x.height):O?i.renderbufferStorageMultisample(i.RENDERBUFFER,ce,Y,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,Y,x.width,x.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ve,i.RENDERBUFFER,T)}else{const j=x.textures;for(let Q=0;Q<j.length;Q++){const Y=j[Q],ve=s.convert(Y.format,Y.colorSpace),ce=s.convert(Y.type),pe=M(Y.internalFormat,ve,ce,Y.colorSpace),Ge=ke(x);O&&ze(x)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ge,pe,x.width,x.height):ze(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ge,pe,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,pe,x.width,x.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Te(T,x){if(x&&x.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,T),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const j=n.get(x.depthTexture);j.__renderTarget=x,(!j.__webglTexture||x.depthTexture.image.width!==x.width||x.depthTexture.image.height!==x.height)&&(x.depthTexture.image.width=x.width,x.depthTexture.image.height=x.height,x.depthTexture.needsUpdate=!0),q(x.depthTexture,0);const Q=j.__webglTexture,Y=ke(x);if(x.depthTexture.format===ci)ze(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Q,0,Y):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Q,0);else if(x.depthTexture.format===di)ze(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Q,0,Y):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Q,0);else throw new Error("Unknown depthTexture format")}function qe(T){const x=n.get(T),O=T.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==T.depthTexture){const j=T.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),j){const Q=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,j.removeEventListener("dispose",Q)};j.addEventListener("dispose",Q),x.__depthDisposeCallback=Q}x.__boundDepthTexture=j}if(T.depthTexture&&!x.__autoAllocateDepthBuffer){if(O)throw new Error("target.depthTexture not supported in Cube render targets");Te(x.__webglFramebuffer,T)}else if(O){x.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[j]),x.__webglDepthbuffer[j]===void 0)x.__webglDepthbuffer[j]=i.createRenderbuffer(),le(x.__webglDepthbuffer[j],T,!1);else{const Q=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Y=x.__webglDepthbuffer[j];i.bindRenderbuffer(i.RENDERBUFFER,Y),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,Y)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=i.createRenderbuffer(),le(x.__webglDepthbuffer,T,!1);else{const j=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Q=x.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Q),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,Q)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ae(T,x,O){const j=n.get(T);x!==void 0&&xe(j.__webglFramebuffer,T,T.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),O!==void 0&&qe(T)}function ct(T){const x=T.texture,O=n.get(T),j=n.get(x);T.addEventListener("dispose",C);const Q=T.textures,Y=T.isWebGLCubeRenderTarget===!0,ve=Q.length>1;if(ve||(j.__webglTexture===void 0&&(j.__webglTexture=i.createTexture()),j.__version=x.version,a.memory.textures++),Y){O.__webglFramebuffer=[];for(let ce=0;ce<6;ce++)if(x.mipmaps&&x.mipmaps.length>0){O.__webglFramebuffer[ce]=[];for(let pe=0;pe<x.mipmaps.length;pe++)O.__webglFramebuffer[ce][pe]=i.createFramebuffer()}else O.__webglFramebuffer[ce]=i.createFramebuffer()}else{if(x.mipmaps&&x.mipmaps.length>0){O.__webglFramebuffer=[];for(let ce=0;ce<x.mipmaps.length;ce++)O.__webglFramebuffer[ce]=i.createFramebuffer()}else O.__webglFramebuffer=i.createFramebuffer();if(ve)for(let ce=0,pe=Q.length;ce<pe;ce++){const Ge=n.get(Q[ce]);Ge.__webglTexture===void 0&&(Ge.__webglTexture=i.createTexture(),a.memory.textures++)}if(T.samples>0&&ze(T)===!1){O.__webglMultisampledFramebuffer=i.createFramebuffer(),O.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let ce=0;ce<Q.length;ce++){const pe=Q[ce];O.__webglColorRenderbuffer[ce]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,O.__webglColorRenderbuffer[ce]);const Ge=s.convert(pe.format,pe.colorSpace),ne=s.convert(pe.type),me=M(pe.internalFormat,Ge,ne,pe.colorSpace,T.isXRRenderTarget===!0),we=ke(T);i.renderbufferStorageMultisample(i.RENDERBUFFER,we,me,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ce,i.RENDERBUFFER,O.__webglColorRenderbuffer[ce])}i.bindRenderbuffer(i.RENDERBUFFER,null),T.depthBuffer&&(O.__webglDepthRenderbuffer=i.createRenderbuffer(),le(O.__webglDepthRenderbuffer,T,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Y){t.bindTexture(i.TEXTURE_CUBE_MAP,j.__webglTexture),Fe(i.TEXTURE_CUBE_MAP,x);for(let ce=0;ce<6;ce++)if(x.mipmaps&&x.mipmaps.length>0)for(let pe=0;pe<x.mipmaps.length;pe++)xe(O.__webglFramebuffer[ce][pe],T,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,pe);else xe(O.__webglFramebuffer[ce],T,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0);m(x)&&f(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ve){for(let ce=0,pe=Q.length;ce<pe;ce++){const Ge=Q[ce],ne=n.get(Ge);t.bindTexture(i.TEXTURE_2D,ne.__webglTexture),Fe(i.TEXTURE_2D,Ge),xe(O.__webglFramebuffer,T,Ge,i.COLOR_ATTACHMENT0+ce,i.TEXTURE_2D,0),m(Ge)&&f(i.TEXTURE_2D)}t.unbindTexture()}else{let ce=i.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(ce=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ce,j.__webglTexture),Fe(ce,x),x.mipmaps&&x.mipmaps.length>0)for(let pe=0;pe<x.mipmaps.length;pe++)xe(O.__webglFramebuffer[pe],T,x,i.COLOR_ATTACHMENT0,ce,pe);else xe(O.__webglFramebuffer,T,x,i.COLOR_ATTACHMENT0,ce,0);m(x)&&f(ce),t.unbindTexture()}T.depthBuffer&&qe(T)}function st(T){const x=T.textures;for(let O=0,j=x.length;O<j;O++){const Q=x[O];if(m(Q)){const Y=E(T),ve=n.get(Q).__webglTexture;t.bindTexture(Y,ve),f(Y),t.unbindTexture()}}}const Be=[],A=[];function zt(T){if(T.samples>0){if(ze(T)===!1){const x=T.textures,O=T.width,j=T.height;let Q=i.COLOR_BUFFER_BIT;const Y=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ve=n.get(T),ce=x.length>1;if(ce)for(let pe=0;pe<x.length;pe++)t.bindFramebuffer(i.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ve.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+pe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ve.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ve.__webglFramebuffer);for(let pe=0;pe<x.length;pe++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(Q|=i.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(Q|=i.STENCIL_BUFFER_BIT)),ce){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ve.__webglColorRenderbuffer[pe]);const Ge=n.get(x[pe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ge,0)}i.blitFramebuffer(0,0,O,j,0,0,O,j,Q,i.NEAREST),l===!0&&(Be.length=0,A.length=0,Be.push(i.COLOR_ATTACHMENT0+pe),T.depthBuffer&&T.resolveDepthBuffer===!1&&(Be.push(Y),A.push(Y),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,A)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Be))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ce)for(let pe=0;pe<x.length;pe++){t.bindFramebuffer(i.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pe,i.RENDERBUFFER,ve.__webglColorRenderbuffer[pe]);const Ge=n.get(x[pe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ve.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+pe,i.TEXTURE_2D,Ge,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ve.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.resolveDepthBuffer===!1&&l){const x=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[x])}}}function ke(T){return Math.min(r.maxSamples,T.samples)}function ze(T){const x=n.get(T);return T.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function Me(T){const x=a.render.frame;d.get(T)!==x&&(d.set(T,x),T.update())}function nt(T,x){const O=T.colorSpace,j=T.format,Q=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||O!==ui&&O!==wn&&(Xe.getTransfer(O)===Je?(j!==qt||Q!==ln)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",O)),x}function ye(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(c.width=T.naturalWidth||T.width,c.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(c.width=T.displayWidth,c.height=T.displayHeight):(c.width=T.width,c.height=T.height),c}this.allocateTextureUnit=z,this.resetTextureUnits=W,this.setTexture2D=q,this.setTexture2DArray=G,this.setTexture3D=ee,this.setTextureCube=X,this.rebindTextures=Ae,this.setupRenderTarget=ct,this.updateRenderTargetMipmap=st,this.updateMultisampleRenderTarget=zt,this.setupDepthRenderbuffer=qe,this.setupFrameBufferTexture=xe,this.useMultisampledRTT=ze}function Um(i,e){function t(n,r=wn){let s;const a=Xe.getTransfer(r);if(n===ln)return i.UNSIGNED_BYTE;if(n===As)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Rs)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Go)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===zo)return i.BYTE;if(n===Ho)return i.SHORT;if(n===Hi)return i.UNSIGNED_SHORT;if(n===ws)return i.INT;if(n===kn)return i.UNSIGNED_INT;if(n===cn)return i.FLOAT;if(n===Gi)return i.HALF_FLOAT;if(n===Vo)return i.ALPHA;if(n===Wo)return i.RGB;if(n===qt)return i.RGBA;if(n===Xo)return i.LUMINANCE;if(n===$o)return i.LUMINANCE_ALPHA;if(n===ci)return i.DEPTH_COMPONENT;if(n===di)return i.DEPTH_STENCIL;if(n===qo)return i.RED;if(n===Cs)return i.RED_INTEGER;if(n===Yo)return i.RG;if(n===Is)return i.RG_INTEGER;if(n===Ps)return i.RGBA_INTEGER;if(n===pr||n===mr||n===gr||n===_r)if(a===Je)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===pr)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===mr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===gr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===_r)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===pr)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===mr)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===gr)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===_r)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ls||n===Ds||n===Us||n===Ns)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Ls)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ds)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Us)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ns)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Fs||n===Os||n===Bs)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Fs||n===Os)return a===Je?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Bs)return a===Je?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===ks||n===zs||n===Hs||n===Gs||n===Vs||n===Ws||n===Xs||n===$s||n===qs||n===Ys||n===Ks||n===js||n===Zs||n===Js)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===ks)return a===Je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===zs)return a===Je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Hs)return a===Je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Gs)return a===Je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Vs)return a===Je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ws)return a===Je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Xs)return a===Je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===$s)return a===Je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===qs)return a===Je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ys)return a===Je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ks)return a===Je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===js)return a===Je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Zs)return a===Je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Js)return a===Je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===xr||n===Qs||n===ea)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===xr)return a===Je?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Qs)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ea)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ko||n===ta||n===na||n===ia)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===xr)return s.COMPRESSED_RED_RGTC1_EXT;if(n===ta)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===na)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ia)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===li?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const Nm=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Fm=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class Om{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){const r=new yt,s=e.properties.get(r);s.__webglTexture=t.texture,(t.depthNear!==n.depthNear||t.depthFar!==n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new Ln({vertexShader:Nm,fragmentShader:Fm,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new bt(new Ci(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Bm extends fi{constructor(e,t){super();const n=this;let r=null,s=1,a=null,o="local-floor",l=1,c=null,d=null,h=null,p=null,u=null,g=null;const _=new Om,m=t.getContextAttributes();let f=null,E=null;const M=[],S=[],R=new We;let w=null;const C=new Bt;C.viewport=new at;const D=new Bt;D.viewport=new at;const b=[C,D],y=new Bu;let I=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let ie=M[K];return ie===void 0&&(ie=new Aa,M[K]=ie),ie.getTargetRaySpace()},this.getControllerGrip=function(K){let ie=M[K];return ie===void 0&&(ie=new Aa,M[K]=ie),ie.getGripSpace()},this.getHand=function(K){let ie=M[K];return ie===void 0&&(ie=new Aa,M[K]=ie),ie.getHandSpace()};function z(K){const ie=S.indexOf(K.inputSource);if(ie===-1)return;const xe=M[ie];xe!==void 0&&(xe.update(K.inputSource,K.frame,c||a),xe.dispatchEvent({type:K.type,data:K.inputSource}))}function N(){r.removeEventListener("select",z),r.removeEventListener("selectstart",z),r.removeEventListener("selectend",z),r.removeEventListener("squeeze",z),r.removeEventListener("squeezestart",z),r.removeEventListener("squeezeend",z),r.removeEventListener("end",N),r.removeEventListener("inputsourceschange",q);for(let K=0;K<M.length;K++){const ie=S[K];ie!==null&&(S[K]=null,M[K].disconnect(ie))}I=null,W=null,_.reset(),e.setRenderTarget(f),u=null,p=null,h=null,r=null,E=null,Qe.stop(),n.isPresenting=!1,e.setPixelRatio(w),e.setSize(R.width,R.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){s=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){o=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return p!==null?p:u},this.getBinding=function(){return h},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(K){if(r=K,r!==null){if(f=e.getRenderTarget(),r.addEventListener("select",z),r.addEventListener("selectstart",z),r.addEventListener("selectend",z),r.addEventListener("squeeze",z),r.addEventListener("squeezestart",z),r.addEventListener("squeezeend",z),r.addEventListener("end",N),r.addEventListener("inputsourceschange",q),m.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(R),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let xe=null,le=null,Te=null;m.depth&&(Te=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,xe=m.stencil?di:ci,le=m.stencil?li:kn);const qe={colorFormat:t.RGBA8,depthFormat:Te,scaleFactor:s};h=new XRWebGLBinding(r,t),p=h.createProjectionLayer(qe),r.updateRenderState({layers:[p]}),e.setPixelRatio(1),e.setSize(p.textureWidth,p.textureHeight,!1),E=new Hn(p.textureWidth,p.textureHeight,{format:qt,type:ln,depthTexture:new Ll(p.textureWidth,p.textureHeight,le,void 0,void 0,void 0,void 0,void 0,void 0,xe),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}else{const xe={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};u=new XRWebGLLayer(r,t,xe),r.updateRenderState({baseLayer:u}),e.setPixelRatio(1),e.setSize(u.framebufferWidth,u.framebufferHeight,!1),E=new Hn(u.framebufferWidth,u.framebufferHeight,{format:qt,type:ln,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await r.requestReferenceSpace(o),Qe.setContext(r),Qe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function q(K){for(let ie=0;ie<K.removed.length;ie++){const xe=K.removed[ie],le=S.indexOf(xe);le>=0&&(S[le]=null,M[le].disconnect(xe))}for(let ie=0;ie<K.added.length;ie++){const xe=K.added[ie];let le=S.indexOf(xe);if(le===-1){for(let qe=0;qe<M.length;qe++)if(qe>=S.length){S.push(xe),le=qe;break}else if(S[qe]===null){S[qe]=xe,le=qe;break}if(le===-1)break}const Te=M[le];Te&&Te.connect(xe)}}const G=new F,ee=new F;function X(K,ie,xe){G.setFromMatrixPosition(ie.matrixWorld),ee.setFromMatrixPosition(xe.matrixWorld);const le=G.distanceTo(ee),Te=ie.projectionMatrix.elements,qe=xe.projectionMatrix.elements,Ae=Te[14]/(Te[10]-1),ct=Te[14]/(Te[10]+1),st=(Te[9]+1)/Te[5],Be=(Te[9]-1)/Te[5],A=(Te[8]-1)/Te[0],zt=(qe[8]+1)/qe[0],ke=Ae*A,ze=Ae*zt,Me=le/(-A+zt),nt=Me*-A;if(ie.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(nt),K.translateZ(Me),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),Te[10]===-1)K.projectionMatrix.copy(ie.projectionMatrix),K.projectionMatrixInverse.copy(ie.projectionMatrixInverse);else{const ye=Ae+Me,T=ct+Me,x=ke-nt,O=ze+(le-nt),j=st*ct/T*ye,Q=Be*ct/T*ye;K.projectionMatrix.makePerspective(x,O,j,Q,ye,T),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function oe(K,ie){ie===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(ie.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(r===null)return;let ie=K.near,xe=K.far;_.texture!==null&&(_.depthNear>0&&(ie=_.depthNear),_.depthFar>0&&(xe=_.depthFar)),y.near=D.near=C.near=ie,y.far=D.far=C.far=xe,(I!==y.near||W!==y.far)&&(r.updateRenderState({depthNear:y.near,depthFar:y.far}),I=y.near,W=y.far),C.layers.mask=K.layers.mask|2,D.layers.mask=K.layers.mask|4,y.layers.mask=C.layers.mask|D.layers.mask;const le=K.parent,Te=y.cameras;oe(y,le);for(let qe=0;qe<Te.length;qe++)oe(Te[qe],le);Te.length===2?X(y,C,D):y.projectionMatrix.copy(C.projectionMatrix),fe(K,y,le)};function fe(K,ie,xe){xe===null?K.matrix.copy(ie.matrixWorld):(K.matrix.copy(xe.matrixWorld),K.matrix.invert(),K.matrix.multiply(ie.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(ie.projectionMatrix),K.projectionMatrixInverse.copy(ie.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=sa*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(p===null&&u===null))return l},this.setFoveation=function(K){l=K,p!==null&&(p.fixedFoveation=K),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=K)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(y)};let Se=null;function Fe(K,ie){if(d=ie.getViewerPose(c||a),g=ie,d!==null){const xe=d.views;u!==null&&(e.setRenderTargetFramebuffer(E,u.framebuffer),e.setRenderTarget(E));let le=!1;xe.length!==y.cameras.length&&(y.cameras.length=0,le=!0);for(let Ae=0;Ae<xe.length;Ae++){const ct=xe[Ae];let st=null;if(u!==null)st=u.getViewport(ct);else{const A=h.getViewSubImage(p,ct);st=A.viewport,Ae===0&&(e.setRenderTargetTextures(E,A.colorTexture,p.ignoreDepthValues?void 0:A.depthStencilTexture),e.setRenderTarget(E))}let Be=b[Ae];Be===void 0&&(Be=new Bt,Be.layers.enable(Ae),Be.viewport=new at,b[Ae]=Be),Be.matrix.fromArray(ct.transform.matrix),Be.matrix.decompose(Be.position,Be.quaternion,Be.scale),Be.projectionMatrix.fromArray(ct.projectionMatrix),Be.projectionMatrixInverse.copy(Be.projectionMatrix).invert(),Be.viewport.set(st.x,st.y,st.width,st.height),Ae===0&&(y.matrix.copy(Be.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),le===!0&&y.cameras.push(Be)}const Te=r.enabledFeatures;if(Te&&Te.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&h){const Ae=h.getDepthInformation(xe[0]);Ae&&Ae.isValid&&Ae.texture&&_.init(e,Ae,r.renderState)}}for(let xe=0;xe<M.length;xe++){const le=S[xe],Te=M[xe];le!==null&&Te!==void 0&&Te.update(le,ie,c||a)}Se&&Se(K,ie),ie.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ie}),g=null}const Qe=new Hl;Qe.setAnimationLoop(Fe),this.setAnimationLoop=function(K){Se=K},this.dispose=function(){}}}const Zn=new nn,km=new rt;function zm(i,e){function t(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function n(m,f){f.color.getRGB(m.fogColor.value,bl(i)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function r(m,f,E,M,S){f.isMeshBasicMaterial||f.isMeshLambertMaterial?s(m,f):f.isMeshToonMaterial?(s(m,f),h(m,f)):f.isMeshPhongMaterial?(s(m,f),d(m,f)):f.isMeshStandardMaterial?(s(m,f),p(m,f),f.isMeshPhysicalMaterial&&u(m,f,S)):f.isMeshMatcapMaterial?(s(m,f),g(m,f)):f.isMeshDepthMaterial?s(m,f):f.isMeshDistanceMaterial?(s(m,f),_(m,f)):f.isMeshNormalMaterial?s(m,f):f.isLineBasicMaterial?(a(m,f),f.isLineDashedMaterial&&o(m,f)):f.isPointsMaterial?l(m,f,E,M):f.isSpriteMaterial?c(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function s(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,t(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===At&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,t(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===At&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,t(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,t(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);const E=e.get(f),M=E.envMap,S=E.envMapRotation;M&&(m.envMap.value=M,Zn.copy(S),Zn.x*=-1,Zn.y*=-1,Zn.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Zn.y*=-1,Zn.z*=-1),m.envMapRotation.value.setFromMatrix4(km.makeRotationFromEuler(Zn)),m.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,m.aoMapTransform))}function a(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform))}function o(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function l(m,f,E,M){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*E,m.scale.value=M*.5,f.map&&(m.map.value=f.map,t(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function c(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function d(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function h(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function p(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function u(m,f,E){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===At&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=E.texture,m.transmissionSamplerSize.value.set(E.width,E.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,f){f.matcap&&(m.matcap.value=f.matcap)}function _(m,f){const E=e.get(f).light;m.referencePosition.value.setFromMatrixPosition(E.matrixWorld),m.nearDistance.value=E.shadow.camera.near,m.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function Hm(i,e,t,n){let r={},s={},a=[];const o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(E,M){const S=M.program;n.uniformBlockBinding(E,S)}function c(E,M){let S=r[E.id];S===void 0&&(g(E),S=d(E),r[E.id]=S,E.addEventListener("dispose",m));const R=M.program;n.updateUBOMapping(E,R);const w=e.render.frame;s[E.id]!==w&&(p(E),s[E.id]=w)}function d(E){const M=h();E.__bindingPointIndex=M;const S=i.createBuffer(),R=E.__size,w=E.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,R,w),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,M,S),S}function h(){for(let E=0;E<o;E++)if(a.indexOf(E)===-1)return a.push(E),E;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(E){const M=r[E.id],S=E.uniforms,R=E.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let w=0,C=S.length;w<C;w++){const D=Array.isArray(S[w])?S[w]:[S[w]];for(let b=0,y=D.length;b<y;b++){const I=D[b];if(u(I,w,b,R)===!0){const W=I.__offset,z=Array.isArray(I.value)?I.value:[I.value];let N=0;for(let q=0;q<z.length;q++){const G=z[q],ee=_(G);typeof G=="number"||typeof G=="boolean"?(I.__data[0]=G,i.bufferSubData(i.UNIFORM_BUFFER,W+N,I.__data)):G.isMatrix3?(I.__data[0]=G.elements[0],I.__data[1]=G.elements[1],I.__data[2]=G.elements[2],I.__data[3]=0,I.__data[4]=G.elements[3],I.__data[5]=G.elements[4],I.__data[6]=G.elements[5],I.__data[7]=0,I.__data[8]=G.elements[6],I.__data[9]=G.elements[7],I.__data[10]=G.elements[8],I.__data[11]=0):(G.toArray(I.__data,N),N+=ee.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,W,I.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(E,M,S,R){const w=E.value,C=M+"_"+S;if(R[C]===void 0)return typeof w=="number"||typeof w=="boolean"?R[C]=w:R[C]=w.clone(),!0;{const D=R[C];if(typeof w=="number"||typeof w=="boolean"){if(D!==w)return R[C]=w,!0}else if(D.equals(w)===!1)return D.copy(w),!0}return!1}function g(E){const M=E.uniforms;let S=0;const R=16;for(let C=0,D=M.length;C<D;C++){const b=Array.isArray(M[C])?M[C]:[M[C]];for(let y=0,I=b.length;y<I;y++){const W=b[y],z=Array.isArray(W.value)?W.value:[W.value];for(let N=0,q=z.length;N<q;N++){const G=z[N],ee=_(G),X=S%R,oe=X%ee.boundary,fe=X+oe;S+=oe,fe!==0&&R-fe<ee.storage&&(S+=R-fe),W.__data=new Float32Array(ee.storage/Float32Array.BYTES_PER_ELEMENT),W.__offset=S,S+=ee.storage}}}const w=S%R;return w>0&&(S+=R-w),E.__size=S,E.__cache={},this}function _(E){const M={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(M.boundary=4,M.storage=4):E.isVector2?(M.boundary=8,M.storage=8):E.isVector3||E.isColor?(M.boundary=16,M.storage=12):E.isVector4?(M.boundary=16,M.storage=16):E.isMatrix3?(M.boundary=48,M.storage=48):E.isMatrix4?(M.boundary=64,M.storage=64):E.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",E),M}function m(E){const M=E.target;M.removeEventListener("dispose",m);const S=a.indexOf(M.__bindingPointIndex);a.splice(S,1),i.deleteBuffer(r[M.id]),delete r[M.id],delete s[M.id]}function f(){for(const E in r)i.deleteBuffer(r[E]);a=[],r={},s={}}return{bind:l,update:c,dispose:f}}class Gm{constructor(e={}){const{canvas:t=Jd(),context:n=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:p=!1}=e;this.isWebGLRenderer=!0;let u;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");u=n.getContextAttributes().alpha}else u=a;const g=new Uint32Array(4),_=new Int32Array(4);let m=null,f=null;const E=[],M=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=_t,this.toneMapping=En,this.toneMappingExposure=1;const S=this;let R=!1,w=0,C=0,D=null,b=-1,y=null;const I=new at,W=new at;let z=null;const N=new Ne(0);let q=0,G=t.width,ee=t.height,X=1,oe=null,fe=null;const Se=new at(0,0,G,ee),Fe=new at(0,0,G,ee);let Qe=!1;const K=new Ia;let ie=!1,xe=!1;this.transmissionResolutionScale=1;const le=new rt,Te=new rt,qe=new F,Ae=new at,ct={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let st=!1;function Be(){return D===null?X:1}let A=n;function zt(v,L){return t.getContext(v,L)}try{const v={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:d,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${us}`),t.addEventListener("webglcontextlost",Z,!1),t.addEventListener("webglcontextrestored",ue,!1),t.addEventListener("webglcontextcreationerror",de,!1),A===null){const L="webgl2";if(A=zt(L,v),A===null)throw zt(L)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(v){throw console.error("THREE.WebGLRenderer: "+v.message),v}let ke,ze,Me,nt,ye,T,x,O,j,Q,Y,ve,ce,pe,Ge,ne,me,we,Re,ge,He,Ue,et,P;function se(){ke=new Jf(A),ke.init(),Ue=new Um(A,ke),ze=new Xf(A,ke,e,Ue),Me=new Lm(A,ke),ze.reverseDepthBuffer&&p&&Me.buffers.depth.setReversed(!0),nt=new tp(A),ye=new vm,T=new Dm(A,ke,Me,ye,ze,Ue,nt),x=new qf(S),O=new Zf(S),j=new zu(A),et=new Vf(A,j),Q=new Qf(A,j,nt,et),Y=new ip(A,Q,j,nt),Re=new np(A,ze,T),ne=new $f(ye),ve=new xm(S,x,O,ke,ze,et,ne),ce=new zm(S,ye),pe=new Sm,Ge=new Am(ke),we=new Gf(S,x,O,Me,Y,u,l),me=new Im(S,Y,ze),P=new Hm(A,nt,ze,Me),ge=new Wf(A,ke,nt),He=new ep(A,ke,nt),nt.programs=ve.programs,S.capabilities=ze,S.extensions=ke,S.properties=ye,S.renderLists=pe,S.shadowMap=me,S.state=Me,S.info=nt}se();const $=new Bm(S,A);this.xr=$,this.getContext=function(){return A},this.getContextAttributes=function(){return A.getContextAttributes()},this.forceContextLoss=function(){const v=ke.get("WEBGL_lose_context");v&&v.loseContext()},this.forceContextRestore=function(){const v=ke.get("WEBGL_lose_context");v&&v.restoreContext()},this.getPixelRatio=function(){return X},this.setPixelRatio=function(v){v!==void 0&&(X=v,this.setSize(G,ee,!1))},this.getSize=function(v){return v.set(G,ee)},this.setSize=function(v,L,k=!0){if($.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}G=v,ee=L,t.width=Math.floor(v*X),t.height=Math.floor(L*X),k===!0&&(t.style.width=v+"px",t.style.height=L+"px"),this.setViewport(0,0,v,L)},this.getDrawingBufferSize=function(v){return v.set(G*X,ee*X).floor()},this.setDrawingBufferSize=function(v,L,k){G=v,ee=L,X=k,t.width=Math.floor(v*k),t.height=Math.floor(L*k),this.setViewport(0,0,v,L)},this.getCurrentViewport=function(v){return v.copy(I)},this.getViewport=function(v){return v.copy(Se)},this.setViewport=function(v,L,k,H){v.isVector4?Se.set(v.x,v.y,v.z,v.w):Se.set(v,L,k,H),Me.viewport(I.copy(Se).multiplyScalar(X).round())},this.getScissor=function(v){return v.copy(Fe)},this.setScissor=function(v,L,k,H){v.isVector4?Fe.set(v.x,v.y,v.z,v.w):Fe.set(v,L,k,H),Me.scissor(W.copy(Fe).multiplyScalar(X).round())},this.getScissorTest=function(){return Qe},this.setScissorTest=function(v){Me.setScissorTest(Qe=v)},this.setOpaqueSort=function(v){oe=v},this.setTransparentSort=function(v){fe=v},this.getClearColor=function(v){return v.copy(we.getClearColor())},this.setClearColor=function(){we.setClearColor(...arguments)},this.getClearAlpha=function(){return we.getClearAlpha()},this.setClearAlpha=function(){we.setClearAlpha(...arguments)},this.clear=function(v=!0,L=!0,k=!0){let H=0;if(v){let U=!1;if(D!==null){const te=D.texture.format;U=te===Ps||te===Is||te===Cs}if(U){const te=D.texture.type,ae=te===ln||te===kn||te===Hi||te===li||te===As||te===Rs,he=we.getClearColor(),_e=we.getClearAlpha(),Ce=he.r,Ie=he.g,be=he.b;ae?(g[0]=Ce,g[1]=Ie,g[2]=be,g[3]=_e,A.clearBufferuiv(A.COLOR,0,g)):(_[0]=Ce,_[1]=Ie,_[2]=be,_[3]=_e,A.clearBufferiv(A.COLOR,0,_))}else H|=A.COLOR_BUFFER_BIT}L&&(H|=A.DEPTH_BUFFER_BIT),k&&(H|=A.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),A.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Z,!1),t.removeEventListener("webglcontextrestored",ue,!1),t.removeEventListener("webglcontextcreationerror",de,!1),we.dispose(),pe.dispose(),Ge.dispose(),ye.dispose(),x.dispose(),O.dispose(),Y.dispose(),et.dispose(),P.dispose(),ve.dispose(),$.dispose(),$.removeEventListener("sessionstart",Ic),$.removeEventListener("sessionend",Pc),Qn.stop()};function Z(v){v.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),R=!0}function ue(){console.log("THREE.WebGLRenderer: Context Restored."),R=!1;const v=nt.autoReset,L=me.enabled,k=me.autoUpdate,H=me.needsUpdate,U=me.type;se(),nt.autoReset=v,me.enabled=L,me.autoUpdate=k,me.needsUpdate=H,me.type=U}function de(v){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",v.statusMessage)}function Le(v){const L=v.target;L.removeEventListener("dispose",Le),ot(L)}function ot(v){Et(v),ye.remove(v)}function Et(v){const L=ye.get(v).programs;L!==void 0&&(L.forEach(function(k){ve.releaseProgram(k)}),v.isShaderMaterial&&ve.releaseShaderCache(v))}this.renderBufferDirect=function(v,L,k,H,U,te){L===null&&(L=ct);const ae=U.isMesh&&U.matrixWorld.determinant()<0,he=Km(v,L,k,H,U);Me.setMaterial(H,ae);let _e=k.index,Ce=1;if(H.wireframe===!0){if(_e=Q.getWireframeAttribute(k),_e===void 0)return;Ce=2}const Ie=k.drawRange,be=k.attributes.position;let Ve=Ie.start*Ce,Ye=(Ie.start+Ie.count)*Ce;te!==null&&(Ve=Math.max(Ve,te.start*Ce),Ye=Math.min(Ye,(te.start+te.count)*Ce)),_e!==null?(Ve=Math.max(Ve,0),Ye=Math.min(Ye,_e.count)):be!=null&&(Ve=Math.max(Ve,0),Ye=Math.min(Ye,be.count));const ut=Ye-Ve;if(ut<0||ut===1/0)return;et.setup(U,H,he,k,_e);let lt,$e=ge;if(_e!==null&&(lt=j.get(_e),$e=He,$e.setIndex(lt)),U.isMesh)H.wireframe===!0?(Me.setLineWidth(H.wireframeLinewidth*Be()),$e.setMode(A.LINES)):$e.setMode(A.TRIANGLES);else if(U.isLine){let Ee=H.linewidth;Ee===void 0&&(Ee=1),Me.setLineWidth(Ee*Be()),U.isLineSegments?$e.setMode(A.LINES):U.isLineLoop?$e.setMode(A.LINE_LOOP):$e.setMode(A.LINE_STRIP)}else U.isPoints?$e.setMode(A.POINTS):U.isSprite&&$e.setMode(A.TRIANGLES);if(U.isBatchedMesh)if(U._multiDrawInstances!==null)zn("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),$e.renderMultiDrawInstances(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount,U._multiDrawInstances);else if(ke.get("WEBGL_multi_draw"))$e.renderMultiDraw(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount);else{const Ee=U._multiDrawStarts,xt=U._multiDrawCounts,Ke=U._multiDrawCount,en=_e?j.get(_e).bytesPerElement:1,Di=ye.get(H).currentProgram.getUniforms();for(let Dt=0;Dt<Ke;Dt++)Di.setValue(A,"_gl_DrawID",Dt),$e.render(Ee[Dt]/en,xt[Dt])}else if(U.isInstancedMesh)$e.renderInstances(Ve,ut,U.count);else if(k.isInstancedBufferGeometry){const Ee=k._maxInstanceCount!==void 0?k._maxInstanceCount:1/0,xt=Math.min(k.instanceCount,Ee);$e.renderInstances(Ve,ut,xt)}else $e.render(Ve,ut)};function je(v,L,k){v.transparent===!0&&v.side===Wt&&v.forceSinglePass===!1?(v.side=At,v.needsUpdate=!0,Zr(v,L,k),v.side=Mn,v.needsUpdate=!0,Zr(v,L,k),v.side=Wt):Zr(v,L,k)}this.compile=function(v,L,k=null){k===null&&(k=v),f=Ge.get(k),f.init(L),M.push(f),k.traverseVisible(function(U){U.isLight&&U.layers.test(L.layers)&&(f.pushLight(U),U.castShadow&&f.pushShadow(U))}),v!==k&&v.traverseVisible(function(U){U.isLight&&U.layers.test(L.layers)&&(f.pushLight(U),U.castShadow&&f.pushShadow(U))}),f.setupLights();const H=new Set;return v.traverse(function(U){if(!(U.isMesh||U.isPoints||U.isLine||U.isSprite))return;const te=U.material;if(te)if(Array.isArray(te))for(let ae=0;ae<te.length;ae++){const he=te[ae];je(he,k,U),H.add(he)}else je(te,k,U),H.add(te)}),f=M.pop(),H},this.compileAsync=function(v,L,k=null){const H=this.compile(v,L,k);return new Promise(U=>{function te(){if(H.forEach(function(ae){ye.get(ae).currentProgram.isReady()&&H.delete(ae)}),H.size===0){U(v);return}setTimeout(te,10)}ke.get("KHR_parallel_shader_compile")!==null?te():setTimeout(te,10)})};let Qt=null;function _n(v){Qt&&Qt(v)}function Ic(){Qn.stop()}function Pc(){Qn.start()}const Qn=new Hl;Qn.setAnimationLoop(_n),typeof self<"u"&&Qn.setContext(self),this.setAnimationLoop=function(v){Qt=v,$.setAnimationLoop(v),v===null?Qn.stop():Qn.start()},$.addEventListener("sessionstart",Ic),$.addEventListener("sessionend",Pc),this.render=function(v,L){if(L!==void 0&&L.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;if(v.matrixWorldAutoUpdate===!0&&v.updateMatrixWorld(),L.parent===null&&L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),$.enabled===!0&&$.isPresenting===!0&&($.cameraAutoUpdate===!0&&$.updateCamera(L),L=$.getCamera()),v.isScene===!0&&v.onBeforeRender(S,v,L,D),f=Ge.get(v,M.length),f.init(L),M.push(f),Te.multiplyMatrices(L.projectionMatrix,L.matrixWorldInverse),K.setFromProjectionMatrix(Te),xe=this.localClippingEnabled,ie=ne.init(this.clippingPlanes,xe),m=pe.get(v,E.length),m.init(),E.push(m),$.enabled===!0&&$.isPresenting===!0){const te=S.xr.getDepthSensingMesh();te!==null&&qa(te,L,-1/0,S.sortObjects)}qa(v,L,0,S.sortObjects),m.finish(),S.sortObjects===!0&&m.sort(oe,fe),st=$.enabled===!1||$.isPresenting===!1||$.hasDepthSensing()===!1,st&&we.addToRenderList(m,v),this.info.render.frame++,ie===!0&&ne.beginShadows();const k=f.state.shadowsArray;me.render(k,v,L),ie===!0&&ne.endShadows(),this.info.autoReset===!0&&this.info.reset();const H=m.opaque,U=m.transmissive;if(f.setupLights(),L.isArrayCamera){const te=L.cameras;if(U.length>0)for(let ae=0,he=te.length;ae<he;ae++){const _e=te[ae];Dc(H,U,v,_e)}st&&we.render(v);for(let ae=0,he=te.length;ae<he;ae++){const _e=te[ae];Lc(m,v,_e,_e.viewport)}}else U.length>0&&Dc(H,U,v,L),st&&we.render(v),Lc(m,v,L);D!==null&&C===0&&(T.updateMultisampleRenderTarget(D),T.updateRenderTargetMipmap(D)),v.isScene===!0&&v.onAfterRender(S,v,L),et.resetDefaultState(),b=-1,y=null,M.pop(),M.length>0?(f=M[M.length-1],ie===!0&&ne.setGlobalState(S.clippingPlanes,f.state.camera)):f=null,E.pop(),E.length>0?m=E[E.length-1]:m=null};function qa(v,L,k,H){if(v.visible===!1)return;if(v.layers.test(L.layers)){if(v.isGroup)k=v.renderOrder;else if(v.isLOD)v.autoUpdate===!0&&v.update(L);else if(v.isLight)f.pushLight(v),v.castShadow&&f.pushShadow(v);else if(v.isSprite){if(!v.frustumCulled||K.intersectsSprite(v)){H&&Ae.setFromMatrixPosition(v.matrixWorld).applyMatrix4(Te);const ae=Y.update(v),he=v.material;he.visible&&m.push(v,ae,he,k,Ae.z,null)}}else if((v.isMesh||v.isLine||v.isPoints)&&(!v.frustumCulled||K.intersectsObject(v))){const ae=Y.update(v),he=v.material;if(H&&(v.boundingSphere!==void 0?(v.boundingSphere===null&&v.computeBoundingSphere(),Ae.copy(v.boundingSphere.center)):(ae.boundingSphere===null&&ae.computeBoundingSphere(),Ae.copy(ae.boundingSphere.center)),Ae.applyMatrix4(v.matrixWorld).applyMatrix4(Te)),Array.isArray(he)){const _e=ae.groups;for(let Ce=0,Ie=_e.length;Ce<Ie;Ce++){const be=_e[Ce],Ve=he[be.materialIndex];Ve&&Ve.visible&&m.push(v,ae,Ve,k,Ae.z,be)}}else he.visible&&m.push(v,ae,he,k,Ae.z,null)}}const te=v.children;for(let ae=0,he=te.length;ae<he;ae++)qa(te[ae],L,k,H)}function Lc(v,L,k,H){const U=v.opaque,te=v.transmissive,ae=v.transparent;f.setupLightsView(k),ie===!0&&ne.setGlobalState(S.clippingPlanes,k),H&&Me.viewport(I.copy(H)),U.length>0&&jr(U,L,k),te.length>0&&jr(te,L,k),ae.length>0&&jr(ae,L,k),Me.buffers.depth.setTest(!0),Me.buffers.depth.setMask(!0),Me.buffers.color.setMask(!0),Me.setPolygonOffset(!1)}function Dc(v,L,k,H){if((k.isScene===!0?k.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[H.id]===void 0&&(f.state.transmissionRenderTarget[H.id]=new Hn(1,1,{generateMipmaps:!0,type:ke.has("EXT_color_buffer_half_float")||ke.has("EXT_color_buffer_float")?Gi:ln,minFilter:Tn,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Xe.workingColorSpace}));const te=f.state.transmissionRenderTarget[H.id],ae=H.viewport||I;te.setSize(ae.z*S.transmissionResolutionScale,ae.w*S.transmissionResolutionScale);const he=S.getRenderTarget();S.setRenderTarget(te),S.getClearColor(N),q=S.getClearAlpha(),q<1&&S.setClearColor(16777215,.5),S.clear(),st&&we.render(k);const _e=S.toneMapping;S.toneMapping=En;const Ce=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),f.setupLightsView(H),ie===!0&&ne.setGlobalState(S.clippingPlanes,H),jr(v,k,H),T.updateMultisampleRenderTarget(te),T.updateRenderTargetMipmap(te),ke.has("WEBGL_multisampled_render_to_texture")===!1){let Ie=!1;for(let be=0,Ve=L.length;be<Ve;be++){const Ye=L[be],ut=Ye.object,lt=Ye.geometry,$e=Ye.material,Ee=Ye.group;if($e.side===Wt&&ut.layers.test(H.layers)){const xt=$e.side;$e.side=At,$e.needsUpdate=!0,Uc(ut,k,H,lt,$e,Ee),$e.side=xt,$e.needsUpdate=!0,Ie=!0}}Ie===!0&&(T.updateMultisampleRenderTarget(te),T.updateRenderTargetMipmap(te))}S.setRenderTarget(he),S.setClearColor(N,q),Ce!==void 0&&(H.viewport=Ce),S.toneMapping=_e}function jr(v,L,k){const H=L.isScene===!0?L.overrideMaterial:null;for(let U=0,te=v.length;U<te;U++){const ae=v[U],he=ae.object,_e=ae.geometry,Ce=H===null?ae.material:H,Ie=ae.group;he.layers.test(k.layers)&&Uc(he,L,k,_e,Ce,Ie)}}function Uc(v,L,k,H,U,te){v.onBeforeRender(S,L,k,H,U,te),v.modelViewMatrix.multiplyMatrices(k.matrixWorldInverse,v.matrixWorld),v.normalMatrix.getNormalMatrix(v.modelViewMatrix),U.onBeforeRender(S,L,k,H,v,te),U.transparent===!0&&U.side===Wt&&U.forceSinglePass===!1?(U.side=At,U.needsUpdate=!0,S.renderBufferDirect(k,L,H,U,v,te),U.side=Mn,U.needsUpdate=!0,S.renderBufferDirect(k,L,H,U,v,te),U.side=Wt):S.renderBufferDirect(k,L,H,U,v,te),v.onAfterRender(S,L,k,H,U,te)}function Zr(v,L,k){L.isScene!==!0&&(L=ct);const H=ye.get(v),U=f.state.lights,te=f.state.shadowsArray,ae=U.state.version,he=ve.getParameters(v,U.state,te,L,k),_e=ve.getProgramCacheKey(he);let Ce=H.programs;H.environment=v.isMeshStandardMaterial?L.environment:null,H.fog=L.fog,H.envMap=(v.isMeshStandardMaterial?O:x).get(v.envMap||H.environment),H.envMapRotation=H.environment!==null&&v.envMap===null?L.environmentRotation:v.envMapRotation,Ce===void 0&&(v.addEventListener("dispose",Le),Ce=new Map,H.programs=Ce);let Ie=Ce.get(_e);if(Ie!==void 0){if(H.currentProgram===Ie&&H.lightsStateVersion===ae)return Fc(v,he),Ie}else he.uniforms=ve.getUniforms(v),v.onBeforeCompile(he,S),Ie=ve.acquireProgram(he,_e),Ce.set(_e,Ie),H.uniforms=he.uniforms;const be=H.uniforms;return(!v.isShaderMaterial&&!v.isRawShaderMaterial||v.clipping===!0)&&(be.clippingPlanes=ne.uniform),Fc(v,he),H.needsLights=Zm(v),H.lightsStateVersion=ae,H.needsLights&&(be.ambientLightColor.value=U.state.ambient,be.lightProbe.value=U.state.probe,be.directionalLights.value=U.state.directional,be.directionalLightShadows.value=U.state.directionalShadow,be.spotLights.value=U.state.spot,be.spotLightShadows.value=U.state.spotShadow,be.rectAreaLights.value=U.state.rectArea,be.ltc_1.value=U.state.rectAreaLTC1,be.ltc_2.value=U.state.rectAreaLTC2,be.pointLights.value=U.state.point,be.pointLightShadows.value=U.state.pointShadow,be.hemisphereLights.value=U.state.hemi,be.directionalShadowMap.value=U.state.directionalShadowMap,be.directionalShadowMatrix.value=U.state.directionalShadowMatrix,be.spotShadowMap.value=U.state.spotShadowMap,be.spotLightMatrix.value=U.state.spotLightMatrix,be.spotLightMap.value=U.state.spotLightMap,be.pointShadowMap.value=U.state.pointShadowMap,be.pointShadowMatrix.value=U.state.pointShadowMatrix),H.currentProgram=Ie,H.uniformsList=null,Ie}function Nc(v){if(v.uniformsList===null){const L=v.currentProgram.getUniforms();v.uniformsList=qr.seqWithValue(L.seq,v.uniforms)}return v.uniformsList}function Fc(v,L){const k=ye.get(v);k.outputColorSpace=L.outputColorSpace,k.batching=L.batching,k.batchingColor=L.batchingColor,k.instancing=L.instancing,k.instancingColor=L.instancingColor,k.instancingMorph=L.instancingMorph,k.skinning=L.skinning,k.morphTargets=L.morphTargets,k.morphNormals=L.morphNormals,k.morphColors=L.morphColors,k.morphTargetsCount=L.morphTargetsCount,k.numClippingPlanes=L.numClippingPlanes,k.numIntersection=L.numClipIntersection,k.vertexAlphas=L.vertexAlphas,k.vertexTangents=L.vertexTangents,k.toneMapping=L.toneMapping}function Km(v,L,k,H,U){L.isScene!==!0&&(L=ct),T.resetTextureUnits();const te=L.fog,ae=H.isMeshStandardMaterial?L.environment:null,he=D===null?S.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:ui,_e=(H.isMeshStandardMaterial?O:x).get(H.envMap||ae),Ce=H.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,Ie=!!k.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),be=!!k.morphAttributes.position,Ve=!!k.morphAttributes.normal,Ye=!!k.morphAttributes.color;let ut=En;H.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&(ut=S.toneMapping);const lt=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,$e=lt!==void 0?lt.length:0,Ee=ye.get(H),xt=f.state.lights;if(ie===!0&&(xe===!0||v!==y)){const wt=v===y&&H.id===b;ne.setState(H,v,wt)}let Ke=!1;H.version===Ee.__version?(Ee.needsLights&&Ee.lightsStateVersion!==xt.state.version||Ee.outputColorSpace!==he||U.isBatchedMesh&&Ee.batching===!1||!U.isBatchedMesh&&Ee.batching===!0||U.isBatchedMesh&&Ee.batchingColor===!0&&U.colorTexture===null||U.isBatchedMesh&&Ee.batchingColor===!1&&U.colorTexture!==null||U.isInstancedMesh&&Ee.instancing===!1||!U.isInstancedMesh&&Ee.instancing===!0||U.isSkinnedMesh&&Ee.skinning===!1||!U.isSkinnedMesh&&Ee.skinning===!0||U.isInstancedMesh&&Ee.instancingColor===!0&&U.instanceColor===null||U.isInstancedMesh&&Ee.instancingColor===!1&&U.instanceColor!==null||U.isInstancedMesh&&Ee.instancingMorph===!0&&U.morphTexture===null||U.isInstancedMesh&&Ee.instancingMorph===!1&&U.morphTexture!==null||Ee.envMap!==_e||H.fog===!0&&Ee.fog!==te||Ee.numClippingPlanes!==void 0&&(Ee.numClippingPlanes!==ne.numPlanes||Ee.numIntersection!==ne.numIntersection)||Ee.vertexAlphas!==Ce||Ee.vertexTangents!==Ie||Ee.morphTargets!==be||Ee.morphNormals!==Ve||Ee.morphColors!==Ye||Ee.toneMapping!==ut||Ee.morphTargetsCount!==$e)&&(Ke=!0):(Ke=!0,Ee.__version=H.version);let en=Ee.currentProgram;Ke===!0&&(en=Zr(H,L,U));let Di=!1,Dt=!1,rr=!1;const it=en.getUniforms(),Ht=Ee.uniforms;if(Me.useProgram(en.program)&&(Di=!0,Dt=!0,rr=!0),H.id!==b&&(b=H.id,Dt=!0),Di||y!==v){Me.buffers.depth.getReversed()?(le.copy(v.projectionMatrix),eu(le),tu(le),it.setValue(A,"projectionMatrix",le)):it.setValue(A,"projectionMatrix",v.projectionMatrix),it.setValue(A,"viewMatrix",v.matrixWorldInverse);const Ct=it.map.cameraPosition;Ct!==void 0&&Ct.setValue(A,qe.setFromMatrixPosition(v.matrixWorld)),ze.logarithmicDepthBuffer&&it.setValue(A,"logDepthBufFC",2/(Math.log(v.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&it.setValue(A,"isOrthographic",v.isOrthographicCamera===!0),y!==v&&(y=v,Dt=!0,rr=!0)}if(U.isSkinnedMesh){it.setOptional(A,U,"bindMatrix"),it.setOptional(A,U,"bindMatrixInverse");const wt=U.skeleton;wt&&(wt.boneTexture===null&&wt.computeBoneTexture(),it.setValue(A,"boneTexture",wt.boneTexture,T))}U.isBatchedMesh&&(it.setOptional(A,U,"batchingTexture"),it.setValue(A,"batchingTexture",U._matricesTexture,T),it.setOptional(A,U,"batchingIdTexture"),it.setValue(A,"batchingIdTexture",U._indirectTexture,T),it.setOptional(A,U,"batchingColorTexture"),U._colorsTexture!==null&&it.setValue(A,"batchingColorTexture",U._colorsTexture,T));const Gt=k.morphAttributes;if((Gt.position!==void 0||Gt.normal!==void 0||Gt.color!==void 0)&&Re.update(U,k,en),(Dt||Ee.receiveShadow!==U.receiveShadow)&&(Ee.receiveShadow=U.receiveShadow,it.setValue(A,"receiveShadow",U.receiveShadow)),H.isMeshGouraudMaterial&&H.envMap!==null&&(Ht.envMap.value=_e,Ht.flipEnvMap.value=_e.isCubeTexture&&_e.isRenderTargetTexture===!1?-1:1),H.isMeshStandardMaterial&&H.envMap===null&&L.environment!==null&&(Ht.envMapIntensity.value=L.environmentIntensity),Dt&&(it.setValue(A,"toneMappingExposure",S.toneMappingExposure),Ee.needsLights&&jm(Ht,rr),te&&H.fog===!0&&ce.refreshFogUniforms(Ht,te),ce.refreshMaterialUniforms(Ht,H,X,ee,f.state.transmissionRenderTarget[v.id]),qr.upload(A,Nc(Ee),Ht,T)),H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(qr.upload(A,Nc(Ee),Ht,T),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&it.setValue(A,"center",U.center),it.setValue(A,"modelViewMatrix",U.modelViewMatrix),it.setValue(A,"normalMatrix",U.normalMatrix),it.setValue(A,"modelMatrix",U.matrixWorld),H.isShaderMaterial||H.isRawShaderMaterial){const wt=H.uniformsGroups;for(let Ct=0,Ya=wt.length;Ct<Ya;Ct++){const ei=wt[Ct];P.update(ei,en),P.bind(ei,en)}}return en}function jm(v,L){v.ambientLightColor.needsUpdate=L,v.lightProbe.needsUpdate=L,v.directionalLights.needsUpdate=L,v.directionalLightShadows.needsUpdate=L,v.pointLights.needsUpdate=L,v.pointLightShadows.needsUpdate=L,v.spotLights.needsUpdate=L,v.spotLightShadows.needsUpdate=L,v.rectAreaLights.needsUpdate=L,v.hemisphereLights.needsUpdate=L}function Zm(v){return v.isMeshLambertMaterial||v.isMeshToonMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isShadowMaterial||v.isShaderMaterial&&v.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return D},this.setRenderTargetTextures=function(v,L,k){ye.get(v.texture).__webglTexture=L,ye.get(v.depthTexture).__webglTexture=k;const H=ye.get(v);H.__hasExternalTextures=!0,H.__autoAllocateDepthBuffer=k===void 0,H.__autoAllocateDepthBuffer||ke.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),H.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(v,L){const k=ye.get(v);k.__webglFramebuffer=L,k.__useDefaultFramebuffer=L===void 0};const Jm=A.createFramebuffer();this.setRenderTarget=function(v,L=0,k=0){D=v,w=L,C=k;let H=!0,U=null,te=!1,ae=!1;if(v){const _e=ye.get(v);if(_e.__useDefaultFramebuffer!==void 0)Me.bindFramebuffer(A.FRAMEBUFFER,null),H=!1;else if(_e.__webglFramebuffer===void 0)T.setupRenderTarget(v);else if(_e.__hasExternalTextures)T.rebindTextures(v,ye.get(v.texture).__webglTexture,ye.get(v.depthTexture).__webglTexture);else if(v.depthBuffer){const be=v.depthTexture;if(_e.__boundDepthTexture!==be){if(be!==null&&ye.has(be)&&(v.width!==be.image.width||v.height!==be.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");T.setupDepthRenderbuffer(v)}}const Ce=v.texture;(Ce.isData3DTexture||Ce.isDataArrayTexture||Ce.isCompressedArrayTexture)&&(ae=!0);const Ie=ye.get(v).__webglFramebuffer;v.isWebGLCubeRenderTarget?(Array.isArray(Ie[L])?U=Ie[L][k]:U=Ie[L],te=!0):v.samples>0&&T.useMultisampledRTT(v)===!1?U=ye.get(v).__webglMultisampledFramebuffer:Array.isArray(Ie)?U=Ie[k]:U=Ie,I.copy(v.viewport),W.copy(v.scissor),z=v.scissorTest}else I.copy(Se).multiplyScalar(X).floor(),W.copy(Fe).multiplyScalar(X).floor(),z=Qe;if(k!==0&&(U=Jm),Me.bindFramebuffer(A.FRAMEBUFFER,U)&&H&&Me.drawBuffers(v,U),Me.viewport(I),Me.scissor(W),Me.setScissorTest(z),te){const _e=ye.get(v.texture);A.framebufferTexture2D(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_CUBE_MAP_POSITIVE_X+L,_e.__webglTexture,k)}else if(ae){const _e=ye.get(v.texture),Ce=L;A.framebufferTextureLayer(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0,_e.__webglTexture,k,Ce)}else if(v!==null&&k!==0){const _e=ye.get(v.texture);A.framebufferTexture2D(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_2D,_e.__webglTexture,k)}b=-1},this.readRenderTargetPixels=function(v,L,k,H,U,te,ae){if(!(v&&v.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let he=ye.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&ae!==void 0&&(he=he[ae]),he){Me.bindFramebuffer(A.FRAMEBUFFER,he);try{const _e=v.texture,Ce=_e.format,Ie=_e.type;if(!ze.textureFormatReadable(Ce)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ze.textureTypeReadable(Ie)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}L>=0&&L<=v.width-H&&k>=0&&k<=v.height-U&&A.readPixels(L,k,H,U,Ue.convert(Ce),Ue.convert(Ie),te)}finally{const _e=D!==null?ye.get(D).__webglFramebuffer:null;Me.bindFramebuffer(A.FRAMEBUFFER,_e)}}},this.readRenderTargetPixelsAsync=async function(v,L,k,H,U,te,ae){if(!(v&&v.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let he=ye.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&ae!==void 0&&(he=he[ae]),he){const _e=v.texture,Ce=_e.format,Ie=_e.type;if(!ze.textureFormatReadable(Ce))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ze.textureTypeReadable(Ie))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(L>=0&&L<=v.width-H&&k>=0&&k<=v.height-U){Me.bindFramebuffer(A.FRAMEBUFFER,he);const be=A.createBuffer();A.bindBuffer(A.PIXEL_PACK_BUFFER,be),A.bufferData(A.PIXEL_PACK_BUFFER,te.byteLength,A.STREAM_READ),A.readPixels(L,k,H,U,Ue.convert(Ce),Ue.convert(Ie),0);const Ve=D!==null?ye.get(D).__webglFramebuffer:null;Me.bindFramebuffer(A.FRAMEBUFFER,Ve);const Ye=A.fenceSync(A.SYNC_GPU_COMMANDS_COMPLETE,0);return A.flush(),await Qd(A,Ye,4),A.bindBuffer(A.PIXEL_PACK_BUFFER,be),A.getBufferSubData(A.PIXEL_PACK_BUFFER,0,te),A.deleteBuffer(be),A.deleteSync(Ye),te}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(v,L=null,k=0){v.isTexture!==!0&&(zn("WebGLRenderer: copyFramebufferToTexture function signature has changed."),L=arguments[0]||null,v=arguments[1]);const H=Math.pow(2,-k),U=Math.floor(v.image.width*H),te=Math.floor(v.image.height*H),ae=L!==null?L.x:0,he=L!==null?L.y:0;T.setTexture2D(v,0),A.copyTexSubImage2D(A.TEXTURE_2D,k,0,0,ae,he,U,te),Me.unbindTexture()};const Qm=A.createFramebuffer(),eg=A.createFramebuffer();this.copyTextureToTexture=function(v,L,k=null,H=null,U=0,te=null){v.isTexture!==!0&&(zn("WebGLRenderer: copyTextureToTexture function signature has changed."),H=arguments[0]||null,v=arguments[1],L=arguments[2],te=arguments[3]||0,k=null),te===null&&(U!==0?(zn("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),te=U,U=0):te=0);let ae,he,_e,Ce,Ie,be,Ve,Ye,ut;const lt=v.isCompressedTexture?v.mipmaps[te]:v.image;if(k!==null)ae=k.max.x-k.min.x,he=k.max.y-k.min.y,_e=k.isBox3?k.max.z-k.min.z:1,Ce=k.min.x,Ie=k.min.y,be=k.isBox3?k.min.z:0;else{const Gt=Math.pow(2,-U);ae=Math.floor(lt.width*Gt),he=Math.floor(lt.height*Gt),v.isDataArrayTexture?_e=lt.depth:v.isData3DTexture?_e=Math.floor(lt.depth*Gt):_e=1,Ce=0,Ie=0,be=0}H!==null?(Ve=H.x,Ye=H.y,ut=H.z):(Ve=0,Ye=0,ut=0);const $e=Ue.convert(L.format),Ee=Ue.convert(L.type);let xt;L.isData3DTexture?(T.setTexture3D(L,0),xt=A.TEXTURE_3D):L.isDataArrayTexture||L.isCompressedArrayTexture?(T.setTexture2DArray(L,0),xt=A.TEXTURE_2D_ARRAY):(T.setTexture2D(L,0),xt=A.TEXTURE_2D),A.pixelStorei(A.UNPACK_FLIP_Y_WEBGL,L.flipY),A.pixelStorei(A.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),A.pixelStorei(A.UNPACK_ALIGNMENT,L.unpackAlignment);const Ke=A.getParameter(A.UNPACK_ROW_LENGTH),en=A.getParameter(A.UNPACK_IMAGE_HEIGHT),Di=A.getParameter(A.UNPACK_SKIP_PIXELS),Dt=A.getParameter(A.UNPACK_SKIP_ROWS),rr=A.getParameter(A.UNPACK_SKIP_IMAGES);A.pixelStorei(A.UNPACK_ROW_LENGTH,lt.width),A.pixelStorei(A.UNPACK_IMAGE_HEIGHT,lt.height),A.pixelStorei(A.UNPACK_SKIP_PIXELS,Ce),A.pixelStorei(A.UNPACK_SKIP_ROWS,Ie),A.pixelStorei(A.UNPACK_SKIP_IMAGES,be);const it=v.isDataArrayTexture||v.isData3DTexture,Ht=L.isDataArrayTexture||L.isData3DTexture;if(v.isDepthTexture){const Gt=ye.get(v),wt=ye.get(L),Ct=ye.get(Gt.__renderTarget),Ya=ye.get(wt.__renderTarget);Me.bindFramebuffer(A.READ_FRAMEBUFFER,Ct.__webglFramebuffer),Me.bindFramebuffer(A.DRAW_FRAMEBUFFER,Ya.__webglFramebuffer);for(let ei=0;ei<_e;ei++)it&&(A.framebufferTextureLayer(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,ye.get(v).__webglTexture,U,be+ei),A.framebufferTextureLayer(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,ye.get(L).__webglTexture,te,ut+ei)),A.blitFramebuffer(Ce,Ie,ae,he,Ve,Ye,ae,he,A.DEPTH_BUFFER_BIT,A.NEAREST);Me.bindFramebuffer(A.READ_FRAMEBUFFER,null),Me.bindFramebuffer(A.DRAW_FRAMEBUFFER,null)}else if(U!==0||v.isRenderTargetTexture||ye.has(v)){const Gt=ye.get(v),wt=ye.get(L);Me.bindFramebuffer(A.READ_FRAMEBUFFER,Qm),Me.bindFramebuffer(A.DRAW_FRAMEBUFFER,eg);for(let Ct=0;Ct<_e;Ct++)it?A.framebufferTextureLayer(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,Gt.__webglTexture,U,be+Ct):A.framebufferTexture2D(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_2D,Gt.__webglTexture,U),Ht?A.framebufferTextureLayer(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,wt.__webglTexture,te,ut+Ct):A.framebufferTexture2D(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_2D,wt.__webglTexture,te),U!==0?A.blitFramebuffer(Ce,Ie,ae,he,Ve,Ye,ae,he,A.COLOR_BUFFER_BIT,A.NEAREST):Ht?A.copyTexSubImage3D(xt,te,Ve,Ye,ut+Ct,Ce,Ie,ae,he):A.copyTexSubImage2D(xt,te,Ve,Ye,Ce,Ie,ae,he);Me.bindFramebuffer(A.READ_FRAMEBUFFER,null),Me.bindFramebuffer(A.DRAW_FRAMEBUFFER,null)}else Ht?v.isDataTexture||v.isData3DTexture?A.texSubImage3D(xt,te,Ve,Ye,ut,ae,he,_e,$e,Ee,lt.data):L.isCompressedArrayTexture?A.compressedTexSubImage3D(xt,te,Ve,Ye,ut,ae,he,_e,$e,lt.data):A.texSubImage3D(xt,te,Ve,Ye,ut,ae,he,_e,$e,Ee,lt):v.isDataTexture?A.texSubImage2D(A.TEXTURE_2D,te,Ve,Ye,ae,he,$e,Ee,lt.data):v.isCompressedTexture?A.compressedTexSubImage2D(A.TEXTURE_2D,te,Ve,Ye,lt.width,lt.height,$e,lt.data):A.texSubImage2D(A.TEXTURE_2D,te,Ve,Ye,ae,he,$e,Ee,lt);A.pixelStorei(A.UNPACK_ROW_LENGTH,Ke),A.pixelStorei(A.UNPACK_IMAGE_HEIGHT,en),A.pixelStorei(A.UNPACK_SKIP_PIXELS,Di),A.pixelStorei(A.UNPACK_SKIP_ROWS,Dt),A.pixelStorei(A.UNPACK_SKIP_IMAGES,rr),te===0&&L.generateMipmaps&&A.generateMipmap(xt),Me.unbindTexture()},this.copyTextureToTexture3D=function(v,L,k=null,H=null,U=0){return v.isTexture!==!0&&(zn("WebGLRenderer: copyTextureToTexture3D function signature has changed."),k=arguments[0]||null,H=arguments[1]||null,v=arguments[2],L=arguments[3],U=arguments[4]||0),zn('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(v,L,k,H,U)},this.initRenderTarget=function(v){ye.get(v).__webglFramebuffer===void 0&&T.setupRenderTarget(v)},this.initTexture=function(v){v.isCubeTexture?T.setTextureCube(v,0):v.isData3DTexture?T.setTexture3D(v,0):v.isDataArrayTexture||v.isCompressedArrayTexture?T.setTexture2DArray(v,0):T.setTexture2D(v,0),Me.unbindTexture()},this.resetState=function(){w=0,C=0,D=null,Me.reset(),et.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return dn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=Xe._getDrawingBufferColorSpace(e),t.unpackColorSpace=Xe._getUnpackColorSpace()}}const er={clear:{id:"clear",fogColor:1448740,fogDensity:.022,skyColor:8295608,groundColor:2761758,hemiIntensity:.85,keyColor:16770238,keyIntensity:1.55,rimColor:7115460,rimIntensity:.55,particleColor:14275264,particleOpacity:.22,particleSize:.07,velocity:{x:.18,y:.08,z:.04},swirl:.15},darkness:{id:"darkness",fogColor:790811,fogDensity:.052,skyColor:3886960,groundColor:1053464,hemiIntensity:.55,keyColor:9349580,keyIntensity:.9,rimColor:6061224,rimIntensity:.65,particleColor:10466508,particleOpacity:.45,particleSize:.22,velocity:{x:.55,y:.05,z:.12},swirl:.35},sandstorm:{id:"sandstorm",fogColor:3879204,fogDensity:.044,skyColor:12757382,groundColor:4010016,hemiIntensity:.8,keyColor:16766883,keyIntensity:1.45,rimColor:13215605,rimIntensity:.5,particleColor:15127475,particleOpacity:.68,particleSize:.1,velocity:{x:-5.4,y:-.65,z:.3},swirl:.4},scorched_earth:{id:"scorched_earth",fogColor:2823184,fogDensity:.036,skyColor:14248760,groundColor:3675404,hemiIntensity:.78,keyColor:16751186,keyIntensity:1.65,rimColor:16734763,rimIntensity:.9,particleColor:16747576,particleOpacity:.85,particleSize:.12,velocity:{x:.35,y:1.65,z:.1},swirl:.55},cleansing_rain:{id:"cleansing_rain",fogColor:1253936,fogDensity:.038,skyColor:7251401,groundColor:1582384,hemiIntensity:.75,keyColor:12115186,keyIntensity:1.25,rimColor:5417172,rimIntensity:.75,particleColor:11197429,particleOpacity:.65,particleSize:.09,velocity:{x:-.9,y:-6.8,z:.1},swirl:.05},arcane_winds:{id:"arcane_winds",fogColor:1512491,fogDensity:.035,skyColor:9335513,groundColor:1841203,hemiIntensity:.8,keyColor:11923698,keyIntensity:1.4,rimColor:10186495,rimIntensity:.95,particleColor:10089215,particleOpacity:.78,particleSize:.13,velocity:{x:1.4,y:.95,z:-.25},swirl:1.15}};function gc(i){return i?er[i]??er.clear:er.clear}const Wa=160,kt={x:7.5,y:6.5,z:5.5};class _c{constructor(e,t,n,r){V(this,"points");V(this,"scene");V(this,"fog");V(this,"hemiLight");V(this,"keyLight");V(this,"rimLight");V(this,"positions");V(this,"geometry");V(this,"material");V(this,"targetPreset",er.clear);V(this,"tmpColor",new Ne);V(this,"disposed",!1);this.scene=e,this.hemiLight=t,this.keyLight=n,this.rimLight=r,this.fog=new Ra(this.targetPreset.fogColor,this.targetPreset.fogDensity),this.scene.fog=this.fog,this.scene.background=new Ne(this.targetPreset.fogColor),this.positions=new Float32Array(Wa*3);for(let s=0;s<Wa;s++)this.positions[s*3]=(s*.6180339%1*2-1)*kt.x,this.positions[s*3+1]=s*.381966%1*kt.y+.2,this.positions[s*3+2]=(s*.754877%1*2-1)*kt.z;this.geometry=new Ot,this.geometry.setAttribute("position",new Jt(this.positions,3)),this.material=new Rl({color:this.targetPreset.particleColor,size:this.targetPreset.particleSize,transparent:!0,opacity:this.targetPreset.particleOpacity,depthWrite:!1}),this.points=new Cu(this.geometry,this.material),this.scene.add(this.points),this.applyImmediate(this.targetPreset)}setWeather(e){this.targetPreset=gc(e)}getWeatherId(){return this.targetPreset.id}applyImmediate(e){this.fog.color.setHex(e.fogColor),this.fog.density=e.fogDensity,this.scene.background instanceof Ne&&this.scene.background.setHex(e.fogColor),this.hemiLight.color.setHex(e.skyColor),this.hemiLight.groundColor.setHex(e.groundColor),this.hemiLight.intensity=e.hemiIntensity,this.keyLight.color.setHex(e.keyColor),this.keyLight.intensity=e.keyIntensity,this.rimLight.color.setHex(e.rimColor),this.rimLight.intensity=e.rimIntensity,this.material.color.setHex(e.particleColor),this.material.opacity=e.particleOpacity,this.material.size=e.particleSize}update(e,t){if(this.disposed)return;const n=this.targetPreset,r=Math.min(1,e*3.5);this.tmpColor.setHex(n.fogColor),this.fog.color.lerp(this.tmpColor,r),this.fog.density+=(n.fogDensity-this.fog.density)*r,this.scene.background instanceof Ne&&this.scene.background.lerp(this.tmpColor,r),this.tmpColor.setHex(n.skyColor),this.hemiLight.color.lerp(this.tmpColor,r),this.tmpColor.setHex(n.groundColor),this.hemiLight.groundColor.lerp(this.tmpColor,r),this.hemiLight.intensity+=(n.hemiIntensity-this.hemiLight.intensity)*r,this.tmpColor.setHex(n.keyColor),this.keyLight.color.lerp(this.tmpColor,r),this.keyLight.intensity+=(n.keyIntensity-this.keyLight.intensity)*r,this.tmpColor.setHex(n.rimColor),this.rimLight.color.lerp(this.tmpColor,r),this.rimLight.intensity+=(n.rimIntensity-this.rimLight.intensity)*r,this.tmpColor.setHex(n.particleColor),this.material.color.lerp(this.tmpColor,r),this.material.opacity+=(n.particleOpacity-this.material.opacity)*r,this.material.size+=(n.particleSize-this.material.size)*r;const s=this.geometry.getAttribute("position");for(let a=0;a<Wa;a++){const o=a*3;let l=this.positions[o]+n.velocity.x*e,c=this.positions[o+1]+n.velocity.y*e,d=this.positions[o+2]+n.velocity.z*e;n.swirl>0&&(l+=Math.sin(t*1.8+a)*n.swirl*e,d+=Math.cos(t*1.5+a)*n.swirl*e),l<-7.5&&(l+=kt.x*2),l>kt.x&&(l-=kt.x*2),c<.1&&(c+=kt.y),c>kt.y+.2&&(c-=kt.y),d<-5.5&&(d+=kt.z*2),d>kt.z&&(d-=kt.z*2),this.positions[o]=l,this.positions[o+1]=c,this.positions[o+2]=d}s.needsUpdate=!0}dispose(){this.disposed||(this.disposed=!0,this.scene.remove(this.points),this.geometry.dispose(),this.material.dispose())}}const Xa={humanoid:"#d4a65a",mechanical:"#c7853a",undead:"#7eb89a",magic:"#a478e8",aquatic:"#4ca8c9",elemental:"#e86a3a",beast:"#c45a4a",critter:"#96a868",flying:"#88c2d8",dragonkin:"#d95b7a"},xc={player:{x:-2.45,z:.45},enemy:{x:2.45,z:-.35}},tr={player:[{x:-3.55,z:-1.15},{x:-1.75,z:-1.65}],enemy:[{x:3.65,z:-1.85},{x:1.85,z:-2.15}]},nr=.24,Kr=1.15,$a=3.1;function vc(i,e){if(typeof document>"u")return null;const t=document.createElement("canvas");t.width=512,t.height=512;const n=t.getContext("2d");if(!n)return null;const r=Xa[e]??"#c8b07a";n.clearRect(0,0,512,512);const s=26,a=96,o=48,l=320,c=512-o-s,d=n.createLinearGradient(0,o,0,o+c);d.addColorStop(0,"#232833"),d.addColorStop(1,"#12151c"),n.save(),n.beginPath(),n.roundRect(a,o,l,c,28),n.fillStyle=d,n.fill(),n.lineWidth=8,n.strokeStyle=r,n.stroke(),n.beginPath(),n.arc(256,200,74,0,Math.PI*2),n.fillStyle="rgba(255,255,255,0.06)",n.fill(),n.lineWidth=4,n.strokeStyle=r,n.stroke();const h=i.split(/\s+/).filter(Boolean).slice(0,2).map(u=>{var g;return((g=u[0])==null?void 0:g.toUpperCase())??""}).join("");n.fillStyle=r,n.font="700 58px Georgia, serif",n.textAlign="center",n.textBaseline="middle",n.fillText(h||"?",256,202),n.fillStyle="#f2ead8",n.font="700 30px Georgia, serif",n.fillText(i.slice(0,18),256,336),n.fillStyle=r,n.font="600 22px system-ui, sans-serif",n.fillText(xn[e].toUpperCase(),256,382),n.restore();const p=new Pl(t);return p.colorSpace=_t,p.needsUpdate=!0,p}class Jn{constructor(e,t){V(this,"side");V(this,"group");V(this,"plinthMesh");V(this,"ringMesh");V(this,"spritePivot");V(this,"spriteMesh");V(this,"spriteMaterial");V(this,"textureLoader");V(this,"currentTexture",null);V(this,"currentUnitId",null);V(this,"loadToken",0);V(this,"basePos");V(this,"rigScaleMult");V(this,"isReserve");V(this,"baseScale",1);V(this,"isPlaceholder",!0);V(this,"lungeOffset",0);V(this,"recoilOffset",0);V(this,"hopOffset",0);V(this,"flashTimer",0);V(this,"flashColor",new Ne(16777215));V(this,"targetOpacity",1);V(this,"currentOpacity",1);V(this,"targetTiltZ",0);V(this,"currentTiltZ",0);V(this,"stunned",!1);V(this,"deflecting",!1);V(this,"immortal",!1);V(this,"disposed",!1);this.side=e,this.basePos=(t==null?void 0:t.position)??xc[e],this.rigScaleMult=(t==null?void 0:t.scaleMult)??1,this.isReserve=!!(t!=null&&t.isReserve),this.textureLoader=new Ul,this.group=new Xn,this.group.position.set(this.basePos.x,0,this.basePos.z),this.rigScaleMult!==1&&this.group.scale.setScalar(this.rigScaleMult);const n=new Gr(Kr*.92,Kr,nr,24),r=new Vr({color:2500912,roughness:.88,metalness:.14});this.plinthMesh=new bt(n,r),this.plinthMesh.position.y=nr/2,this.plinthMesh.receiveShadow=!0,this.plinthMesh.castShadow=!0,this.group.add(this.plinthMesh);const s=new La(Kr*.72,Kr*.86,32);s.rotateX(-Math.PI/2);const a=new Ir({color:13936218,transparent:!0,opacity:.75,side:Wt});this.ringMesh=new bt(s,a),this.ringMesh.position.y=nr+.008,this.group.add(this.ringMesh),this.spritePivot=new Xn,this.spritePivot.position.y=nr,this.group.add(this.spritePivot);const o=new Ci($a,$a);o.translate(0,$a/2-.12,0),this.spriteMaterial=new Vr({color:this.isReserve?12433584:16777215,transparent:!0,alphaTest:.18,roughness:.78,metalness:.05,side:Wt}),this.spriteMesh=new bt(o,this.spriteMaterial),this.spriteMesh.castShadow=!0,this.spriteMesh.receiveShadow=!1,this.spritePivot.add(this.spriteMesh)}getCurrentUnitId(){return this.currentUnitId}setVisible(e){this.group.visible=e,e||(this.currentUnitId=null)}setUnit(e){if(this.disposed)return;this.currentUnitId=e.unitId,this.group.visible=!0,this.baseScale=e.scale??(e.isBoss?1.35:1),this.stunned=!1,this.deflecting=!1,this.immortal=!1,this.targetOpacity=e.hp>0?1:.25,this.currentOpacity=this.targetOpacity,this.targetTiltZ=e.hp>0?0:this.side==="player"?.55:-.55,this.currentTiltZ=this.targetTiltZ,this.ringMesh.material.color.set(Xa[e.family]??"#d4a65a"),this.applyPlaceholder(e.name,e.family);const n=++this.loadToken;e.sprite&&this.textureLoader.load(e.sprite,r=>{if(this.disposed||n!==this.loadToken){r.dispose();return}r.colorSpace=_t,r.minFilter=Tn,r.magFilter=$t,this.setTexture(r,!1)},void 0,()=>{})}applyPlaceholder(e,t){const n=vc(e,t);n&&this.setTexture(n,!0)}setTexture(e,t){this.currentTexture&&this.currentTexture.dispose(),this.currentTexture=e,this.isPlaceholder=t,this.spriteMaterial.map=e,this.spriteMaterial.needsUpdate=!0,this.applyScaleAndMirror()}applyScaleAndMirror(){const e=this.side==="enemy"&&!this.isPlaceholder?-1:1;this.spriteMesh.scale.set(e*this.baseScale,this.baseScale,1)}triggerLunge(){this.lungeOffset=this.side==="player"?1.15:-1.15,this.hopOffset=.24}triggerCastLift(){this.hopOffset=.35,this.flashColor.set(16110728),this.flashTimer=.28}triggerHitFlash(e){this.recoilOffset=this.side==="player"?-.42:.42,this.flashColor.set(e==="strong"?16734778:e==="weak"?10073036:16777215),this.flashTimer=e==="strong"?.35:.22}triggerHealPulse(){this.hopOffset=.18,this.flashColor.set(6219931),this.flashTimer=.32}triggerDodge(){this.recoilOffset=this.side==="player"?-.55:.55,this.hopOffset=.2}triggerKO(){this.targetOpacity=.18,this.targetTiltZ=this.side==="player"?.65:-.65}setStatusVisual(e,t){e==="stunned"&&(this.stunned=t),e==="deflecting"&&(this.deflecting=t),e==="undead_immortal"&&(this.immortal=t)}setSwapVisibility(e){this.targetOpacity=e?1:0}update(e,t){if(this.disposed)return;const n=Math.min(1,e*10);this.lungeOffset*=Math.max(0,1-e*8.5),this.recoilOffset*=Math.max(0,1-e*9.5),this.hopOffset*=Math.max(0,1-e*7.5),this.currentOpacity+=(this.targetOpacity-this.currentOpacity)*n,this.currentTiltZ+=(this.targetTiltZ-this.currentTiltZ)*n;const r=this.side==="player"?0:Math.PI*.7,s=this.targetOpacity>.5?Math.sin(t*2.4+r)*.045:0,a=this.stunned?Math.sin(t*7.5)*.09:0;if(this.group.position.x=this.basePos.x+this.lungeOffset+this.recoilOffset,this.spritePivot.position.y=nr+Math.max(0,this.hopOffset)+s,this.spritePivot.rotation.z=this.currentTiltZ+a,this.spriteMaterial.opacity=this.currentOpacity,this.flashTimer>0){this.flashTimer=Math.max(0,this.flashTimer-e);const o=Math.min(1,this.flashTimer*3.5);this.spriteMaterial.emissive.copy(this.flashColor),this.spriteMaterial.emissiveIntensity=o*.75}else this.deflecting?(this.spriteMaterial.emissive.set(8177919),this.spriteMaterial.emissiveIntensity=.28+Math.sin(t*6)*.1):this.immortal?(this.spriteMaterial.emissive.set(5425032),this.spriteMaterial.emissiveIntensity=.32+Math.sin(t*5)*.12):(this.spriteMaterial.emissive.set(0),this.spriteMaterial.emissiveIntensity=0)}dispose(){this.disposed||(this.disposed=!0,this.loadToken+=1,this.currentTexture&&(this.currentTexture.dispose(),this.currentTexture=null),this.plinthMesh.geometry.dispose(),this.plinthMesh.material.dispose(),this.ringMesh.geometry.dispose(),this.ringMesh.material.dispose(),this.spriteMesh.geometry.dispose(),this.spriteMaterial.dispose())}}function Vm(){if(typeof document>"u")return null;const i=document.createElement("canvas");i.width=512,i.height=512;const e=i.getContext("2d");if(!e)return null;const t=e.createRadialGradient(256,256,30,256,256,256);t.addColorStop(0,"#383d46"),t.addColorStop(.7,"#262a31"),t.addColorStop(1,"#181b21"),e.fillStyle=t,e.fillRect(0,0,512,512),e.strokeStyle="rgba(10, 12, 16, 0.45)",e.lineWidth=3;for(const r of[90,165,228])e.beginPath(),e.arc(256,256,r,0,Math.PI*2),e.stroke();for(let r=0;r<12;r++){const s=r/12*Math.PI*2;e.beginPath(),e.moveTo(256+Math.cos(s)*90,256+Math.sin(s)*90),e.lineTo(256+Math.cos(s)*245,256+Math.sin(s)*245),e.stroke()}for(let r=0;r<420;r++){const s=r*73%512,a=(r*197+31)%512;e.fillStyle=r%3===0?"rgba(215, 210, 195, 0.08)":"rgba(0, 0, 0, 0.12)",e.fillRect(s,a,2,2)}const n=new Pl(i);return n.colorSpace=_t,n.needsUpdate=!0,n}class yc{constructor(e){V(this,"group");V(this,"slabMesh");V(this,"rimMesh");V(this,"backdropMesh");V(this,"stoneTexture");V(this,"backdropTexture",null);V(this,"textureLoader",new Ul);V(this,"disposed",!1);this.group=new Xn,this.stoneTexture=Vm();const t=new Gr(5.6,6,.75,48),n=new Vr({color:16777215,map:this.stoneTexture??void 0,roughness:.92,metalness:.08});this.slabMesh=new bt(t,n),this.slabMesh.position.y=-.375,this.slabMesh.receiveShadow=!0,this.group.add(this.slabMesh);const r=new Da(5.55,.14,10,48);r.rotateX(Math.PI/2);const s=new Vr({color:3882823,roughness:.86,metalness:.12});this.rimMesh=new bt(r,s),this.rimMesh.position.y=.02,this.rimMesh.receiveShadow=!0,this.group.add(this.rimMesh);const a=new Ci(24,12.5),o=new Ir({color:1777705,fog:!0});this.backdropMesh=new bt(a,o),this.backdropMesh.position.set(0,4.4,-7.2),this.group.add(this.backdropMesh),e&&this.setBackdrop(e)}setBackdrop(e){this.disposed||this.textureLoader.load(e,t=>{if(this.disposed){t.dispose();return}this.backdropTexture&&this.backdropTexture.dispose(),t.colorSpace=_t,this.backdropTexture=t;const n=this.backdropMesh.material;n.map=t,n.color.set(13160150),n.needsUpdate=!0},void 0,()=>{})}dispose(){var e,t;this.disposed||(this.disposed=!0,(e=this.stoneTexture)==null||e.dispose(),(t=this.backdropTexture)==null||t.dispose(),this.slabMesh.geometry.dispose(),this.slabMesh.material.dispose(),this.rimMesh.geometry.dispose(),this.rimMesh.material.dispose(),this.backdropMesh.geometry.dispose(),this.backdropMesh.material.dispose())}}const Sc=550;class Mc{constructor(e){V(this,"driver");V(this,"activeTimer",null);V(this,"activeResolve",null);V(this,"cancelled",!1);V(this,"playing",!1);this.driver=e}isPlaying(){return this.playing}cancel(){if(this.cancelled=!0,this.activeTimer!==null&&(clearTimeout(this.activeTimer),this.activeTimer=null),this.activeResolve){const e=this.activeResolve;this.activeResolve=null,e()}this.playing=!1}async play(e,t={}){var r,s;this.cancel(),this.cancelled=!1,this.playing=!0;const n=t.beatMs??Sc;try{for(const a of e){if(this.cancelled)break;(s=(r=this.driver).onEvent)==null||s.call(r,a);const o=await this.dispatchEvent(a,n,t);if(this.cancelled)break;o>0&&await this.sleep(o)}}finally{this.driver.focusSide(null),this.playing=!1}}async dispatchEvent(e,t,n){var r;switch(e.type){case"ROUND_START":return this.driver.focusSide(null),Math.round(t*.25);case"UNIT_SWAPPED":{const s=(r=n.resolveUnit)==null?void 0:r.call(n,e.side,e.unitId);return this.driver.focusSide(e.side),s&&await this.driver.swapUnit(e.side,s),Math.round(t*.45)}case"ABILITY_USED":return this.driver.focusSide(e.side),this.driver.lunge(e.side),Math.round(t*.65);case"TURN_PASSED":return this.driver.emitCallout({side:e.side,text:"PASS",kind:"status"}),Math.round(t*.55);case"TURN_SKIPPED":return this.driver.emitCallout({side:e.side,text:"STUNNED",kind:"status"}),Math.round(t*.65);case"ATTACK_MISSED":return this.driver.dodge(e.targetSide),this.driver.emitCallout({side:e.targetSide,text:e.reason==="deflected"?"DEFLECTED":"MISS",kind:"miss"}),Math.round(t*.75);case"DAMAGE":{const s=e.effectiveness==="strong"?"strong":e.effectiveness==="weak"?"weak":"normal";this.driver.hitFlash(e.targetSide,s),this.driver.shake(s==="strong"?.22:.1);const a=e.effectiveness==="strong"?" ▲":e.effectiveness==="weak"?" ▼":"",o=e.effectiveness==="strong"?"strong":e.effectiveness==="weak"?"weak":"damage";this.driver.emitCallout({side:e.targetSide,text:`-${e.amount}${a}`,kind:o});const l=e.totalHits&&e.totalHits>1?.52:1;return Math.round(t*l)}case"HEAL":return e.amount>0?(this.driver.healPulse(e.side),this.driver.emitCallout({side:e.side,text:`+${e.amount}`,kind:"heal"}),Math.round(t*.75)):0;case"STATUS_APPLIED":return this.driver.setStatusVisual(e.side,e.statusId,!0),e.statusId==="deflecting"&&this.driver.castLift(e.side),this.driver.emitCallout({side:e.side,text:e.statusName,kind:"status"}),Math.round(t*.5);case"STATUS_EXPIRED":return this.driver.setStatusVisual(e.side,e.statusId,!1),Math.round(t*.2);case"STATUS_IMMUNE":return this.driver.emitCallout({side:e.side,text:"IMMUNE",kind:"miss"}),Math.round(t*.55);case"WEATHER_CHANGED":return this.driver.setWeather(e.weatherId),this.driver.emitCallout({side:"center",text:e.weatherName,kind:"weather"}),Math.round(t*.8);case"WEATHER_EXPIRED":return this.driver.setWeather(null),Math.round(t*.35);case"DELAYED_STRIKE_QUEUED":return this.driver.emitCallout({side:e.targetSide,text:`${e.abilityName} (${e.roundsRemaining}r)`,kind:"status"}),Math.round(t*.55);case"PASSIVE_TRIGGERED":return this.driver.emitCallout({side:e.side,text:Wm(e.passive),kind:"passive"}),Math.round(t*.45);case"UNIT_KO":return this.driver.ko(e.side),this.driver.shake(.26),this.driver.emitCallout({side:e.side,text:"KO!",kind:"strong"}),Math.round(t*1.25);case"FORCED_SWAP_REQUIRED":return this.driver.focusSide(null),0;case"BATTLE_END":return this.driver.focusSide(null),Math.round(t*.6)}}sleep(e){return e<=0||this.cancelled?Promise.resolve():new Promise(t=>{this.activeResolve=t,this.activeTimer=setTimeout(()=>{this.activeTimer=null,this.activeResolve=null,t()},e)})}}function Wm(i){switch(i){case"humanoid_recovery":return"Recovery";case"dragonkin_execution":return"Execution";case"flying_swiftness":return"Swiftness";case"undead_damned":return"Damned!";case"critter_elusive":return"Elusive";case"magic_spellshield":return"Spellshield";case"elemental_weatherproof":return"Weatherproof";case"beast_enrage":return"Enrage";case"aquatic_purity":return"Purity";case"mechanical_failsafe":return"Fail-Safe!";default:return i}}function bc(i){if(i!==void 0)return i;if(typeof window>"u")return!1;const e=window.innerWidth<=820,t=typeof window.matchMedia=="function"&&window.matchMedia("(pointer: coarse)").matches;return e||t}class Ec{constructor(e){V(this,"container");V(this,"renderer");V(this,"scene");V(this,"camera");V(this,"arena");V(this,"weather");V(this,"standees");V(this,"backlineStandees");V(this,"player");V(this,"onCallout");V(this,"onEvent");V(this,"hemiLight");V(this,"keyLight");V(this,"rimLight");V(this,"cameraMode");V(this,"framing");V(this,"focusLeanTarget",0);V(this,"focusLeanCurrent",0);V(this,"shakeIntensity",0);V(this,"rafId",null);V(this,"lastTimestamp",0);V(this,"elapsedSec",0);V(this,"paused",!1);V(this,"contextLost",!1);V(this,"disposed",!1);V(this,"resizeObserver",null);V(this,"handleVisibilityBound");V(this,"handleResizeBound");V(this,"handleContextLostBound");V(this,"handleContextRestoredBound");this.container=e.container,this.cameraMode=e.cameraMode??"gentle_pan",this.onCallout=e.onCallout,this.onEvent=e.onEvent;const t=bc(e.isMobile),n=Math.max(1,this.container.clientWidth||800),r=Math.max(1,this.container.clientHeight||450);this.renderer=new Gm({antialias:!t,alpha:!1,powerPreference:"high-performance"});const s=typeof window<"u"?Math.min(window.devicePixelRatio||1,2):1;this.renderer.setPixelRatio(s),this.renderer.setSize(n,r,!1),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=Do,this.renderer.outputColorSpace=_t,this.renderer.toneMapping=Bo,this.renderer.toneMappingExposure=1.05,this.renderer.domElement.style.width="100%",this.renderer.domElement.style.height="100%",this.renderer.domElement.style.display="block",this.container.appendChild(this.renderer.domElement),this.scene=new wu,this.framing=ds(n,r),this.camera=new Bt(this.framing.fov,n/r,.2,60),this.applyCameraPosition(0),this.hemiLight=new Nu(8295608,2761758,.85),this.scene.add(this.hemiLight);const a=t?1024:2048;this.keyLight=new kl(16770238,1.55),this.keyLight.position.set(4.5,9.5,6),this.keyLight.castShadow=!0,this.keyLight.shadow.mapSize.width=a,this.keyLight.shadow.mapSize.height=a,this.keyLight.shadow.camera.near=1,this.keyLight.shadow.camera.far=26,this.keyLight.shadow.camera.left=-7,this.keyLight.shadow.camera.right=7,this.keyLight.shadow.camera.top=7,this.keyLight.shadow.camera.bottom=-5,this.keyLight.shadow.bias=-5e-4,this.scene.add(this.keyLight),this.rimLight=new kl(7115460,.55),this.rimLight.position.set(-5,5.5,-5.5),this.scene.add(this.rimLight),this.arena=new yc(e.arenaBackdropUrl),this.scene.add(this.arena.group),this.weather=new _c(this.scene,this.hemiLight,this.keyLight,this.rimLight),this.standees={player:new Jn("player"),enemy:new Jn("enemy")},this.scene.add(this.standees.player.group),this.scene.add(this.standees.enemy.group),this.backlineStandees={player:[new Jn("player",{position:tr.player[0],scaleMult:.72,isReserve:!0}),new Jn("player",{position:tr.player[1],scaleMult:.68,isReserve:!0})],enemy:[new Jn("enemy",{position:tr.enemy[0],scaleMult:.72,isReserve:!0}),new Jn("enemy",{position:tr.enemy[1],scaleMult:.68,isReserve:!0})]};for(const o of["player","enemy"])for(const l of this.backlineStandees[o])l.setVisible(!1),this.scene.add(l.group);this.player=new Mc(this.createAnimationDriver()),this.handleVisibilityBound=()=>{typeof document<"u"&&document.hidden?this.pause():this.resume()},this.handleResizeBound=()=>this.resize(),this.handleContextLostBound=o=>{o.preventDefault(),this.contextLost=!0,this.stopLoop()},this.handleContextRestoredBound=()=>{this.contextLost=!1,this.resize(),!this.paused&&!this.disposed&&this.startLoop()},typeof document<"u"&&document.addEventListener("visibilitychange",this.handleVisibilityBound),typeof window<"u"&&window.addEventListener("resize",this.handleResizeBound),this.renderer.domElement.addEventListener("webglcontextlost",this.handleContextLostBound),this.renderer.domElement.addEventListener("webglcontextrestored",this.handleContextRestoredBound),typeof ResizeObserver<"u"&&(this.resizeObserver=new ResizeObserver(()=>this.resize()),this.resizeObserver.observe(this.container)),this.startLoop()}createAnimationDriver(){return{lunge:e=>this.standees[e].triggerLunge(),castLift:e=>this.standees[e].triggerCastLift(),hitFlash:(e,t)=>this.standees[e].triggerHitFlash(t),healPulse:e=>this.standees[e].triggerHealPulse(),dodge:e=>this.standees[e].triggerDodge(),ko:e=>this.standees[e].triggerKO(),setStatusVisual:(e,t,n)=>this.standees[e].setStatusVisual(t,n),setWeather:e=>this.setWeather(e),swapUnit:(e,t)=>this.swapUnit(e,t),focusSide:e=>{this.focusLeanTarget=e==="player"?-.45:e==="enemy"?.45:0},shake:e=>{this.shakeIntensity=Math.max(this.shakeIntensity,e)},emitCallout:e=>{var t;return(t=this.onCallout)==null?void 0:t.call(this,e)},onEvent:e=>{var t;return(t=this.onEvent)==null?void 0:t.call(this,e)}}}setUnits(e,t){this.disposed||(this.standees.player.setUnit(e),this.standees.enemy.setUnit(t))}setReserves(e,t){if(this.disposed)return;const n={player:e,enemy:t};for(const r of["player","enemy"]){const s=n[r],a=this.backlineStandees[r];for(let o=0;o<a.length;o++){const l=a[o],c=s[o];!c||c.hp<=0?l.setVisible(!1):(l.getCurrentUnitId()!==c.unitId||!l.group.visible)&&l.setUnit(c)}}}async swapUnit(e,t){if(this.disposed)return;const n=this.standees[e];n.setSwapVisibility(!1),await new Promise(r=>setTimeout(r,160)),!this.disposed&&(n.setUnit(t),n.setSwapVisibility(!0))}setWeather(e){this.disposed||this.weather.setWeather(e)}setCameraMode(e){this.cameraMode=e,e==="static"&&(this.focusLeanCurrent=0,this.shakeIntensity=0)}getCameraMode(){return this.cameraMode}playEvents(e,t){return this.disposed?Promise.resolve():this.player.play(e,t)}cancelPlayback(){this.player.cancel()}resize(e,t){if(this.disposed)return;const n=Math.max(1,e??this.container.clientWidth??800),r=Math.max(1,t??this.container.clientHeight??450),s=typeof window<"u"?Math.min(window.devicePixelRatio||1,2):1;this.renderer.setPixelRatio(s),this.renderer.setSize(n,r,!1),this.framing=ds(n,r),this.camera.fov=this.framing.fov,this.camera.aspect=n/r,this.camera.updateProjectionMatrix(),this.applyCameraPosition(0)}pause(){this.paused=!0,this.stopLoop()}resume(){this.disposed||this.contextLost||(this.paused=!1,this.lastTimestamp=0,this.startLoop())}startLoop(){if(this.rafId!==null||this.paused||this.contextLost||this.disposed)return;const e=t=>{if(this.paused||this.contextLost||this.disposed){this.rafId=null;return}const n=this.lastTimestamp>0?Math.min(.05,(t-this.lastTimestamp)/1e3):.016;this.lastTimestamp=t,this.elapsedSec+=n,this.update(n),this.renderer.render(this.scene,this.camera),this.rafId=requestAnimationFrame(e)};this.rafId=requestAnimationFrame(e)}stopLoop(){this.rafId!==null&&(cancelAnimationFrame(this.rafId),this.rafId=null)}update(e){this.standees.player.update(e,this.elapsedSec),this.standees.enemy.update(e,this.elapsedSec);for(const t of["player","enemy"])for(const n of this.backlineStandees[t])n.group.visible&&n.update(e,this.elapsedSec);this.weather.update(e,this.elapsedSec),this.applyCameraPosition(e)}applyCameraPosition(e){e>0&&(this.focusLeanCurrent+=(this.focusLeanTarget-this.focusLeanCurrent)*Math.min(1,e*5),this.shakeIntensity=Math.max(0,this.shakeIntensity-e*1.4));const t=Io(this.cameraMode,this.elapsedSec,this.focusLeanCurrent,this.shakeIntensity);this.camera.position.set(this.framing.x+t.x,this.framing.y+t.y,this.framing.z+t.z),this.camera.lookAt(this.framing.lookAtX,this.framing.lookAtY,this.framing.lookAtZ)}dispose(){if(!this.disposed){this.disposed=!0,this.player.cancel(),this.stopLoop(),typeof document<"u"&&document.removeEventListener("visibilitychange",this.handleVisibilityBound),typeof window<"u"&&window.removeEventListener("resize",this.handleResizeBound),this.renderer.domElement.removeEventListener("webglcontextlost",this.handleContextLostBound),this.renderer.domElement.removeEventListener("webglcontextrestored",this.handleContextRestoredBound),this.resizeObserver&&(this.resizeObserver.disconnect(),this.resizeObserver=null),this.standees.player.dispose(),this.standees.enemy.dispose();for(const e of["player","enemy"])for(const t of this.backlineStandees[e])t.dispose();this.arena.dispose(),this.weather.dispose(),this.scene.traverse(e=>{var t;if(e instanceof bt){(t=e.geometry)==null||t.dispose();const n=Array.isArray(e.material)?e.material:[e.material];for(const r of n)r==null||r.dispose()}}),this.renderer.dispose(),this.renderer.domElement.parentElement===this.container&&this.container.removeChild(this.renderer.domElement)}}}function Xm(i){if(typeof i!="string")return i;if(typeof document>"u")throw new Error("Cannot resolve container selector without a DOM document.");const e=document.getElementById(i.replace(/^#/,""))??document.querySelector(i);if(!e)throw new Error(`Battle container "${i}" not found in document.`);return e}function $m(){var e;const i=globalThis;return i.State??((e=i.SugarCube)==null?void 0:e.State)}function qm(){var e;const i=globalThis;return i.Engine??((e=i.SugarCube)==null?void 0:e.Engine)}function Ym(){const i=globalThis;return typeof i.jQuery=="function"?i.jQuery:typeof i.$=="function"?i.$:void 0}function ir(i){return{side:i.side,unitId:i.unitId,name:i.name,family:i.family,sprite:i.sprite,scale:i.scale,isBoss:i.isBoss,hp:i.hp,maxHp:i.maxHp}}async function Tc(i,e,t){const n=e.bookId??"ashmere",r=await i.loadContentPack(n),s=r.getEncounter(e.encounterId),a=r.getArena(s.arenaId),o=Xm(e.container),l=$m();let c;e.campaign?c=Fi(e.campaign,r,n):l!=null&&l.variables?(c=Fi(l.variables.campaign,r,n),l.variables.campaign=c):c=Fi(void 0,r,n);const d=eo(c,r);let h=!1,p=!1,u=null,g=[],_=[],m=0,f=null,E=null;const M=Ym(),S=()=>{z()};M&&typeof document<"u"&&M(document).one(":passagestart",S);const R=(N,q)=>{if(z(),!N)return;if(e.onNavigate){e.onNavigate(N,q);return}const G=qm();G&&typeof G.play=="function"&&G.play(N)},w=(N,q)=>{if(!u)return;const ee=(N==="player"?u.player:u.enemy).units.find(X=>X.unitId===q);return ee?ir(ee):void 0},C=()=>{if(!u||!E||!E.setReserves)return;const N=u.player.units.filter((G,ee)=>ee!==u.player.activeIndex&&G.hp>0).map(ir),q=u.enemy.units.filter((G,ee)=>ee!==u.enemy.activeIndex&&G.hp>0).map(ir);E.setReserves(N,q)},D=N=>{if(h||!f||!E)return;const q=e.seed!==void 0?e.seed+m:(Date.now()^m*2654435761)>>>0;u=go(r,{encounterId:e.encounterId,playerSquad:N.map(X=>({...X})),seed:q}),g=[];const G=tt(u,"player"),ee=tt(u,"enemy");E.setUnits(ir(G),ir(ee)),C(),E.setWeather(null),f.hideTeamSelect(),f.hideResultOverlay(),f.clearLog(),f.renderBattle(u,!1)},b=async N=>{if(!(h||!u||!f||!E)&&(f.appendLogEvents(N,u.round),await E.playEvents(N,{resolveUnit:w,beatMs:e.beatMs}),!(h||!u||!f))){if(C(),u.phase==="FINISHED"){const q=N.find(G=>G.type==="BATTLE_END");g=q&&q.type==="BATTLE_END"?[...q.xpResults]:[],f.renderBattle(u,!0),u.winner==="player"?(es(c,u,g,r),f.showVictory(u,g)):f.showDefeat(u);return}f.renderBattle(u,!1),u.phase==="AWAITING_ACTION"&&Vt(u,"player",r).autoSkip&&await y(void 0)}},y=async N=>{if(!(h||p||!u||!f||!E)&&u.phase!=="FINISHED"){p=!0,f.renderBattle(u,!0);try{let q;if(u.phase==="AWAITING_FORCED_SWAP"){if(!N||N.type!=="SWAP"){p=!1,f.renderBattle(u,!1);return}q=xo(u,N.targetIndex).events}else q=_o(u,r,N).events;p=!1,await b(q)}catch(q){p=!1,!h&&u&&f&&f.renderBattle(u,!1),console.error("[AshmereBattlefield] Error resolving battle turn:",q)}}};f=Co({container:o,pack:r,cameraMode:c.cameraMode,callbacks:{onTeamConfirm:N=>{h||(c.lastSquadIds=[...N],_=no(c,N,r),m=0,D(_))},onAction:N=>{y(N)},onCameraModeChange:N=>{h||(c.cameraMode=N,E==null||E.setCameraMode(N),f==null||f.setCameraMode(N))},onVictoryContinue:()=>{h||R(e.onWin,"victory")},onDefeatRetry:()=>{h||p||(m+=1,D(_))},onDefeatContinue:()=>{h||(u&&es(c,u,[],r),R(e.onLose,"defeat"))}}}),E=(e.createStage??(N=>new Ec(N)))({container:f.getStageContainer(),arenaBackdropUrl:a.backdrop,cameraMode:c.cameraMode,onCallout:N=>{h||f==null||f.showCallout(N)}});const W=to(c,r);f.showTeamSelect({encounter:s,roster:W,lastSquadIds:c.lastSquadIds,hardMode:c.hardMode,autoRallied:d,maxSquadSize:3,pack:r});function z(){h||(h=!0,M&&typeof document<"u"&&M(document).off(":passagestart",S),E&&(E.cancelPlayback(),E.dispose(),E=null),f&&(f.dispose(),f=null),t==null||t())}return{get state(){return u},campaign:c,dispose:z}}const wc="0.6.0-m6";function Ac(){var t,n;const i=globalThis,e=i.State??((t=i.SugarCube)==null?void 0:t.State);return(n=e==null?void 0:e.variables)==null?void 0:n.campaign}function Rc(i){const e=Jr(i),t=new Map;let n=null;function r(){if(n){const s=n;n=null,s.dispose()}}return{version:wc,async start(s){r();const a=s.bookId??"ashmere",o=await e.loadContentPack(a);t.set(a,o);const l=await Tc(e,s,()=>{n===l&&(n=null)});n=l},destroy:r,async preload(s="ashmere"){const a=await e.preload(s);t.set(s,a)},exportCampaignCode(s){const a=s??Ac(),o=t.get("ashmere"),l=Fi(a,o,"ashmere");return io(l)},importCampaignCode(s){return ro(s)},restCompendium(s){const a=s??Ac();if(!a||typeof a!="object")return;const o=a,l=typeof o.bookId=="string"?o.bookId:"ashmere",c=t.get(l)??t.get("ashmere");Qa(o,c)},createDefaultCampaign(s="ashmere"){return or(t.get(s),s)}}}const Cc=Rc();return typeof window<"u"&&(window.AshmereBattlefield=Cc),J.AB_HUD_CSS=So,J.ArenaDiorama=yc,J.AshmereBattlefield=Cc,J.BACKLINE_POSITIONS=tr,J.BattleHud=Ro,J.BattleStage=Ec,J.CAMERA_LOOK_AT=zi,J.CAMPAIGN_CODE_PREFIX=Ni,J.CAMPAIGN_SCHEMA_VERSION=ti,J.CANONICAL_FAMILY_IDS=sn,J.CANONICAL_FAMILY_NAMES=xn,J.DEFAULT_BEAT_MS=Sc,J.DESKTOP_CAMERA_POS=ii,J.DataLoadError=Ut,J.FAMILY_COLORS=Xa,J.FAMILY_MATRIX=co,J.HUD_FAMILY_COLORS=Fn,J.HUD_STYLE_ELEMENT_ID=cs,J.MAX_LEVEL=Un,J.MIN_LEVEL=sr,J.NEUTRAL_MULTIPLIER=lo,J.STANDEE_POSITIONS=xc,J.STARTER_COMPANION_IDS=Qr,J.STRONG_MULTIPLIER=ao,J.StandeeRig=Jn,J.TurnEventPlayer=Mc,J.VERSION=wc,J.WEAK_MULTIPLIER=oo,J.WEATHER_PRESETS=er,J.WeatherController=_c,J.applyBattleResultToCampaign=es,J.applyHardModeAutoRally=eo,J.applyUnitXp=Za,J.buildAbilityButtonViewModels=bo,J.buildCompendiumRoster=to,J.buildPlayerSquadInputs=no,J.chooseAiAction=ho,J.chooseAiForcedSwap=po,J.chooseTacticalAction=ls,J.chooseWildAction=fo,J.clampLevel=tn,J.clearDataCache=Wc,J.computeCameraFraming=ds,J.computeCameraOffset=Io,J.computeUnitStats=yn,J.createBattle=go,J.createBattleHud=Co,J.createBattlefieldAPI=Rc,J.createContentLoader=Jr,J.createContentPack=ja,J.createDefaultCampaign=or,J.createPlaceholderTexture=vc,J.createRng=so,J.cumulativeXpForLevel=Xc,J.detectMobileViewport=bc,J.distributeEncounterXp=Ja,J.ensureCampaign=Fi,J.exportCampaignCode=io,J.extractBookId=kc,J.findAbilitySlot=uo,J.formatTurnEventToLog=To,J.formatTurnEventsBatch=wo,J.getActiveUnit=tt,J.getCompendiumUnitMaxHp=lr,J.getEffectiveAccuracy=as,J.getEffectiveSpeed=rs,J.getEffectiveness=Nt,J.getLegalActions=Vt,J.getLegalSwapIndices=Oi,J.getOpponentSide=Nn,J.getSandstormFlatReduction=ss,J.getTeam=an,J.getTypeMultiplier=ni,J.hasStatus=It,J.importCampaignCode=ro,J.injectHudStyles=Mo,J.isUnitAlive=Ze,J.isUnitStunned=ns,J.loadBook=Hc,J.loadContentPack=Gc,J.loadCore=zc,J.preloadData=Vc,J.previewAbilityDamage=os,J.resolveInitialTeamSelection=Eo,J.resolveRound=_o,J.resolveWeatherPreset=gc,J.restCompendium=Qa,J.startBattleSession=Tc,J.submitForcedSwap=xo,J.unitCountsAsStatus=is,J.validateCampaignObject=ts,J.xpToNextLevel=ar,Object.defineProperty(J,Symbol.toStringTag,{value:"Module"}),J})({});
