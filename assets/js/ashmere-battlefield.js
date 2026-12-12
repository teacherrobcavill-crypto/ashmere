var AshmereBattlefieldBundle=(function(q){"use strict";var xg=Object.defineProperty;var vg=(q,sn,an)=>sn in q?xg(q,sn,{enumerable:!0,configurable:!0,writable:!0,value:an}):q[sn]=an;var z=(q,sn,an)=>vg(q,typeof sn!="symbol"?sn+"":sn,an);const sn=["humanoid","mechanical","undead","magic","aquatic","elemental","beast","critter","flying","dragonkin"],an={humanoid:"Humanoid",mechanical:"Mechanical",undead:"Undead",magic:"Magic",aquatic:"Aquatic",elemental:"Elemental",beast:"Beast",critter:"Critter",flying:"Flying",dragonkin:"Dragonkin"};class Ut extends Error{constructor(t,n,r){super(t);z(this,"url");z(this,"status");this.name="DataLoadError",this.url=n,this.status=r}}const eo=/^[a-z0-9][a-z0-9-]*$/i;function vn(i){return i!==null&&typeof i=="object"&&!Array.isArray(i)}function ed(i,e){if(!vn(i))throw new Ut("core.json root must be a JSON object.",e);if(i.schemaVersion!==1)throw new Ut(`core.json unsupported schemaVersion: ${String(i.schemaVersion)} (expected 1).`,e);if(!vn(i.weathers)||!vn(i.statuses)||!vn(i.abilities))throw new Ut("core.json is missing required weathers, statuses, or abilities tables.",e);return i}function td(i,e,t){if(!vn(i))throw new Ut(`${e}.json root must be a JSON object.`,t);if(i.schemaVersion!==1)throw new Ut(`${e}.json unsupported schemaVersion: ${String(i.schemaVersion)} (expected 1).`,t);if(i.bookId!==e)throw new Ut(`${e}.json bookId "${String(i.bookId)}" does not match requested "${e}".`,t);if(!vn(i.arenas)||!vn(i.units)||!vn(i.encounters))throw new Ut(`${e}.json is missing required arenas, units, or encounters tables.`,t);return i}function nd(i){const e=i.indexOf(":");if(e<=0)return null;const t=i.slice(0,e).trim();return eo.test(t)?t:null}function to(i,e){return{core:i,book:e,getUnit(t){const n=e.units[t];if(!n)throw new Error(`Unit "${t}" not found in book "${e.bookId}".`);return n},getAbility(t){const n=i.abilities[t];if(!n)throw new Error(`Ability "${t}" not found in core.json.`);return n},getStatus(t){const n=i.statuses[t];if(!n)throw new Error(`Status "${t}" not found in core.json.`);return n},getWeather(t){const n=i.weathers[t];if(!n)throw new Error(`Weather "${t}" not found in core.json.`);return n},getArena(t){const n=e.arenas[t];if(!n)throw new Error(`Arena "${t}" not found in book "${e.bookId}".`);return n},getEncounter(t){const n=e.encounters[t];if(!n)throw new Error(`Encounter "${t}" not found in book "${e.bookId}".`);return n},getWeatherDisplayName(t){var n,r;return((n=e.weatherDisplayNames)==null?void 0:n[t])??((r=i.weathers[t])==null?void 0:r.name)??t},getFamilyDisplayName(t){var n;return((n=e.familyDisplayNames)==null?void 0:n[t])??an[t]}}}function ns(i={}){const e=(i.baseUrl??"assets/data").replace(/\/+$/,"");let t=null;const n=new Map,r=new Map;function s(){const d=i.fetchImpl??globalThis.fetch;if(typeof d!="function")throw new Error("No fetch implementation available for AshmereBattlefield data loader.");return d}async function a(d){const h=s();let p;try{p=await h(d)}catch(u){const g=u instanceof Error?u.message:String(u);throw new Ut(`Network error fetching "${d}": ${g}`,d)}if(!p.ok)throw new Ut(`Failed to fetch "${d}": HTTP ${p.status} ${p.statusText}`.trim(),d,p.status);try{return await p.json()}catch(u){const g=u instanceof Error?u.message:String(u);throw new Ut(`Invalid JSON in "${d}": ${g}`,d)}}async function o(){if(!t){const d=`${e}/core.json`;t=a(d).then(h=>ed(h,d)).catch(h=>{throw t=null,h})}return t}async function l(d){const h=d.trim();if(!eo.test(h))throw new Ut(`Invalid bookId "${d}".`,`${e}/${d}.json`);let p=n.get(h);if(!p){const u=`${e}/${h}.json`;p=a(u).then(g=>td(g,h,u)).catch(g=>{throw n.delete(h),r.delete(h),g}),n.set(h,p)}return p}function c(d){const h=d.trim();let p=r.get(h);return p||(p=Promise.all([o(),l(h)]).then(([u,g])=>to(u,g)).catch(u=>{throw r.delete(h),u}),r.set(h,p)),p}return{loadCore:o,loadBook:l,loadContentPack:c,preload(d="ashmere"){return c(d)},clearCache(){t=null,n.clear(),r.clear()},getCachedBookIds(){return Array.from(n.keys())}}}const Ni=ns();function id(){return Ni.loadCore()}function rd(i){return Ni.loadBook(i)}function sd(i){return Ni.loadContentPack(i)}function ad(i="ashmere"){return Ni.preload(i)}function od(){Ni.clearCache()}const ni=1,cr=1,Un=25;function Vt(i){return Math.max(cr,Math.min(Un,Math.floor(i)))}function Nn(i,e,t=1,n=1){const r=Vt(e),s=t>0?t:1,a=n>0?n:1;return{maxHp:Math.round((100+i.hp*5*r*s)*a),power:Math.round(i.power*r*s),speed:Math.round(i.speed*r*s)}}function Fi(i){const e=Vt(i);return e>=Un?0:100*e}function ld(i){const e=Vt(i);let t=0;for(let n=1;n<e;n++)t+=Fi(n);return t}function no(i,e){const t=Vt(i.level),n=i.rank??1,r=i.hpMultiplier??1,s=Nn(i.baseStats,t,n,r),a=Math.max(0,Math.floor(i.xp)),o=Math.max(0,Math.floor(e));let l=t,c=a+o;for(;l<Un;){const h=Fi(l);if(c<h)break;c-=h,l+=1}l>=Un&&(c=0);const d=Nn(i.baseStats,l,n,r);return{unitId:i.unitId,xpGained:o,oldLevel:t,newLevel:l,oldXp:a,newXp:c,leveledUp:l>t,levelsGained:l-t,oldStats:s,newStats:d}}function io(i,e){if(i.length===0)return[];const t=Math.floor(Math.max(0,e)/i.length);return i.map(n=>no(n,t))}const Oi="ASHMERE1:",ro="ashmere:surveyor",so=["ashmere:surveyor","ashmere:lantern-jack","ashmere:ash-wisp","ashmere:brine-hound","ashmere:sluice-crow"],cd={"ashmere:surveyor":{name:"The Surveyor",family:"humanoid",baseStats:{hp:8,power:8,speed:8},hpMultiplier:2},"ashmere:lantern-jack":{name:"Lantern-Jack",family:"mechanical",baseStats:{hp:9,power:9,speed:6},hpMultiplier:1},"ashmere:ash-wisp":{name:"Ash-Wisp",family:"magic",baseStats:{hp:7,power:9,speed:8},hpMultiplier:1},"ashmere:brine-hound":{name:"Brine-Hound",family:"aquatic",baseStats:{hp:9,power:8,speed:7},hpMultiplier:1},"ashmere:sluice-crow":{name:"Sluice-Crow",family:"flying",baseStats:{hp:6,power:8,speed:10},hpMultiplier:1}};function ao(i,e){if(e&&e.book.units[i]){const t=e.getUnit(i);return{name:t.name,family:t.family,baseStats:t.baseStats,hpMultiplier:t.hpMultiplier??1}}return cd[i]??{name:i,family:"humanoid",baseStats:{hp:8,power:8,speed:8},hpMultiplier:1}}function oo(i,e,t="ashmere"){const n=i.map(r=>{const s={unitId:r,level:1,xp:0,hp:0,rank:1};return s.hp=Fn(s,e),s});return{schemaVersion:ni,bookId:t,hardMode:!1,cameraMode:"gentle_pan",lastSquadIds:i.slice(0,3),compendium:n}}function dr(i,e="ashmere"){return oo(so,i,e)}function lo(i,e="ashmere"){return oo([ro],i,e)}function Bi(i,e,t="ashmere"){if(!i||typeof i!="object")return dr(e,t);const n=i;if(!Array.isArray(n.compendium)||n.compendium.length===0){const r=dr(e,typeof n.bookId=="string"?n.bookId:t);return typeof n.hardMode=="boolean"&&(r.hardMode=n.hardMode),(n.cameraMode==="gentle_pan"||n.cameraMode==="static")&&(r.cameraMode=n.cameraMode),r}return n.schemaVersion=ni,n.bookId=typeof n.bookId=="string"&&n.bookId.length>0?n.bookId:t,n.hardMode=!!n.hardMode,n.cameraMode=n.cameraMode==="static"?"static":"gentle_pan",n.lastSquadIds=Array.isArray(n.lastSquadIds)?n.lastSquadIds.filter(r=>typeof r=="string"):n.compendium.slice(0,3).map(r=>r.unitId),n}function Fn(i,e){const t=ao(i.unitId,e);return Nn(t.baseStats,Vt(i.level),i.rank??1,t.hpMultiplier).maxHp}function co(i,e){if(!(!i||!Array.isArray(i.compendium)))for(const t of i.compendium)t.hp=Fn(t,e)}function uo(i,e,t){if(!i||!e||(Array.isArray(i.compendium)||(i.compendium=[]),i.compendium.some(r=>r.unitId===e)))return!1;const n={unitId:e,level:1,xp:0,hp:0,rank:1};return n.hp=Fn(n,t),i.compendium.push(n),Array.isArray(i.lastSquadIds)||(i.lastSquadIds=[]),i.lastSquadIds.length<3&&!i.lastSquadIds.includes(e)&&i.lastSquadIds.push(e),!0}function ho(i){if(!i||!i.hardMode||!Array.isArray(i.compendium))return 0;let e=0;for(const t of i.compendium)Math.floor(t.hp||0)<=0&&(e+=1);return e}function fo(i,e){return!i||!Array.isArray(i.compendium)?[]:i.compendium.map(t=>{const n=ao(t.unitId,e),r=Vt(t.level),s=Fn(t,e),a=i.hardMode?Math.max(0,Math.min(s,Math.floor(t.hp))):s,o=Fi(r),l=e?e.getFamilyDisplayName(n.family):an[n.family];return{unitId:t.unitId,name:n.name,family:l,level:r,xp:Math.max(0,Math.floor(t.xp||0)),xpNext:o,hp:a,maxHp:s,downed:!!(i.hardMode&&a<=0)}})}function po(i,e){if(!i.hardMode||i.compendium.filter(r=>e.book.units[r.unitId]?r.hp>0:!1).length>0)return!1;const n=[];for(const r of i.lastSquadIds)n.length<3&&i.compendium.some(s=>s.unitId===r)&&!n.includes(r)&&n.push(r);for(const r of i.compendium){if(n.length>=3)break;n.includes(r.unitId)||n.push(r.unitId)}for(const r of i.compendium)n.includes(r.unitId)&&(r.hp=1);return n.length>0&&(i.lastSquadIds=[...n]),n.length>0}function mo(i,e){const t=[];for(const n of i.compendium){if(!e.book.units[n.unitId])continue;const r=e.getUnit(n.unitId),s=Vt(n.level),a=n.rank??1,o=Nn(r.baseStats,s,a,r.hpMultiplier??1),l=i.hardMode?Math.max(0,Math.min(o.maxHp,Math.floor(n.hp))):o.maxHp;t.push({unitId:r.id,name:r.name,family:r.family,level:s,xp:Math.max(0,Math.floor(n.xp)),maxHp:o.maxHp,hp:l,power:o.power,speed:o.speed,rank:a,sprite:r.sprite})}return t}function go(i,e,t){const n=new Map(i.compendium.map(s=>[s.unitId,s])),r=[];for(const s of e.slice(0,3)){const a=n.get(s);if(!a||!t.book.units[s])continue;const o=Fn(a,t),l=i.hardMode?Math.max(0,Math.min(o,Math.floor(a.hp))):o;r.push({unitId:a.unitId,level:Vt(a.level),xp:Math.max(0,Math.floor(a.xp)),hp:l,rank:a.rank??1})}return r}function is(i,e,t,n){const r=new Map(i.compendium.map(a=>[a.unitId,a])),s=new Map(t.map(a=>[a.unitId,a]));i.lastSquadIds=e.player.units.map(a=>a.unitId);for(const a of e.player.units){const o=r.get(a.unitId);if(!o)continue;if(e.winner==="player"){const c=s.get(a.unitId);c&&(o.level=c.newLevel,o.xp=c.newXp)}const l=Fn(o,n);i.hardMode?o.hp=Math.max(0,Math.min(l,Math.floor(a.hp))):o.hp=l}}function dd(i){if(typeof Buffer<"u")return Buffer.from(i,"utf8").toString("base64").replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/g,"");const e=new TextEncoder().encode(i);let t="";for(let n=0;n<e.length;n++)t+=String.fromCharCode(e[n]);return btoa(t).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/g,"")}function ud(i){const e=i.replace(/-/g,"+").replace(/_/g,"/")+"=".repeat((4-i.length%4)%4);if(typeof Buffer<"u")return Buffer.from(e,"base64").toString("utf8");const t=atob(e),n=new Uint8Array(t.length);for(let r=0;r<t.length;r++)n[r]=t.charCodeAt(r);return new TextDecoder().decode(n)}function _o(i){const e=rs(i),t=JSON.stringify(e);return`${Oi}${dd(t)}`}function xo(i){if(typeof i!="string")throw new Error("Campaign code must be a string.");const e=i.trim();if(!e.startsWith(Oi))throw new Error(`Invalid campaign code: expected "${Oi}" prefix.`);const t=e.slice(Oi.length);if(!t)throw new Error("Invalid campaign code: empty payload.");let n;try{const r=ud(t);n=JSON.parse(r)}catch{throw new Error("Invalid campaign code: could not decode JSON payload.")}return rs(n)}function rs(i){if(!i||typeof i!="object"||Array.isArray(i))throw new Error("Invalid campaign data: expected an object.");const e=i;if(e.schemaVersion!==ni)throw new Error(`Unsupported campaign schemaVersion: expected ${ni}, got ${String(e.schemaVersion)}.`);if(typeof e.bookId!="string"||e.bookId.trim().length===0)throw new Error("Invalid campaign data: bookId must be a non-empty string.");if(typeof e.hardMode!="boolean")throw new Error("Invalid campaign data: hardMode must be a boolean.");const t=e.cameraMode==="static"||e.cameraMode==="gentle_pan"?e.cameraMode:(()=>{throw new Error('Invalid campaign data: cameraMode must be "gentle_pan" or "static".')})();if(!Array.isArray(e.lastSquadIds)||!e.lastSquadIds.every(s=>typeof s=="string"))throw new Error("Invalid campaign data: lastSquadIds must be an array of strings.");if(!Array.isArray(e.compendium)||e.compendium.length===0)throw new Error("Invalid campaign data: compendium must be a non-empty array.");const n=new Set,r=e.compendium.map((s,a)=>{if(!s||typeof s!="object"||Array.isArray(s))throw new Error(`Invalid campaign data: compendium[${a}] must be an object.`);const o=s;if(typeof o.unitId!="string"||o.unitId.trim().length===0)throw new Error(`Invalid campaign data: compendium[${a}].unitId must be a non-empty string.`);if(n.has(o.unitId))throw new Error(`Invalid campaign data: duplicate unitId "${o.unitId}".`);if(n.add(o.unitId),typeof o.level!="number"||!Number.isInteger(o.level)||o.level<cr||o.level>Un)throw new Error(`Invalid campaign data: compendium[${a}].level must be an integer between ${cr} and ${Un}.`);if(typeof o.xp!="number"||!Number.isFinite(o.xp)||o.xp<0)throw new Error(`Invalid campaign data: compendium[${a}].xp must be a non-negative number.`);if(typeof o.hp!="number"||!Number.isFinite(o.hp)||o.hp<0)throw new Error(`Invalid campaign data: compendium[${a}].hp must be a non-negative number.`);if(o.rank!==void 0&&(typeof o.rank!="number"||!Number.isFinite(o.rank)||o.rank<=0))throw new Error(`Invalid campaign data: compendium[${a}].rank must be a positive number.`);return{unitId:o.unitId,level:o.level,xp:Math.floor(o.xp),hp:Math.floor(o.hp),rank:o.rank??1}});return{schemaVersion:ni,bookId:e.bookId.trim(),hardMode:e.hardMode,cameraMode:t,lastSquadIds:[...e.lastSquadIds],compendium:r}}function vo(i){let e=i>>>0;function t(){e=e+1831565813>>>0;let o=Math.imul(e^e>>>15,1|e);return o=o+Math.imul(o^o>>>7,61|o)^o,((o^o>>>14)>>>0)/4294967296}function n(o,l){if(l<=o)return o;const c=l-o+1;return o+Math.floor(t()*c)}function r(o){return o<=0?!1:o>=100?!0:t()*100<o}function s(o){if(o.length===0)throw new Error("Cannot pick from an empty array.");return o[Math.floor(t()*o.length)]}function a(){return e}return{next:t,int:n,chance:r,pick:s,getState:a}}const yo=1.5,So=2/3,Mo=1,bo={humanoid:{strongAgainst:"dragonkin",weakAgainst:"beast"},dragonkin:{strongAgainst:"magic",weakAgainst:"undead"},flying:{strongAgainst:"aquatic",weakAgainst:"dragonkin"},undead:{strongAgainst:"humanoid",weakAgainst:"aquatic"},critter:{strongAgainst:"undead",weakAgainst:"humanoid"},magic:{strongAgainst:"flying",weakAgainst:"mechanical"},elemental:{strongAgainst:"mechanical",weakAgainst:"critter"},beast:{strongAgainst:"critter",weakAgainst:"flying"},aquatic:{strongAgainst:"elemental",weakAgainst:"magic"},mechanical:{strongAgainst:"beast",weakAgainst:"elemental"}};function Nt(i,e){const t=bo[i];return t.strongAgainst===e?"strong":t.weakAgainst===e?"weak":"neutral"}function ki(i,e){const t=Nt(i,e);return t==="strong"?yo:t==="weak"?So:Mo}function Eo(i,e){return i.statuses.some(t=>t.id===e)}function ss(i){return Math.round(5+2.5*i)}function To(i){return i.effects.some(e=>e.kind==="damage"||e.kind==="multiHit"||e.kind==="ramp"||e.kind==="conditionalBonus"||e.kind==="dot"||e.kind==="delayedHit"||e.kind==="applyStatus"&&e.target==="enemy")}function wo(i){return i.effects.some(e=>e.kind==="damage"||e.kind==="multiHit"||e.kind==="ramp"||e.kind==="conditionalBonus"||e.kind==="delayedHit"||e.kind==="dot")}function as(i,e){const t=e.core.abilities.field_draught,n=t==null?void 0:t.effects.find(s=>s.kind==="heal"),r=(n==null?void 0:n.healPct)??.35;return Math.max(1,Math.round(i.maxHp*r))}function os(i){var p;const{state:e,attacker:t,defender:n,family:r,base:s,pack:a}=i,o=Nt(r,n.family),l=ki(r,n.family);let c=s*(1+t.power/20)*l;const d=t.family==="beast"&&t.hp<t.maxHp*.5;d&&(c*=1.25);const h=t.family==="dragonkin"&&t.dragonkinBuffActive;if(h&&(c*=1.5),e.weather){const u=a.core.weathers[e.weather.id],g=(p=u==null?void 0:u.familyDamageBonus)==null?void 0:p[r];g&&(c*=1+g)}return{rawAmount:c,effectiveness:o,typeMult:l,beastEnrageTriggered:d,dragonkinExecTriggered:h}}function ls(i){var _;const{state:e,defender:t,effectiveness:n,sourceKind:r}=i;let s=i.rawAmount;const a=r==="dot"&&t.family==="aquatic";a&&(s*=.5);const o=Eo(t,"howl_amp");o&&(s*=2);const l=Eo(t,"braced");l&&(s*=.5);const c=t.isBoss&&t.bossDamageReduction>0;c&&(s*=1-t.bossDamageReduction);const d=((_=e.weather)==null?void 0:_.id)==="sandstorm";if(d){const m=ss(t.level);s=Math.max(0,s-m)}let h=Math.round(s),p=s,u=!1;const g=Math.floor(t.maxHp*.35);return t.family==="magic"&&h>0&&h>g&&(h=g,p=g,u=!0),{amount:h,unroundedAmount:p,effectiveness:n,amplifiedByHowl:o,reducedByBraced:l,reducedByBoss:c,reducedBySandstorm:d,cappedByMagic:u,magicCapAmount:g,aquaticPurityTriggered:a}}function Ao(i){const e=os(i),t=ls({state:i.state,defender:i.defender,rawAmount:e.rawAmount,effectiveness:e.effectiveness,sourceKind:"ability"});return{...e,...t}}function On(i){return i==="player"?"enemy":"player"}function on(i,e){return e==="player"?i.player:i.enemy}function tt(i,e){const t=on(i,e);return t.units[t.activeIndex]}function Ke(i){return i.hp>0}function tn(i,e){return i.statuses.some(t=>t.id===e)}function cs(i,e){return i.statuses.some(t=>{const n=e.core.statuses[t.id];return!!(n!=null&&n.preventsAbilities)})}function ds(i,e,t,n){if(tn(e,t))return!0;if(!i.weather||e.family==="elemental")return!1;const r=n.core.weathers[i.weather.id];return(r==null?void 0:r.countsAsStatus)===t}function us(i){return i.family==="flying"&&i.hp>i.maxHp*.5?Math.round(i.speed*1.5):i.speed}function hd(i){return ss(i)}function hs(i,e,t,n){var s;for(const a of t.effects)if(a.kind==="conditionalBonus"&&a.requires.weather&&((s=i.weather)==null?void 0:s.id)===a.requires.weather)return 100;let r=t.accuracy;if(i.weather&&e.family!=="elemental"){const a=n.core.weathers[i.weather.id];a!=null&&a.accuracyMod&&(r+=Math.round(a.accuracyMod*100))}return Math.max(0,Math.min(100,r))}function zi(i,e){const t=on(i,e),n=[];for(let r=0;r<t.units.length;r++)r!==t.activeIndex&&Ke(t.units[r])&&n.push(r);return n}function Ft(i,e,t){const n=tt(i,e),r=zi(i,e),s=Ke(n)&&cs(n,t),a=[!1,!1,!1];if(Ke(n)&&!s)for(let h=0;h<3;h++)a[h]=n.cooldowns[h]<=0;const o=Ke(n)&&!s&&n.healCooldown<=0,l=a[0]||a[1]||a[2]||o,c=s&&r.length===0,d=s&&r.length>0||!s&&!l;return{canUseAbility:a,canHeal:o,legalSwapIndices:r,canPass:d,isStunned:s,autoSkip:c}}function fs(i,e,t,n,r){var h;const s=Nt(n.family,t.family),a=hs(i,e,n,r);let o=0,l=1,c=!1;for(const p of n.effects)if(p.kind==="damage")o+=p.base;else if(p.kind==="multiHit")o+=p.base,l=(p.minHits+p.maxHits)/2;else if(p.kind==="ramp"){const u=e.lastRampAbilityId===n.id?Math.min(p.maxStacks-1,e.rampStacks):0;o+=p.base+u*p.stepBase}else if(p.kind==="conditionalBonus"){const u=!p.requires.weather||((h=i.weather)==null?void 0:h.id)===p.requires.weather,g=!p.requires.targetStatus||ds(i,t,p.requires.targetStatus,r);c=u&&g,o+=c?p.base+p.bonusBase:p.base}if(o<=0)return{estimatedDamage:0,effectiveness:s,accuracy:a,conditionMet:c};const d=Ao({state:i,attacker:e,defender:t,family:n.family,base:o,pack:r});return{estimatedDamage:Math.round(d.unroundedAmount*l),effectiveness:d.effectiveness,accuracy:a,conditionMet:c}}function Ro(i,e){for(let t=0;t<3;t++)if(i.abilities[t]===e)return t;return null}function Co(i,e,t){const n=tt(i,e),r=n.aiProfile??i.aiProfile;if(r==="scripted"){const s=fd(i,e,n,t);return s||ps(i,e,t)}return r==="tactical"?ps(i,e,t):Io(i,e,t)}function Io(i,e,t){const n=Ft(i,e,t),r=[];for(let s=0;s<3;s++)n.canUseAbility[s]&&r.push(s);return r.length>0?{type:"ABILITY",abilityIndex:i.rng.pick(r)}:{type:"PASS"}}function ps(i,e,t){var d,h;const n=tt(i,e),r=tt(i,On(e)),s=Ft(i,e,t),a=[];for(let p=0;p<3;p++){if(!s.canUseAbility[p])continue;const u=p,g=t.getAbility(n.abilities[u]),_=fs(i,n,r,g,t);let m=_.estimatedDamage*(_.accuracy/100);const f=_.estimatedDamage>=r.hp&&_.accuracy>=80;f&&(m+=120+(g.cooldown===0?15:0));for(const E of g.effects)if(E.kind==="setWeather")if(((d=i.weather)==null?void 0:d.id)===E.weatherId)m-=30;else{const M=n.abilities.some(S=>{const A=t.getAbility(S);return A.effects.some(w=>w.kind==="conditionalBonus"&&(w.requires.weather===E.weatherId||E.weatherId==="scorched_earth"&&w.requires.targetStatus==="burning")||E.weatherId==="cleansing_rain"&&A.family==="aquatic")});m+=M?45:22}else if(E.kind==="heal"||E.kind==="hot"){const M=n.hp/n.maxHp;E.kind==="hot"&&tn(n,E.statusId)?m-=20:M<.45?m+=85:M<.7?m+=25:m-=15}else if(E.kind==="dot")!f&&!tn(r,E.statusId)&&(m+=28);else if(E.kind==="delayedHit")m+=32;else if(E.kind==="deflect")i.delayedStrikes.some(S=>S.targetSide===e&&S.roundsRemaining===1)?m+=70:n.hp/n.maxHp<.35?m+=30:m+=8;else if(E.kind==="applyStatus")if(!f&&E.statusId==="stunned"){const M=r.isBoss||r.family==="critter"||((h=i.weather)==null?void 0:h.id)==="arcane_winds"||tn(r,"stun_immune");m+=M?-10:40}else!f&&E.statusId==="howl_amp"&&(m+=tn(r,"howl_amp")?-25:42);a.push({action:{type:"ABILITY",abilityIndex:u},score:m})}if(s.legalSwapIndices.length>0&&(e!=="enemy"||i.round-i.lastEnemySwapRound>=2)){const p=on(i,e),u=Nt(r.family,n.family);for(const g of s.legalSwapIndices){const _=p.units[g];let m=0;s.isStunned&&(m+=50),u==="strong"&&(m+=25);const f=_.abilities.some(M=>{const S=t.getAbility(M);return Nt(S.family,r.family)==="strong"}),E=Nt(r.family,_.family)==="strong";f&&!E&&(m+=35),m+=_.hp/_.maxHp*10,m>55&&a.push({action:{type:"SWAP",targetIndex:g},score:m})}}if(a.length===0)return{type:"PASS"};let l=-1/0;for(const p of a)p.score>l&&(l=p.score);const c=a.filter(p=>Math.abs(p.score-l)<.001);return i.rng.pick(c).action}function fd(i,e,t,n){const r=t.script;if(!r||r.length===0)return null;const s=Ft(i,e,n),a=on(i,e);for(let o=0;o<r.length;o++){const l=r[o];if(!pd(i,t,l,o))continue;const c=md(l,t,s,a.units);if(c)return l.when.once&&t.firedScriptRules.push(o),c}return null}function pd(i,e,t,n){var s,a;const{when:r}=t;if(r.once&&e.firedScriptRules.includes(n)||r.turn!==void 0&&i.round!==r.turn)return!1;if(r.turnMod!==void 0){const o=r.remainder??0;if(i.round%r.turnMod!==o)return!1}return!(r.hpBelowPct!==void 0&&e.hp/e.maxHp*100>=r.hpBelowPct||r.weather!==void 0&&((s=i.weather)==null?void 0:s.id)!==r.weather||r.weatherNot!==void 0&&((a=i.weather)==null?void 0:a.id)===r.weatherNot)}function md(i,e,t,n){if(i.action.type==="PASS")return{type:"PASS"};if(i.action.type==="SWAP"){const r=i.action.targetIndex;return r!==void 0?t.legalSwapIndices.includes(r)&&Ke(n[r])?{type:"SWAP",targetIndex:r}:null:t.legalSwapIndices.length>0?{type:"SWAP",targetIndex:t.legalSwapIndices[0]}:null}if(i.action.type==="ABILITY"){const r=Ro(e,i.action.abilityId);return r===null||!t.canUseAbility[r]?null:{type:"ABILITY",abilityIndex:r}}return null}function Po(i,e,t){const n=zi(i,e);if(n.length===0)throw new Error(`No living reserves available for ${e} forced swap.`);if(n.length===1)return n[0];const r=on(i,e),s=tt(i,On(e));let a=n[0],o=-1/0;for(const l of n){const c=r.units[l];let d=c.hp/c.maxHp*10;c.abilities.some(h=>{const p=t.getAbility(h);return Nt(p.family,s.family)==="strong"})&&(d+=30),Nt(s.family,c.family)==="strong"&&(d-=20),d>o&&(o=d,a=l)}return a}let Lo=0;function Do(i,e){const t=i.getEncounter(e.encounterId);if(e.playerSquad.length===0)throw new Error("Cannot start a battle with an empty player squad.");const n=(e.seed??2654435769)>>>0,r=vo(n),s=e.playerSquad.slice(0,3).map((g,_)=>{const m=i.getUnit(g.unitId),f=Vt(g.level),E=g.rank??1,M=Nn(m.baseStats,f,E,m.hpMultiplier??1),S=g.hp!==void 0?Math.max(0,Math.min(M.maxHp,Math.floor(g.hp))):M.maxHp;return{slotId:`player:${_}`,side:"player",teamIndex:_,unitId:m.id,name:m.name,family:m.family,level:f,xp:Math.max(0,Math.floor(g.xp??0)),rank:E,hpMultiplier:m.hpMultiplier??1,baseStats:{...m.baseStats},maxHp:M.maxHp,hp:S,power:M.power,speed:M.speed,abilities:[...m.abilities],cooldowns:[0,0,0],healCooldown:0,statuses:[],isBoss:!1,bossDamageReduction:0,firedScriptRules:[],usedMechanicalRevive:!1,usedUndeadPassive:!1,dealtDamageThisRound:!1,actedThisRound:!1,dragonkinBuffPending:!1,dragonkinBuffActive:!1,lastRampAbilityId:null,rampStacks:0,sprite:m.sprite,scale:m.scale}});if(s.findIndex(g=>g.hp>0)===-1)for(const g of s)g.hp=1;const o=Math.max(0,s.findIndex(g=>g.hp>0)),l=!!t.isBoss,c=l?t.bossDamageReduction??.5:0,d=Math.max(1,Math.round(s.reduce((g,_)=>g+_.level,0)/s.length)),p=s.length<3?l?.85:.75:1,u=t.enemies.map((g,_)=>{const m=i.getUnit(g.unitId),f=Vt(g.level),E=l?Math.max(1,d<f?Math.max(d,f-1):f):Math.min(f,d),M=g.rank,S=Nn(m.baseStats,E,M,m.hpMultiplier??1),A=Math.max(1,Math.round(S.maxHp*p)),w=Math.max(1,Math.round(S.power*p));return{slotId:`enemy:${_}`,side:"enemy",teamIndex:_,unitId:m.id,name:m.name,family:m.family,level:E,xp:0,rank:M,hpMultiplier:m.hpMultiplier??1,baseStats:{...m.baseStats},maxHp:A,hp:A,power:w,speed:S.speed,abilities:[...m.abilities],cooldowns:[0,0,0],healCooldown:0,statuses:[],isBoss:l,bossDamageReduction:c,aiProfile:g.aiProfile,script:g.script,firedScriptRules:[],usedMechanicalRevive:!1,usedUndeadPassive:!1,dealtDamageThisRound:!1,actedThisRound:!1,dragonkinBuffPending:!1,dragonkinBuffActive:!1,lastRampAbilityId:null,rampStacks:0,sprite:m.sprite,scale:m.scale}});return{encounterId:t.id,encounterTitle:t.title,arenaId:t.arenaId,aiProfile:t.aiProfile,xpReward:t.xpReward,isBoss:l,bossDamageReduction:c,seed:n,rng:r,round:1,phase:"AWAITING_ACTION",winner:null,weather:null,delayedStrikes:[],player:{side:"player",units:s,activeIndex:o},enemy:{side:"enemy",units:u,activeIndex:0},lastEnemySwapRound:-99}}function Uo(i,e,t,n){if(i.phase!=="AWAITING_ACTION")throw new Error(`Cannot resolve round in phase "${i.phase}".`);const r=[];for(const M of i.player.units)M.dealtDamageThisRound=!1,M.actedThisRound=!1;for(const M of i.enemy.units)M.dealtDamageThisRound=!1,M.actedThisRound=!1;const s=Ft(i,"player",e);let a,o=!1;if(s.autoSkip)a={type:"PASS"},o=!0;else{if(!t)throw new Error("Player action is required when not auto-skipping.");Fo(i,"player",t,e),a=t}const l=Ft(i,"enemy",e);let c,d=!1;l.autoSkip?(c={type:"PASS"},d=!0):n?(Fo(i,"enemy",n,e),c=n):c=Co(i,"enemy",e);const{firstSide:h,speedTie:p}=gd(i,a,c,e),u=On(h);r.push({type:"ROUND_START",round:i.round,firstSide:h,speedTie:p});const g={player:a,enemy:c},_={player:o,enemy:d},m={player:!1,enemy:!1};for(const M of[h,u]){const S=g[M];S.type==="SWAP"&&(ur(i,M,S.targetIndex,!1,r,e),m[M]=!0,M==="enemy"&&(i.lastEnemySwapRound=i.round))}for(const M of[h,u]){if(m[M])continue;const S=tt(i,M);if(!Ke(S))continue;S.actedThisRound=!0;const A=g[M];if(cs(S,e)){A.type==="PASS"&&!_[M]?r.push({type:"TURN_PASSED",side:M,unitId:S.unitId,unitName:S.name}):r.push({type:"TURN_SKIPPED",side:M,unitId:S.unitId,unitName:S.name,reason:"stunned"});continue}if(A.type==="PASS"){r.push({type:"TURN_PASSED",side:M,unitId:S.unitId,unitName:S.name});continue}if(A.type==="HEAL"){_d(i,M,e,r);continue}if(A.type==="ABILITY"&&(xd(i,M,A.abilityIndex,e,r,A.allyTargetIndex),Gi(i,r)))return{events:r,phase:i.phase,winner:i.winner}}if(Sd(i,e,r),Gi(i,r))return{events:r,phase:i.phase,winner:i.winner};if(Md(i,h,u,e,r),Gi(i,r))return{events:r,phase:i.phase,winner:i.winner};if(bd(i,h,u,e,r),Gi(i,r))return{events:r,phase:i.phase,winner:i.winner};if(Ed(i,h,u,e,r),Td(i,e,r),Gi(i,r))return{events:r,phase:i.phase,winner:i.winner};const f=tt(i,"enemy");if(!Ke(f)){const M=Po(i,"enemy",e);ur(i,"enemy",M,!0,r)}const E=tt(i,"player");if(!Ke(E)){const M=zi(i,"player");if(M.length===1)ur(i,"player",M[0],!0,r);else if(M.length>1)return i.phase="AWAITING_FORCED_SWAP",r.push({type:"FORCED_SWAP_REQUIRED",side:"player",legalSwapIndices:M}),{events:r,phase:i.phase,winner:i.winner}}return i.round+=1,{events:r,phase:i.phase,winner:i.winner}}function No(i,e){if(i.phase!=="AWAITING_FORCED_SWAP")throw new Error(`Cannot submit forced swap in phase "${i.phase}".`);if(!zi(i,"player").includes(e))throw new Error(`Invalid forced swap target index ${e}.`);const n=[];return ur(i,"player",e,!0,n),i.phase="AWAITING_ACTION",i.round+=1,{events:n,phase:i.phase,winner:i.winner}}function Fo(i,e,t,n){const r=Ft(i,e,n);if(t.type==="ABILITY"){if(!r.canUseAbility[t.abilityIndex])throw new Error(`Illegal ABILITY action: slot ${t.abilityIndex} is not usable for ${e}.`);return}if(t.type==="SWAP"){if(!r.legalSwapIndices.includes(t.targetIndex))throw new Error(`Illegal SWAP action: target index ${t.targetIndex} is not a living reserve for ${e}.`);return}if(t.type==="HEAL"){if(!r.canHeal)throw new Error(`Illegal HEAL action: Field Draught is on cooldown or unit is stunned for ${e}.`);return}if(t.type==="PASS"&&!r.canPass&&!r.autoSkip)throw new Error(`Illegal PASS action for ${e} when abilities are available.`)}function Oo(i,e,t,n){if(t.type==="SWAP")return 100;if(t.type==="HEAL")return 0;if(t.type==="PASS")return-1;const r=tt(i,e);return n.getAbility(r.abilities[t.abilityIndex]).priority}function gd(i,e,t,n){const r=Oo(i,"player",e,n),s=Oo(i,"enemy",t,n);if(r>s)return{firstSide:"player",speedTie:!1};if(s>r)return{firstSide:"enemy",speedTie:!1};const a=us(tt(i,"player")),o=us(tt(i,"enemy"));return a>o?{firstSide:"player",speedTie:!1}:o>a?{firstSide:"enemy",speedTie:!1}:{firstSide:i.rng.chance(50)?"player":"enemy",speedTie:!0}}function ur(i,e,t,n,r,s){const a=on(i,e),o=a.activeIndex,l=a.units[o];l.lastRampAbilityId=null,l.rampStacks=0,a.activeIndex=t;const c=a.units[t];n||(c.actedThisRound=!0),r.push({type:"UNIT_SWAPPED",side:e,fromIndex:o,toIndex:t,unitId:c.unitId,unitName:c.name,forced:n}),!n&&s&&yn(c,s,r,{id:"braced",duration:1})}function _d(i,e,t,n){const r=tt(i,e),s=t.core.abilities.field_draught,a=(s==null?void 0:s.cooldown)??3;r.healCooldown=a+1,r.lastRampAbilityId=null,r.rampStacks=0,n.push({type:"ABILITY_USED",side:e,unitId:r.unitId,unitName:r.name,abilityId:(s==null?void 0:s.id)??"field_draught",abilityName:(s==null?void 0:s.name)??"Field Draught",family:(s==null?void 0:s.family)??r.family,style:(s==null?void 0:s.style)??"buff"});const o=as(r,t);Hi(i,r,o,"ability",t,n,{abilityId:(s==null?void 0:s.id)??"field_draught"})}function xd(i,e,t,n,r,s){var p;const a=tt(i,e),o=On(e),l=tt(i,o),c=n.getAbility(a.abilities[t]);c.cooldown>0&&(a.cooldowns[t]=c.cooldown+1);const d=c.effects.some(u=>u.kind==="ramp");if((!d||a.lastRampAbilityId!==c.id)&&(a.lastRampAbilityId=d?c.id:null,a.rampStacks=0),r.push({type:"ABILITY_USED",side:e,unitId:a.unitId,unitName:a.name,abilityId:c.id,abilityName:c.name,family:c.family,style:c.style}),To(c)&&Ke(l)){if(tn(l,"deflecting")){r.push({type:"ATTACK_MISSED",attackerSide:e,attackerId:a.unitId,targetSide:o,targetId:l.unitId,abilityId:c.id,reason:"deflected"});return}const u=hs(i,a,c,n);if(!i.rng.chance(u)){r.push({type:"ATTACK_MISSED",attackerSide:e,attackerId:a.unitId,targetSide:o,targetId:l.unitId,abilityId:c.id,reason:"accuracy"});return}}for(const u of c.effects)if(u.kind==="damage"){if(!Ke(l))continue;hr(i,a,l,c,u.base,n,r)}else if(u.kind==="multiHit"){if(!Ke(l))continue;const g=i.rng.int(u.minHits,u.maxHits);for(let _=1;_<=g&&Ke(l);_++)hr(i,a,l,c,u.base,n,r,{hitIndex:_,totalHits:g})}else if(u.kind==="ramp"){if(!Ke(l))continue;const g=Math.min(u.maxStacks-1,a.rampStacks),_=u.base+g*u.stepBase;a.rampStacks=Math.min(u.maxStacks,a.rampStacks+1),hr(i,a,l,c,_,n,r)}else if(u.kind==="conditionalBonus"){if(!Ke(l))continue;const g=!u.requires.weather||((p=i.weather)==null?void 0:p.id)===u.requires.weather,_=!u.requires.targetStatus||ds(i,l,u.requires.targetStatus,n),m=g&&_?u.base+u.bonusBase:u.base;hr(i,a,l,c,m,n,r)}else if(u.kind==="heal"){const g=u.healPct!==void 0?Math.max(1,Math.round(a.maxHp*u.healPct)):u.base*(1+a.power/20);Hi(i,a,g,"ability",n,r,{abilityId:c.id})}else if(u.kind==="dot"){if(!Ke(l))continue;let g=u.duration;if(i.weather){const _=n.core.weathers[i.weather.id];_!=null&&_.shortenHostileDotsBy&&(g=Math.max(1,g-_.shortenHostileDotsBy))}yn(l,n,r,{id:u.statusId,duration:g,base:u.base,family:c.family,sourcePower:a.power,sourceUnitId:a.unitId})}else if(u.kind==="hot"){const g=on(i,e),_=c.targetAlly&&s!==void 0?g.units[s]:void 0,m=_&&Ke(_)?_:a;yn(m,n,r,{id:u.statusId,duration:u.duration,base:u.base,healPct:u.healPct,sourcePower:a.power,sourceUnitId:a.unitId})}else if(u.kind==="deflect")yn(a,n,r,{id:"deflecting",duration:1});else if(u.kind==="setWeather"){const g=n.getWeatherDisplayName(u.weatherId);i.weather={id:u.weatherId,name:g,roundsRemaining:u.duration},r.push({type:"WEATHER_CHANGED",weatherId:u.weatherId,weatherName:g,duration:u.duration,sourceSide:e})}else if(u.kind==="delayedHit")Lo+=1,i.delayedStrikes.push({id:`delayed:${i.round}:${Lo}`,abilityId:c.id,abilityName:c.name,family:c.family,base:u.base,sourcePower:a.power,sourceSide:e,sourceUnitId:a.unitId,targetSide:o,roundsRemaining:u.delayRounds}),r.push({type:"DELAYED_STRIKE_QUEUED",sourceSide:e,targetSide:o,abilityId:c.id,abilityName:c.name,roundsRemaining:u.delayRounds});else if(u.kind==="applyStatus"){const g=u.target==="self"?a:l;if(!Ke(g))continue;yd(i,g,u.statusId,u.duration,n,r)}}function hr(i,e,t,n,r,s,a,o){const l=os({state:i,attacker:e,defender:t,family:n.family,base:r,pack:s});l.beastEnrageTriggered&&a.push({type:"PASSIVE_TRIGGERED",side:e.side,unitId:e.unitId,unitName:e.name,passive:"beast_enrage",detail:"+25% damage below 50% HP"}),l.dragonkinExecTriggered&&a.push({type:"PASSIVE_TRIGGERED",side:e.side,unitId:e.unitId,unitName:e.name,passive:"dragonkin_execution",detail:"+50% execution damage"});const c=t.hp/t.maxHp;fr(i,{sourceSide:e.side,sourceId:e.unitId,target:t,rawAmount:l.rawAmount,effectiveness:l.effectiveness,sourceKind:"ability",abilityId:n.id,hitIndex:o==null?void 0:o.hitIndex,totalHits:o==null?void 0:o.totalHits,pack:s,events:a})>0&&(e.dealtDamageThisRound=!0,e.family==="dragonkin"&&c>=.5&&t.hp/t.maxHp<.5&&(e.dragonkinBuffPending=!0))}function fr(i,e){const{target:t,pack:n,events:r}=e,s=ls({state:i,defender:t,rawAmount:e.rawAmount,effectiveness:e.effectiveness,sourceKind:e.sourceKind});s.aquaticPurityTriggered&&r.push({type:"PASSIVE_TRIGGERED",side:t.side,unitId:t.unitId,unitName:t.name,passive:"aquatic_purity",detail:"-50% DoT damage"}),s.cappedByMagic&&r.push({type:"PASSIVE_TRIGGERED",side:t.side,unitId:t.unitId,unitName:t.name,passive:"magic_spellshield",detail:`Damage capped at ${s.magicCapAmount} (35% Max HP)`});const a=s.amount;return tn(t,"undead_immortal")?t.hp=Math.max(1,t.hp-a):t.hp=Math.max(0,t.hp-a),r.push({type:"DAMAGE",sourceSide:e.sourceSide,sourceId:e.sourceId,targetSide:t.side,targetId:t.unitId,targetName:t.name,amount:a,effectiveness:e.effectiveness,sourceKind:e.sourceKind,abilityId:e.abilityId,statusId:e.statusId,hitIndex:e.hitIndex,totalHits:e.totalHits,cappedByMagic:s.cappedByMagic||void 0,reducedByBoss:s.reducedByBoss||void 0,reducedBySandstorm:s.reducedBySandstorm||void 0,amplifiedByHowl:s.amplifiedByHowl||void 0,targetHpAfter:t.hp,targetMaxHp:t.maxHp}),t.hp<=0&&vd(i,t,n,r),a}function vd(i,e,t,n){if(e.family==="mechanical"&&!e.usedMechanicalRevive){e.usedMechanicalRevive=!0;const r=Math.max(1,Math.round(e.maxHp*.2));e.hp=r,n.push({type:"PASSIVE_TRIGGERED",side:e.side,unitId:e.unitId,unitName:e.name,passive:"mechanical_failsafe",detail:`Revived with ${r} HP (20% Max HP)`}),n.push({type:"HEAL",side:e.side,unitId:e.unitId,unitName:e.name,amount:r,sourceKind:"passive",hpAfter:e.hp,maxHp:e.maxHp});return}if(e.family==="undead"&&!e.usedUndeadPassive){e.usedUndeadPassive=!0,e.hp=1;const r=i.round+1;yn(e,t,n,{id:"undead_immortal",duration:2,expiresAfterRound:r}),n.push({type:"PASSIVE_TRIGGERED",side:e.side,unitId:e.unitId,unitName:e.name,passive:"undead_damned",detail:"Returns to unlife for 1 bonus round"});return}e.statuses=[],n.push({type:"UNIT_KO",side:e.side,unitId:e.unitId,unitName:e.name,reason:"damage"})}function Hi(i,e,t,n,r,s,a){if(!Ke(e))return;let o=t;if(i.weather&&e.family!=="elemental"){const d=r.core.weathers[i.weather.id];d!=null&&d.healingMod&&(o*=1+d.healingMod)}const l=Math.max(0,Math.round(o)),c=Math.min(e.maxHp-e.hp,l);e.hp=Math.min(e.maxHp,e.hp+l),s.push({type:"HEAL",side:e.side,unitId:e.unitId,unitName:e.name,amount:c,sourceKind:n,abilityId:a==null?void 0:a.abilityId,statusId:a==null?void 0:a.statusId,hpAfter:e.hp,maxHp:e.maxHp})}function yd(i,e,t,n,r,s){if(t==="stunned"){if(e.isBoss)return s.push({type:"STATUS_IMMUNE",side:e.side,unitId:e.unitId,unitName:e.name,statusId:t,reason:"boss"}),!1;if(e.family==="critter")return s.push({type:"PASSIVE_TRIGGERED",side:e.side,unitId:e.unitId,unitName:e.name,passive:"critter_elusive",detail:"Immune to Stun"}),s.push({type:"STATUS_IMMUNE",side:e.side,unitId:e.unitId,unitName:e.name,statusId:t,reason:"critter"}),!1;if(i.weather){const o=r.core.weathers[i.weather.id];if(o!=null&&o.preventStunAndRoot)return s.push({type:"STATUS_IMMUNE",side:e.side,unitId:e.unitId,unitName:e.name,statusId:t,reason:"weather"}),!1}if(tn(e,"stun_immune"))return s.push({type:"STATUS_IMMUNE",side:e.side,unitId:e.unitId,unitName:e.name,statusId:t,reason:"stun_immune"}),!1;const a=e.actedThisRound?n+1:n;return yn(e,r,s,{id:t,duration:a}),!0}return yn(e,r,s,{id:t,duration:n}),!0}function yn(i,e,t,n){const r=i.statuses.find(a=>a.id===n.id);r?(r.duration=n.duration,n.base!==void 0&&(r.base=n.base),n.healPct!==void 0&&(r.healPct=n.healPct),n.family!==void 0&&(r.family=n.family),n.sourcePower!==void 0&&(r.sourcePower=n.sourcePower),n.sourceUnitId!==void 0&&(r.sourceUnitId=n.sourceUnitId),n.expiresAfterRound!==void 0&&(r.expiresAfterRound=n.expiresAfterRound)):i.statuses.push({...n});const s=e.core.statuses[n.id];t.push({type:"STATUS_APPLIED",side:i.side,unitId:i.unitId,unitName:i.name,statusId:n.id,statusName:(s==null?void 0:s.name)??n.id,duration:n.duration})}function Sd(i,e,t){var r;const n=[];for(const s of i.delayedStrikes){if(s.roundsRemaining-=1,s.roundsRemaining>0){n.push(s);continue}const a=tt(i,s.targetSide);if(!Ke(a))continue;if(tn(a,"deflecting")){t.push({type:"ATTACK_MISSED",attackerSide:s.sourceSide,attackerId:s.sourceUnitId,targetSide:s.targetSide,targetId:a.unitId,abilityId:s.abilityId,reason:"deflected"});continue}const o=Nt(s.family,a.family),l=ki(s.family,a.family);let c=s.base*(1+s.sourcePower/20)*l;if(i.weather){const d=e.core.weathers[i.weather.id],h=(r=d==null?void 0:d.familyDamageBonus)==null?void 0:r[s.family];h&&(c*=1+h)}fr(i,{sourceSide:s.sourceSide,sourceId:s.sourceUnitId,target:a,rawAmount:c,effectiveness:o,sourceKind:"delayed",abilityId:s.abilityId,pack:e,events:t})}i.delayedStrikes=n}function Md(i,e,t,n,r){for(const s of[e,t]){const a=tt(i,s);if(!Ke(a))continue;const o=[...a.statuses];for(const c of o){if(!Ke(a))break;const d=n.core.statuses[c.id];if(d){if(d.kind==="dot"&&c.base!==void 0){const h=c.family??"elemental",p=Nt(h,a.family),u=ki(h,a.family),g=c.base*(1+(c.sourcePower??0)/20)*u;fr(i,{sourceSide:On(s),sourceId:c.sourceUnitId??"dot",target:a,rawAmount:g,effectiveness:p,sourceKind:"dot",statusId:c.id,pack:n,events:r})}else if(d.kind==="hot"&&(c.healPct!==void 0||c.base!==void 0)){const h=c.healPct!==void 0?Math.max(1,Math.round(a.maxHp*c.healPct)):(c.base??0)*(1+(c.sourcePower??0)/20);Hi(i,a,h,"hot",n,r,{statusId:c.id})}}}const l=on(i,s);for(let c=0;c<l.units.length;c++){if(c===l.activeIndex)continue;const d=l.units[c];if(Ke(d))for(const h of[...d.statuses]){const p=n.core.statuses[h.id];if(!p||p.kind!=="hot"||h.healPct===void 0&&h.base===void 0)continue;const u=h.healPct!==void 0?Math.max(1,Math.round(d.maxHp*h.healPct)):(h.base??0)*(1+(h.sourcePower??0)/20);Hi(i,d,u,"hot",n,r,{statusId:h.id})}}}}function bd(i,e,t,n,r){if(!i.weather)return;const s=n.core.weathers[i.weather.id];if(s!=null&&s.endOfRoundDamage)for(const a of[e,t]){const o=tt(i,a);if(!Ke(o))continue;if(o.family==="elemental"){r.push({type:"PASSIVE_TRIGGERED",side:o.side,unitId:o.unitId,unitName:o.name,passive:"elemental_weatherproof",detail:`Ignored ${i.weather.name} damage`});continue}const l=s.endOfRoundDamage.family,c=Nt(l,o.family),d=ki(l,o.family),h=s.endOfRoundDamage.base*(1+o.level*.25)*d;fr(i,{sourceSide:On(a),sourceId:`weather:${i.weather.id}`,target:o,rawAmount:h,effectiveness:c,sourceKind:"weather",pack:n,events:r})}i.weather.roundsRemaining-=1,i.weather.roundsRemaining<=0&&(r.push({type:"WEATHER_EXPIRED",weatherId:i.weather.id,weatherName:i.weather.name}),i.weather=null)}function Ed(i,e,t,n,r){for(const s of[e,t]){const a=tt(i,s);if(Ke(a)&&a.family==="humanoid"&&a.dealtDamageThisRound){const o=Math.max(1,Math.round(a.maxHp*.04));r.push({type:"PASSIVE_TRIGGERED",side:a.side,unitId:a.unitId,unitName:a.name,passive:"humanoid_recovery",detail:"Recovered 4% Max HP after attacking"}),Hi(i,a,o,"passive",n,r)}}}function Td(i,e,t){const n=[...i.player.units,...i.enemy.units];for(const r of n){for(let l=0;l<3;l++)r.cooldowns[l]>0&&(r.cooldowns[l]=Math.max(0,r.cooldowns[l]-1));if(r.healCooldown>0&&(r.healCooldown=Math.max(0,r.healCooldown-1)),r.dragonkinBuffActive=r.dragonkinBuffPending,r.dragonkinBuffPending=!1,!Ke(r))continue;let s=!1,a=!1;const o=[];for(const l of r.statuses){if(l.id==="undead_immortal"){if(l.expiresAfterRound!==void 0&&i.round>=l.expiresAfterRound){a=!0;const c=e.core.statuses[l.id];t.push({type:"STATUS_EXPIRED",side:r.side,unitId:r.unitId,unitName:r.name,statusId:l.id,statusName:(c==null?void 0:c.name)??l.id});continue}o.push(l);continue}if(l.duration-=1,l.duration<=0){const c=e.core.statuses[l.id];t.push({type:"STATUS_EXPIRED",side:r.side,unitId:r.unitId,unitName:r.name,statusId:l.id,statusName:(c==null?void 0:c.name)??l.id}),l.id==="stunned"&&(s=!0)}else o.push(l)}r.statuses=o,s&&!a&&yn(r,e,t,{id:"stun_immune",duration:2}),a&&(r.hp=0,r.statuses=[],t.push({type:"UNIT_KO",side:r.side,unitId:r.unitId,unitName:r.name,reason:"undead_expired"}))}}function Gi(i,e){const t=i.player.units.some(Ke),n=i.enemy.units.some(Ke);if(t&&n)return!1;const r=n?"enemy":"player";i.phase="FINISHED",i.winner=r;const s=r==="player"?io(i.player.units.map(a=>({unitId:a.unitId,baseStats:a.baseStats,level:a.level,xp:a.xp,rank:a.rank,hpMultiplier:a.hpMultiplier})),i.xpReward):[];return e.push({type:"BATTLE_END",winner:r,round:i.round,xpResults:s}),!0}const ms="ab-hud-styles",Bo=`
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
`;function ko(){if(typeof document>"u"||document.getElementById(ms))return;const i=document.createElement("style");i.id=ms,i.textContent=Bo,document.head.appendChild(i)}const Bn={humanoid:"#d4a65a",mechanical:"#c7853a",undead:"#7eb89a",magic:"#a478e8",aquatic:"#4ca8c9",elemental:"#e86a3a",beast:"#c45a4a",critter:"#96a868",flying:"#88c2d8",dragonkin:"#d95b7a"};function zo(i,e,t=!1){const n=tt(i,"player"),r=tt(i,"enemy"),s=Ft(i,"player",e);return[0,1,2].map(o=>{const l=n.abilities[o],c=e.getAbility(l),d=fs(i,n,r,c,e),h=n.cooldowns[o]??0,u=wo(c)?d.effectiveness:"neutral",g=t||i.phase!=="AWAITING_ACTION"||!s.canUseAbility[o];return{slot:o,hotkey:String(o+1),ability:c,familyName:e.getFamilyDisplayName(c.family),effectiveness:u,accuracy:d.accuracy,cooldown:h,estimatedDamage:d.estimatedDamage,conditionMet:d.conditionMet,disabled:g,stunned:s.isStunned}})}function Ho(i,e,t=!1){const n=tt(i,"player"),r=Ft(i,"player",e),s=e.core.abilities.field_draught,a=s==null?void 0:s.effects.find(l=>l.kind==="heal"),o=Math.round(((a==null?void 0:a.healPct)??.35)*100);return{healAmount:as(n,e),healPctLabel:o,cooldown:n.healCooldown,stunned:r.isStunned,disabled:t||i.phase!=="AWAITING_ACTION"||!r.canHeal}}function Go(i,e){return e.targetAlly?i.player.units.filter(Ke).length>1:!1}function Vo(i,e,t,n=3){const r=Math.max(1,Math.min(n,i.length)),s=c=>!t||c.hp>0,a=new Map;for(const c of i)a.set(c.unitId,c);const o=[],l=new Set;for(const c of e){if(o.length>=r)break;if(l.has(c))continue;const d=a.get(c);d&&s(d)&&(o.push(c),l.add(c))}if(o.length===0)for(const c of i){if(o.length>=r)break;!l.has(c.unitId)&&s(c)&&(o.push(c.unitId),l.add(c.unitId))}return o}function Wo(i,e,t){const n=`Rd ${e} · `;switch(i.type){case"ROUND_START":return{round:i.round,text:`— Round ${i.round} (${i.firstSide==="player"?"Your":"Enemy"} initiative${i.speedTie?", tie-break":""}) —`,tone:"system"};case"ABILITY_USED":return{round:e,text:`${n}${i.unitName} uses ${i.abilityName}`,tone:"neutral"};case"DAMAGE":{const r=i.effectiveness==="strong"?" (Strong ▲)":i.effectiveness==="weak"?" (Weak ▼)":"",s=i.totalHits&&i.totalHits>1?` [${i.hitIndex??1}/${i.totalHits}]`:"",a=[];i.amplifiedByHowl&&a.push("2× Amp"),i.cappedByMagic&&a.push("Magic Cap"),i.reducedByBoss&&a.push("Boss DR"),i.reducedBySandstorm&&a.push("Squall DR");const o=a.length>0?` · ${a.join(", ")}`:"",l=i.sourceKind==="dot"?"DoT":i.sourceKind==="weather"?"Weather":i.sourceKind==="delayed"?"Delayed strike":"",c=l?`${l} → `:"→ ";return{round:e,text:`${n}${c}${i.targetName} takes ${i.amount} dmg${s}${r}${o}`,tone:i.effectiveness==="strong"?"strong":i.effectiveness==="weak"?"weak":"damage"}}case"HEAL":return{round:e,text:`${n}${i.unitName} restores +${i.amount} HP`,tone:"heal"};case"ATTACK_MISSED":return{round:e,text:i.reason==="deflected"?`${n}Attack deflected!`:`${n}Attack missed!`,tone:"neutral"};case"STATUS_APPLIED":return{round:e,text:`${n}${i.unitName} afflicted with ${i.statusName} (${i.duration} rd${i.duration===1?"":"s"})`,tone:"status"};case"STATUS_EXPIRED":return{round:e,text:`${n}${i.statusName} fades from ${i.unitName}`,tone:"neutral"};case"STATUS_IMMUNE":return{round:e,text:`${n}${i.unitName} resists ${i.statusId} (${i.reason})`,tone:"status"};case"WEATHER_CHANGED":{const r=t.getWeatherDisplayName(i.weatherId)||i.weatherName;return{round:e,text:`${n}Weather shifts to ${r} (${i.duration} rds)`,tone:"weather"}}case"WEATHER_EXPIRED":{const r=t.getWeatherDisplayName(i.weatherId)||i.weatherName;return{round:e,text:`${n}${r} clears`,tone:"weather"}}case"DELAYED_STRIKE_QUEUED":return{round:e,text:`${n}${i.abilityName} looms (${i.roundsRemaining} rd${i.roundsRemaining===1?"":"s"})`,tone:"status"};case"PASSIVE_TRIGGERED":return{round:e,text:`${n}${i.unitName} triggers ${wd(i.passive)}${i.detail?` (${i.detail})`:""}`,tone:"status"};case"UNIT_SWAPPED":return{round:e,text:`${n}${i.side==="player"?"You send":"Foe sends"} in ${i.unitName}${i.forced?" (forced)":""}`,tone:"neutral"};case"TURN_PASSED":return{round:e,text:`${n}${i.unitName} passes the turn`,tone:"neutral"};case"TURN_SKIPPED":return{round:e,text:`${n}${i.unitName} is stunned and skips turn`,tone:"status"};case"UNIT_KO":return{round:e,text:`${n}${i.unitName} falls!`,tone:"ko"};case"BATTLE_END":return{round:i.round,text:i.winner==="player"?"— Victory! —":"— Defeat —",tone:"system"};case"FORCED_SWAP_REQUIRED":return null}}function Xo(i,e,t){const n=[];let r=e;for(let s=0;s<i.length;s++){const a=i[s];a.type==="ROUND_START"&&(r=a.round);const o=i[s+1];if(a.type==="ABILITY_USED"&&o&&o.type==="DAMAGE"&&o.sourceKind==="ability"&&(!o.totalHits||o.totalHits<=1)){const c=o.effectiveness==="strong"?" (Strong ▲)":o.effectiveness==="weak"?" (Weak ▼)":"";n.push({round:r,text:`Rd ${r} · ${a.unitName} uses ${a.abilityName} → ${o.amount} dmg${c}`,tone:o.effectiveness==="strong"?"strong":o.effectiveness==="weak"?"weak":"damage"}),s+=1;continue}const l=Wo(a,r,t);l&&n.push(l)}return n}function wd(i){return i.split("_").map(e=>e?e[0].toUpperCase()+e.slice(1):"").join(" ")}const Ad=350,Rd=980,$o=120;class qo{constructor(e){z(this,"container");z(this,"pack");z(this,"callbacks");z(this,"root");z(this,"roundBadge");z(this,"weatherPill");z(this,"logToggleBtn");z(this,"inspectToggleBtn");z(this,"settingsToggleBtn");z(this,"playerFrame");z(this,"enemyFrame");z(this,"stageSlot");z(this,"calloutsLayer");z(this,"logPopover");z(this,"logBody");z(this,"settingsPopover");z(this,"camGentleBtn");z(this,"camStaticBtn");z(this,"tooltipEl");z(this,"dockBanner");z(this,"dockBannerText");z(this,"passBtn");z(this,"abilityBtns");z(this,"swapBtn");z(this,"healBtn");z(this,"swapBackdrop");z(this,"swapTitle");z(this,"swapCloseBtn");z(this,"swapList");z(this,"teamOverlay");z(this,"resultOverlay");z(this,"cameraMode");z(this,"inspectMode",!1);z(this,"logOpen",!1);z(this,"settingsOpen",!1);z(this,"swapOpen",!1);z(this,"swapForced",!1);z(this,"allyTargetSlot",null);z(this,"inputLocked",!1);z(this,"disposed",!1);z(this,"currentState",null);z(this,"currentViewModels",[]);z(this,"logEntries",[]);z(this,"holdTimer",null);z(this,"suppressClickSlot",null);z(this,"calloutTimers",new Set);z(this,"onKeyDownBound");this.container=e.container,this.pack=e.pack,this.callbacks=e.callbacks??{},this.cameraMode=e.cameraMode??"gentle_pan",ko(),this.root=B("div","ab-root");const t=B("header","ab-top-bar"),n=B("div","ab-top-meta");this.roundBadge=B("span","ab-round-badge","Rd 1"),this.weatherPill=B("div","ab-weather-pill ab-hidden");const r=B("div","ab-top-tools");this.logToggleBtn=ht("ab-icon-btn","Log","Toggle combat log"),this.inspectToggleBtn=ht("ab-icon-btn","?","Toggle ability tooltip inspect mode"),this.settingsToggleBtn=ht("ab-icon-btn","⚙","Battle settings"),this.logToggleBtn.addEventListener("click",()=>this.toggleLog()),this.inspectToggleBtn.addEventListener("click",()=>this.toggleInspectMode()),this.settingsToggleBtn.addEventListener("click",()=>this.toggleSettings()),r.append(this.logToggleBtn,this.inspectToggleBtn,this.settingsToggleBtn),n.append(this.roundBadge,this.weatherPill,r);const s=B("div","ab-frames-row");this.playerFrame=B("div","ab-unit-frame ab-player"),this.enemyFrame=B("div","ab-unit-frame ab-enemy"),s.append(this.playerFrame,this.enemyFrame),t.append(n,s);const a=B("div","ab-stage-wrap");this.stageSlot=B("div","ab-stage-slot"),this.calloutsLayer=B("div","ab-callouts-layer"),this.logPopover=B("aside","ab-popover ab-hidden");const o=B("div","ab-popover-header");o.append(B("span","","Tactical Log"));const l=ht("ab-icon-btn","✕","Close log");l.addEventListener("click",()=>this.setLogOpen(!1)),o.append(l),this.logBody=B("div","ab-log-body"),this.logPopover.append(o,this.logBody),this.settingsPopover=B("aside","ab-popover ab-hidden");const c=B("div","ab-popover-header");c.append(B("span","","Settings"));const d=ht("ab-icon-btn","✕","Close settings");d.addEventListener("click",()=>this.setSettingsOpen(!1)),c.append(d);const h=B("div","ab-settings-body"),p=B("div","ab-setting-row");p.append(B("span","","Camera"));const u=B("div","ab-segmented");this.camGentleBtn=ht("","Gentle Pan"),this.camStaticBtn=ht("","Locked Static"),this.camGentleBtn.addEventListener("click",()=>this.handleCameraSelect("gentle_pan")),this.camStaticBtn.addEventListener("click",()=>this.handleCameraSelect("static")),u.append(this.camGentleBtn,this.camStaticBtn),p.append(u),h.append(p),this.settingsPopover.append(c,h),this.syncCameraButtons(),this.tooltipEl=B("div","ab-tooltip ab-hidden"),this.tooltipEl.setAttribute("role","tooltip"),this.swapBackdrop=B("div","ab-drawer-backdrop ab-hidden"),this.swapBackdrop.addEventListener("click",A=>{A.target===this.swapBackdrop&&!this.swapForced&&this.closeSwapDrawer()});const g=B("div","ab-drawer"),_=B("div","ab-drawer-header");this.swapTitle=B("div","ab-drawer-title","Swap Companion"),this.swapCloseBtn=ht("ab-icon-btn","✕","Close swap drawer"),this.swapCloseBtn.addEventListener("click",()=>this.closeSwapDrawer()),_.append(this.swapTitle,this.swapCloseBtn),this.swapList=B("div","ab-swap-list"),g.append(_,this.swapList),this.swapBackdrop.append(g),a.append(this.stageSlot,this.calloutsLayer,this.logPopover,this.settingsPopover,this.tooltipEl,this.swapBackdrop);const m=B("footer","ab-dock");this.dockBanner=B("div","ab-dock-banner ab-hidden"),this.dockBannerText=B("span","","Active companion is stunned."),this.passBtn=ht("ab-pass-btn","Pass Turn [P]"),this.passBtn.addEventListener("click",()=>{var A,w;this.inputLocked||(this.hideTooltip(),(w=(A=this.callbacks).onAction)==null||w.call(A,{type:"PASS"}))}),this.dockBanner.append(this.dockBannerText,this.passBtn);const f=B("div","ab-dock-grid"),E=this.createAbilityButton(0),M=this.createAbilityButton(1),S=this.createAbilityButton(2);this.abilityBtns=[E,M,S],this.swapBtn=ht("ab-action-btn ab-swap-btn",""),this.swapBtn.addEventListener("click",()=>{!this.currentState||this.inputLocked||(this.hideTooltip(),this.openSwapDrawer(this.currentState,!1))}),this.healBtn=ht("ab-action-btn ab-heal-btn",""),this.healBtn.addEventListener("click",()=>{var A,w;!this.currentState||this.inputLocked||this.healBtn.disabled||(this.hideTooltip(),(w=(A=this.callbacks).onAction)==null||w.call(A,{type:"HEAL"}))}),f.append(E,M,S,this.swapBtn,this.healBtn),m.append(this.dockBanner,f),this.teamOverlay=B("div","ab-overlay ab-hidden"),this.resultOverlay=B("div","ab-overlay ab-hidden"),this.root.append(t,a,m,this.teamOverlay,this.resultOverlay),this.container.appendChild(this.root),this.onKeyDownBound=A=>this.handleKeyDown(A),typeof window<"u"&&window.addEventListener("keydown",this.onKeyDownBound)}getStageContainer(){return this.stageSlot}renderBattle(e,t=!1){this.disposed||(this.currentState=e,this.inputLocked=t,this.roundBadge.textContent=`Rd ${e.round}`,this.renderWeatherPill(e),this.renderUnitFrame(this.playerFrame,e.player,!1),this.renderUnitFrame(this.enemyFrame,e.enemy,!0),this.renderDock(e,t),e.phase==="AWAITING_FORCED_SWAP"&&!t?this.openSwapDrawer(e,!0):this.swapOpen&&!this.swapForced&&(this.allyTargetSlot!==null?this.populateAllyTargetDrawer(e,this.allyTargetSlot):this.populateSwapDrawer(e)))}appendLogEvents(e,t){if(this.disposed)return;const n=Xo(e,t,this.pack);if(n.length!==0){for(const r of n)this.logEntries.push(r);this.logEntries.length>$o&&(this.logEntries=this.logEntries.slice(-$o)),this.renderLogBody()}}clearLog(){this.logEntries=[],this.logBody.textContent=""}showCallout(e){if(this.disposed)return;const t=B("div",`ab-callout ab-side-${e.side} ab-callout-${e.kind}`,e.text);this.calloutsLayer.appendChild(t);const n=setTimeout(()=>{this.calloutTimers.delete(n),t.remove()},Rd);this.calloutTimers.add(n)}showTeamSelect(e){if(this.disposed)return;const t=e.maxSquadSize??3;let n=Vo(e.roster,e.lastSquadIds,e.hardMode,t);const r=()=>{this.teamOverlay.textContent="";const s=B("div","ab-modal"),a=B("div","ab-modal-header");a.append(B("div","ab-modal-kicker",e.hardMode?"Team Select · Hard Mode":"Team Select"),B("div","ab-modal-title",e.encounter.title));const o=B("div","ab-modal-body"),l=B("div","ab-enemy-preview");for(const u of e.encounter.enemies){const g=e.pack.getUnit(u.unitId),_=B("span","ab-enemy-chip"),m=B("span","ab-family-dot");m.style.backgroundColor=Bn[g.family]??"#d8a24c",_.append(m,document.createTextNode(`${g.name} · Lv ${u.level} ${e.pack.getFamilyDisplayName(g.family)}`)),e.encounter.isBoss&&_.append(B("span","ab-boss-tag","Boss")),l.append(_)}o.append(l),e.autoRallied&&o.append(B("div","ab-notice-banner","All companions were Downed — rallied your squad at 1 HP to prevent soft-lock."));const c=B("div","ab-roster-grid");for(const u of e.roster){const g=e.hardMode&&u.hp<=0,_=n.indexOf(u.unitId),m=_>=0,f=ht(`ab-roster-card${m?" ab-selected":""}`,"");f.disabled=g;const E=B("div","");E.style.display="flex",E.style.alignItems="center",E.style.gap="9px";const M=B("span","ab-roster-slot-num",m?String(_+1):""),S=B("div",""),A=B("div","ab-unit-name",u.name),w=B("div","ab-unit-subrow"),C=B("span","ab-family-tag"),D=B("span","ab-family-dot");D.style.backgroundColor=Bn[u.family]??"#d8a24c",C.append(D,document.createTextNode(`${e.pack.getFamilyDisplayName(u.family)} · Lv ${u.level}`)),w.append(C),S.append(A,w),E.append(M,S);const b=B("div","");if(b.style.textAlign="right",g)b.append(B("span","ab-badge ab-badge-stunned","Downed · 0 HP"));else{const y=e.hardMode?u.hp:u.maxHp;b.append(B("div","ab-unit-level",`${y} / ${u.maxHp} HP`))}f.append(E,b),f.addEventListener("click",()=>{g||(m?n=n.filter(y=>y!==u.unitId):n.length<t&&(n=[...n,u.unitId]),r())}),c.append(f)}o.append(c);const d=B("div","ab-modal-footer"),h=B("span","ab-round-badge",`${n.length} / ${t} Selected`),p=ht("ab-btn-primary","Start Battle");p.disabled=n.length===0,p.addEventListener("click",()=>{var u,g;n.length!==0&&(this.hideTeamSelect(),(g=(u=this.callbacks).onTeamConfirm)==null||g.call(u,[...n]))}),d.append(h,p),s.append(a,o,d),this.teamOverlay.append(s)};r(),this.teamOverlay.classList.remove("ab-hidden")}hideTeamSelect(){this.teamOverlay.classList.add("ab-hidden"),this.teamOverlay.textContent=""}openSwapDrawer(e,t=!1){this.disposed||(this.currentState=e,this.allyTargetSlot=null,this.swapOpen=!0,this.swapForced=t,this.swapTitle.textContent=t?"Choose Next Companion":"Swap Companion (Braced 50% DR)",this.swapCloseBtn.style.display=t?"none":"",this.populateSwapDrawer(e),this.swapBackdrop.classList.remove("ab-hidden"))}openAllyTargetDrawer(e,t,n){this.disposed||(this.currentState=e,this.allyTargetSlot=t,this.swapOpen=!0,this.swapForced=!1,this.swapTitle.textContent=`${n} — Choose Ally`,this.swapCloseBtn.style.display="",this.populateAllyTargetDrawer(e,t),this.swapBackdrop.classList.remove("ab-hidden"))}closeSwapDrawer(){this.swapForced||(this.swapOpen=!1,this.allyTargetSlot=null,this.swapBackdrop.classList.add("ab-hidden"))}showVictory(e,t){if(this.disposed)return;this.swapForced=!1,this.closeSwapDrawer(),this.hideTooltip(),this.resultOverlay.textContent="";const n=B("div","ab-modal"),r=B("div","ab-modal-header");r.append(B("div","ab-modal-kicker","Victory"),B("div","ab-modal-title",e.encounterTitle));const s=B("div","ab-modal-body"),a=B("div","ab-xp-list");for(const c of t){const d=e.player.units.find(M=>M.unitId===c.unitId),h=(d==null?void 0:d.name)??this.pack.getUnit(c.unitId).name,p=B("div","ab-xp-row"),u=B("div","ab-xp-top");u.append(B("span","ab-unit-name",h));const g=B("div","");g.style.display="flex",g.style.alignItems="center",g.style.gap="6px",g.append(B("span","ab-unit-level",`+${c.xpGained} XP`)),c.leveledUp?g.append(B("span","ab-levelup-chip",`Lv ${c.oldLevel} → Lv ${c.newLevel}`)):g.append(B("span","ab-round-badge",`Lv ${c.newLevel}`)),u.append(g),p.append(u);const _=Fi(c.newLevel),m=_>0?Math.min(100,Math.round(c.newXp/_*100)):100,f=B("div","ab-xp-bar"),E=B("div","ab-xp-bar-fill");if(E.style.width=`${m}%`,f.append(E),p.append(f),c.leveledUp){const M=c.newStats.maxHp-c.oldStats.maxHp,S=c.newStats.power-c.oldStats.power,A=c.newStats.speed-c.oldStats.speed;p.append(B("div","ab-stat-deltas",`Level Up! +${M} HP · +${S} Power · +${A} Speed`))}a.append(p)}s.append(a);const o=B("div","ab-modal-footer"),l=ht("ab-btn-primary","Continue");l.addEventListener("click",()=>{var c,d;this.hideResultOverlay(),(d=(c=this.callbacks).onVictoryContinue)==null||d.call(c)}),o.append(l),n.append(r,s,o),this.resultOverlay.append(n),this.resultOverlay.classList.remove("ab-hidden")}showDefeat(e){if(this.disposed)return;this.swapForced=!1,this.closeSwapDrawer(),this.hideTooltip(),this.resultOverlay.textContent="";const t=B("div","ab-modal"),n=B("div","ab-modal-header");n.append(B("div","ab-modal-kicker","Defeat"),B("div","ab-modal-title",e.encounterTitle));const r=B("div","ab-modal-body");r.append(B("div","","Your squad has fallen. Retry this encounter from Turn 1 or continue on."));const s=B("div","ab-modal-footer"),a=ht("ab-btn-secondary","Retry Battle");a.addEventListener("click",()=>{var l,c;this.hideResultOverlay(),(c=(l=this.callbacks).onDefeatRetry)==null||c.call(l)});const o=ht("ab-btn-primary","Continue");o.addEventListener("click",()=>{var l,c;this.hideResultOverlay(),(c=(l=this.callbacks).onDefeatContinue)==null||c.call(l)}),s.append(a,o),t.append(n,r,s),this.resultOverlay.append(t),this.resultOverlay.classList.remove("ab-hidden")}hideResultOverlay(){this.resultOverlay.classList.add("ab-hidden"),this.resultOverlay.textContent=""}setCameraMode(e){this.cameraMode=e,this.syncCameraButtons()}dispose(){if(!this.disposed){this.disposed=!0,this.holdTimer&&(clearTimeout(this.holdTimer),this.holdTimer=null);for(const e of this.calloutTimers)clearTimeout(e);this.calloutTimers.clear(),typeof window<"u"&&window.removeEventListener("keydown",this.onKeyDownBound),this.root.remove()}}renderWeatherPill(e){if(!e.weather){this.weatherPill.classList.add("ab-hidden"),this.weatherPill.textContent="";return}const t=this.pack.core.weathers[e.weather.id],n=this.pack.getWeatherDisplayName(e.weather.id)||e.weather.name;this.weatherPill.textContent="",this.weatherPill.append(B("span","",n),B("span","ab-weather-turns",`${e.weather.roundsRemaining}r`)),this.weatherPill.title=(t==null?void 0:t.description)??n,this.weatherPill.classList.remove("ab-hidden")}renderUnitFrame(e,t,n){const r=t.units[t.activeIndex];if(e.textContent="",!r)return;const s=B("div","ab-unit-header"),a=B("div","");a.style.display="flex",a.style.alignItems="center",a.style.gap="5px",a.style.minWidth="0",n&&(a.style.flexDirection="row-reverse"),a.append(B("span","ab-unit-name",r.name)),r.isBoss&&a.append(B("span","ab-boss-tag","Boss")),s.append(a,B("span","ab-unit-level",`Lv ${r.level}`));const o=B("div","ab-unit-subrow"),l=B("span","ab-family-tag"),c=B("span","ab-family-dot");c.style.backgroundColor=Bn[r.family]??"#d8a24c",l.append(c,document.createTextNode(this.pack.getFamilyDisplayName(r.family)));const d=B("span","ab-reserve-pips");t.units.forEach((m,f)=>{const E=B("span",`ab-pip${f===t.activeIndex?" ab-pip-active":m.hp<=0?" ab-pip-ko":""}`);E.title=`${m.name} (${m.hp}/${m.maxHp} HP)`,d.append(E)}),o.append(l,d);const h=r.maxHp>0?Math.max(0,Math.min(100,r.hp/r.maxHp*100)):0,p=B("div","ab-hp-track"),u=B("div",`ab-hp-fill${h<=25?" ab-hp-low":h<=55?" ab-hp-mid":""}`);u.style.width=`${h}%`;const g=B("div","ab-hp-text",`${r.hp} / ${r.maxHp}`);p.append(u,g);const _=B("div","ab-status-row");for(const m of r.statuses){const f=this.pack.core.statuses[m.id],E=B("span",`ab-status-pill ab-status-${(f==null?void 0:f.kind)??"buff"}`,`${(f==null?void 0:f.name)??m.id} ${m.duration}r`);E.title=(f==null?void 0:f.description)??m.id,_.append(E)}e.append(s,o,p,_)}renderDock(e,t){const n=Ft(e,"player",this.pack),r=zo(e,this.pack,t);this.currentViewModels=r;for(let p=0;p<3;p++){const u=r[p],g=this.abilityBtns[p];g.disabled=u.disabled&&!this.inspectMode,g.style.borderLeftColor=Bn[u.ability.family]??"#d8a24c",g.textContent="";const _=B("div","ab-action-top");_.append(B("span","ab-action-name",u.ability.name),B("span","ab-hotkey",`[${u.hotkey}]`));const m=B("div","ab-action-badges");u.stunned?m.append(B("span","ab-badge ab-badge-stunned","Stunned")):(u.effectiveness==="strong"?m.append(B("span","ab-badge ab-badge-strong","Strong ▲")):u.effectiveness==="weak"&&m.append(B("span","ab-badge ab-badge-weak","Weak ▼")),u.cooldown>0&&m.append(B("span","ab-badge ab-badge-cd",`CD ${u.cooldown}`)),u.accuracy<100&&m.append(B("span","ab-badge ab-badge-acc",`${u.accuracy}%`)),u.conditionMet&&m.append(B("span","ab-badge ab-badge-bonus","★ Bonus")),m.childNodes.length===0&&m.append(B("span","",u.familyName))),g.append(_,m)}const s=!t&&(e.phase==="AWAITING_ACTION"||e.phase==="AWAITING_FORCED_SWAP")&&n.legalSwapIndices.length>0;this.swapBtn.disabled=!s,this.swapBtn.textContent="";const a=B("div","ab-action-top");a.append(B("span","ab-action-name","Swap"),B("span","ab-hotkey","[4]"));const o=B("div","ab-action-badges");o.append(B("span","",n.legalSwapIndices.length>0?`${n.legalSwapIndices.length} reserve${n.legalSwapIndices.length===1?"":"s"} · 50% Guard`:"No reserves")),this.swapBtn.append(a,o);const l=Ho(e,this.pack,t);this.healBtn.disabled=l.disabled,this.healBtn.textContent="";const c=B("div","ab-action-top");c.append(B("span","ab-action-name","Field Draught"),B("span","ab-hotkey","[H]"));const d=B("div","ab-action-badges");if(l.stunned?d.append(B("span","ab-badge ab-badge-stunned","Stunned")):l.cooldown>0?d.append(B("span","ab-badge ab-badge-cd",`CD ${l.cooldown}`)):d.append(B("span","ab-badge ab-badge-strong",`+${l.healAmount} HP (${l.healPctLabel}%)`)),this.healBtn.append(c,d),!t&&e.phase==="AWAITING_ACTION"&&n.canPass){const p=tt(e,"player");this.dockBannerText.textContent=n.isStunned?`${p.name} is stunned — Swap or Pass Turn`:"No abilities ready — Pass Turn",this.passBtn.disabled=!1,this.dockBanner.classList.remove("ab-hidden")}else this.dockBanner.classList.add("ab-hidden")}createAbilityButton(e){const t=ht("ab-action-btn","");t.addEventListener("pointerenter",r=>{if(r.pointerType==="mouse"){const s=this.currentViewModels[e];s&&this.showTooltip(s)}}),t.addEventListener("pointerleave",r=>{r.pointerType==="mouse"&&this.hideTooltip()}),t.addEventListener("pointerdown",r=>{r.pointerType!=="mouse"&&(this.clearHoldTimer(),this.suppressClickSlot=null,this.holdTimer=setTimeout(()=>{this.holdTimer=null,this.suppressClickSlot=e;const s=this.currentViewModels[e];s&&this.showTooltip(s)},Ad))});const n=()=>{this.clearHoldTimer()};return t.addEventListener("pointerup",n),t.addEventListener("pointercancel",n),t.addEventListener("click",()=>{if(this.suppressClickSlot===e){this.suppressClickSlot=null;return}const r=this.currentViewModels[e];if(r){if(this.inspectMode){this.showTooltip(r);return}r.disabled||this.inputLocked||(this.hideTooltip(),this.triggerAbilitySlot(e))}}),t}triggerAbilitySlot(e){var n,r,s,a;const t=this.currentViewModels[e];if(!(!t||t.disabled||this.inputLocked||!this.currentState)){if(t.ability.targetAlly){if(Go(this.currentState,t.ability)){this.openAllyTargetDrawer(this.currentState,e,t.ability.name);return}(r=(n=this.callbacks).onAction)==null||r.call(n,{type:"ABILITY",abilityIndex:e,allyTargetIndex:this.currentState.player.activeIndex});return}(a=(s=this.callbacks).onAction)==null||a.call(s,{type:"ABILITY",abilityIndex:e})}}populateAllyTargetDrawer(e,t){this.swapList.textContent="",e.player.units.forEach((n,r)=>{const s=r===e.player.activeIndex,a=n.hp<=0,o=ht("ab-swap-card","");o.disabled=a||this.inputLocked;const l=B("div","");l.append(B("div","ab-unit-name",n.name));const c=B("div","ab-unit-subrow"),d=B("span","ab-family-tag"),h=B("span","ab-family-dot");h.style.backgroundColor=Bn[n.family]??"#d8a24c",d.append(h,document.createTextNode(`${this.pack.getFamilyDisplayName(n.family)} · ${s?"Active":"Backline"}`)),c.append(d),l.append(c);const p=B("div","");p.style.textAlign="right",a?p.append(B("span","ab-badge ab-badge-stunned","KO")):p.append(B("div","ab-unit-level",`${n.hp} / ${n.maxHp} HP`)),o.append(l,p),o.addEventListener("click",()=>{var u,g;o.disabled||(this.closeSwapDrawer(),(g=(u=this.callbacks).onAction)==null||g.call(u,{type:"ABILITY",abilityIndex:t,allyTargetIndex:r}))}),this.swapList.append(o)})}populateSwapDrawer(e){this.swapList.textContent="",e.player.units.forEach((t,n)=>{const r=n===e.player.activeIndex,s=t.hp<=0,a=ht("ab-swap-card","");a.disabled=r||s||this.inputLocked;const o=B("div","");o.append(B("div","ab-unit-name",t.name));const l=B("div","ab-unit-subrow"),c=B("span","ab-family-tag"),d=B("span","ab-family-dot");d.style.backgroundColor=Bn[t.family]??"#d8a24c",c.append(d,document.createTextNode(`${this.pack.getFamilyDisplayName(t.family)} · Lv ${t.level}`)),l.append(c),o.append(l);const h=B("div","");h.style.textAlign="right",r?h.append(B("span","ab-badge ab-badge-bonus","Active")):s?h.append(B("span","ab-badge ab-badge-stunned","KO")):h.append(B("div","ab-unit-level",`${t.hp} / ${t.maxHp} HP`)),a.append(o,h),a.addEventListener("click",()=>{var p,u;a.disabled||(this.swapForced=!1,this.closeSwapDrawer(),(u=(p=this.callbacks).onAction)==null||u.call(p,{type:"SWAP",targetIndex:n}))}),this.swapList.append(a)})}showTooltip(e){this.tooltipEl.textContent="";const t=B("div","ab-tooltip-title");t.append(B("span","",e.ability.name),B("span","ab-unit-level",e.familyName));const n=B("div","ab-tooltip-meta"),r=[`Hit ${e.accuracy}%`,e.ability.cooldown>0?`CD ${e.ability.cooldown}r`:"No CD"];e.ability.priority>0&&r.push("Priority +1"),e.estimatedDamage>0&&r.push(`Est. ~${e.estimatedDamage} dmg`),e.effectiveness==="strong"&&r.push("Strong ▲ (+50%)"),e.effectiveness==="weak"&&r.push("Weak ▼ (-33%)"),e.conditionMet&&r.push("★ Bonus Active");for(const a of r)n.append(B("span","",a));const s=B("div","ab-tooltip-desc",e.ability.description);this.tooltipEl.append(t,n,s),this.tooltipEl.classList.remove("ab-hidden")}hideTooltip(){this.tooltipEl.classList.add("ab-hidden")}renderLogBody(){this.logBody.textContent="";for(const e of this.logEntries)this.logBody.append(B("div",`ab-log-row ab-tone-${e.tone}`,e.text));this.logBody.scrollTop=this.logBody.scrollHeight}toggleLog(){this.setLogOpen(!this.logOpen)}setLogOpen(e){this.logOpen=e,e&&this.setSettingsOpen(!1),this.logPopover.classList.toggle("ab-hidden",!e),this.logToggleBtn.classList.toggle("ab-active",e),e&&(this.logBody.scrollTop=this.logBody.scrollHeight)}toggleSettings(){this.setSettingsOpen(!this.settingsOpen)}setSettingsOpen(e){this.settingsOpen=e,e&&this.setLogOpen(!1),this.settingsPopover.classList.toggle("ab-hidden",!e),this.settingsToggleBtn.classList.toggle("ab-active",e)}toggleInspectMode(){this.inspectMode=!this.inspectMode,this.inspectToggleBtn.classList.toggle("ab-active",this.inspectMode),this.inspectMode||this.hideTooltip(),this.currentState&&this.renderDock(this.currentState,this.inputLocked)}handleCameraSelect(e){var t,n;this.cameraMode!==e&&(this.cameraMode=e,this.syncCameraButtons(),(n=(t=this.callbacks).onCameraModeChange)==null||n.call(t,e))}syncCameraButtons(){this.camGentleBtn.classList.toggle("ab-active",this.cameraMode==="gentle_pan"),this.camStaticBtn.classList.toggle("ab-active",this.cameraMode==="static")}handleKeyDown(e){var n,r,s,a,o;if(this.disposed)return;const t=(n=e.target)==null?void 0:n.tagName;if(!(t==="INPUT"||t==="TEXTAREA"||t==="SELECT")){if(e.key==="Escape"){this.hideTooltip(),this.logOpen&&this.setLogOpen(!1),this.settingsOpen&&this.setSettingsOpen(!1),this.swapOpen&&!this.swapForced&&this.closeSwapDrawer();return}if(!(this.inputLocked||!this.currentState||this.swapOpen||!this.teamOverlay.classList.contains("ab-hidden")||!this.resultOverlay.classList.contains("ab-hidden"))){if(e.key==="1"||e.key==="2"||e.key==="3"){const l=Number(e.key)-1,c=this.currentViewModels[l];c&&!c.disabled&&(this.hideTooltip(),this.triggerAbilitySlot(l));return}if(e.key==="4"){this.swapBtn.disabled||(this.hideTooltip(),this.openSwapDrawer(this.currentState,!1));return}if(e.key==="h"||e.key==="H"){this.healBtn.disabled||(this.hideTooltip(),(s=(r=this.callbacks).onAction)==null||s.call(r,{type:"HEAL"}));return}if(e.key==="p"||e.key==="P"){const l=Ft(this.currentState,"player",this.pack);this.currentState.phase==="AWAITING_ACTION"&&l.canPass&&(this.hideTooltip(),(o=(a=this.callbacks).onAction)==null||o.call(a,{type:"PASS"}))}}}}clearHoldTimer(){this.holdTimer&&(clearTimeout(this.holdTimer),this.holdTimer=null)}}function Yo(i){return new qo(i)}function B(i,e,t){const n=document.createElement(i);return e&&(n.className=e),t!==void 0&&(n.textContent=t),n}function ht(i,e,t){const n=document.createElement("button");return n.type="button",i&&(n.className=i),e&&(n.textContent=e),t&&n.setAttribute("aria-label",t),n}const ii={x:0,y:4.1,z:11.8},Vi={x:0,y:1.35,z:0};function gs(i,e){const t=Math.max(1,i),n=Math.max(1,e),r=t/n;if(r>=1.15)return{x:ii.x,y:ii.y,z:ii.z,lookAtX:Vi.x,lookAtY:Vi.y,lookAtZ:Vi.z,fov:38,isPortrait:!1};const s=Math.max(0,Math.min(1,(1.15-r)/(1.15-.45))),a=ii.z+s*5.8,o=ii.y+s*1.15,l=38+s*6;return{x:0,y:Number(o.toFixed(3)),z:Number(a.toFixed(3)),lookAtX:0,lookAtY:Number((Vi.y+s*.25).toFixed(3)),lookAtZ:0,fov:Number(l.toFixed(2)),isPortrait:r<1}}function jo(i,e,t,n){if(i==="static")return{x:0,y:0,z:0};const r=Math.sin(e*.42)*.34,s=Math.cos(e*.31)*.11,a=n>.001?Math.sin(e*58)*n:0,o=n>.001?Math.cos(e*49)*n*.6:0;return{x:r+t+a,y:s+o,z:0}}/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const _s="174",Cd=0,Ko=1,Id=2,Zo=1,Jo=2,ln=3,Sn=0,At=1,Wt=2,Mn=0,ri=1,Qo=2,el=3,tl=4,Pd=5,kn=100,Ld=101,Dd=102,Ud=103,Nd=104,Fd=200,Od=201,Bd=202,kd=203,xs=204,vs=205,zd=206,Hd=207,Gd=208,Vd=209,Wd=210,Xd=211,$d=212,qd=213,Yd=214,ys=0,Ss=1,Ms=2,si=3,bs=4,Es=5,Ts=6,ws=7,nl=0,jd=1,Kd=2,bn=0,Zd=1,Jd=2,Qd=3,il=4,eu=5,tu=6,nu=7,rl=300,ai=301,oi=302,As=303,Rs=304,pr=306,Cs=1e3,zn=1001,Is=1002,Xt=1003,iu=1004,mr=1005,$t=1006,Ps=1007,En=1008,cn=1009,sl=1010,al=1011,Wi=1012,Ls=1013,Hn=1014,dn=1015,Xi=1016,Ds=1017,Us=1018,li=1020,ol=35902,ll=1021,cl=1022,qt=1023,dl=1024,ul=1025,ci=1026,di=1027,hl=1028,Ns=1029,fl=1030,Fs=1031,Os=1033,gr=33776,_r=33777,xr=33778,vr=33779,Bs=35840,ks=35841,zs=35842,Hs=35843,Gs=36196,Vs=37492,Ws=37496,Xs=37808,$s=37809,qs=37810,Ys=37811,js=37812,Ks=37813,Zs=37814,Js=37815,Qs=37816,ea=37817,ta=37818,na=37819,ia=37820,ra=37821,yr=36492,sa=36494,aa=36495,pl=36283,oa=36284,la=36285,ca=36286,ru=3200,su=3201,ml=0,au=1,Tn="",vt="srgb",ui="srgb-linear",Sr="linear",Je="srgb",hi=7680,gl=519,ou=512,lu=513,cu=514,_l=515,du=516,uu=517,hu=518,fu=519,xl=35044,vl="300 es",un=2e3,Mr=2001;class fi{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const r=n[e];if(r!==void 0){const s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const r=n.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}}const St=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],da=Math.PI/180,ua=180/Math.PI;function $i(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(St[i&255]+St[i>>8&255]+St[i>>16&255]+St[i>>24&255]+"-"+St[e&255]+St[e>>8&255]+"-"+St[e>>16&15|64]+St[e>>24&255]+"-"+St[t&63|128]+St[t>>8&255]+"-"+St[t>>16&255]+St[t>>24&255]+St[n&255]+St[n>>8&255]+St[n>>16&255]+St[n>>24&255]).toLowerCase()}function Oe(i,e,t){return Math.max(e,Math.min(t,i))}function pu(i,e){return(i%e+e)%e}function ha(i,e,t){return(1-t)*i+t*e}function qi(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Rt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}class We{constructor(e=0,t=0){We.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Oe(this.x,e.x,t.x),this.y=Oe(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Oe(this.x,e,t),this.y=Oe(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Oe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Oe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*n-a*r+e.x,this.y=s*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Pe{constructor(e,t,n,r,s,a,o,l,c){Pe.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,l,c)}set(e,t,n,r,s,a,o,l,c){const d=this.elements;return d[0]=e,d[1]=r,d[2]=o,d[3]=t,d[4]=s,d[5]=l,d[6]=n,d[7]=a,d[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],d=n[4],h=n[7],p=n[2],u=n[5],g=n[8],_=r[0],m=r[3],f=r[6],E=r[1],M=r[4],S=r[7],A=r[2],w=r[5],C=r[8];return s[0]=a*_+o*E+l*A,s[3]=a*m+o*M+l*w,s[6]=a*f+o*S+l*C,s[1]=c*_+d*E+h*A,s[4]=c*m+d*M+h*w,s[7]=c*f+d*S+h*C,s[2]=p*_+u*E+g*A,s[5]=p*m+u*M+g*w,s[8]=p*f+u*S+g*C,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],d=e[8];return t*a*d-t*o*c-n*s*d+n*o*l+r*s*c-r*a*l}invert(){const e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],d=e[8],h=d*a-o*c,p=o*l-d*s,u=c*s-a*l,g=t*h+n*p+r*u;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return e[0]=h*_,e[1]=(r*c-d*n)*_,e[2]=(o*n-r*a)*_,e[3]=p*_,e[4]=(d*t-r*l)*_,e[5]=(r*s-o*t)*_,e[6]=u*_,e[7]=(n*l-c*t)*_,e[8]=(a*t-n*s)*_,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,a,o){const l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-r*c,r*l,-r*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(fa.makeScale(e,t)),this}rotate(e){return this.premultiply(fa.makeRotation(-e)),this}translate(e,t){return this.premultiply(fa.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const fa=new Pe;function yl(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Yi(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function mu(){const i=Yi("canvas");return i.style.display="block",i}const Sl={};function Gn(i){i in Sl||(Sl[i]=!0,console.warn(i))}function gu(i,e,t){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}function _u(i){const e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function xu(i){const e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const Ml=new Pe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),bl=new Pe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function vu(){const i={enabled:!0,workingColorSpace:ui,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===Je&&(r.r=hn(r.r),r.g=hn(r.g),r.b=hn(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Je&&(r.r=pi(r.r),r.g=pi(r.g),r.b=pi(r.b))),r},fromWorkingColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},toWorkingColorSpace:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Tn?Sr:this.spaces[r].transfer},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ui]:{primaries:e,whitePoint:n,transfer:Sr,toXYZ:Ml,fromXYZ:bl,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:vt},outputColorSpaceConfig:{drawingBufferColorSpace:vt}},[vt]:{primaries:e,whitePoint:n,transfer:Je,toXYZ:Ml,fromXYZ:bl,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:vt}}}),i}const Xe=vu();function hn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function pi(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let mi;class yu{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{mi===void 0&&(mi=Yi("canvas")),mi.width=e.width,mi.height=e.height;const n=mi.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=mi}return t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Yi("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=hn(s[a]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(hn(t[n]/255)*255):t[n]=hn(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Su=0;class pa{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Su++}),this.uuid=$i(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(ma(r[a].image)):s.push(ma(r[a]))}else s=ma(r);n.url=s}return t||(e.images[this.uuid]=n),n}}function ma(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?yu.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Mu=0;class Mt extends fi{constructor(e=Mt.DEFAULT_IMAGE,t=Mt.DEFAULT_MAPPING,n=zn,r=zn,s=$t,a=En,o=qt,l=cn,c=Mt.DEFAULT_ANISOTROPY,d=Tn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Mu++}),this.uuid=$i(),this.name="",this.source=new pa(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new We(0,0),this.repeat=new We(1,1),this.center=new We(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Pe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==rl)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Cs:e.x=e.x-Math.floor(e.x);break;case zn:e.x=e.x<0?0:1;break;case Is:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Cs:e.y=e.y-Math.floor(e.y);break;case zn:e.y=e.y<0?0:1;break;case Is:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Mt.DEFAULT_IMAGE=null,Mt.DEFAULT_MAPPING=rl,Mt.DEFAULT_ANISOTROPY=1;class at{constructor(e=0,t=0,n=0,r=1){at.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s;const l=e.elements,c=l[0],d=l[4],h=l[8],p=l[1],u=l[5],g=l[9],_=l[2],m=l[6],f=l[10];if(Math.abs(d-p)<.01&&Math.abs(h-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(d+p)<.1&&Math.abs(h+_)<.1&&Math.abs(g+m)<.1&&Math.abs(c+u+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const M=(c+1)/2,S=(u+1)/2,A=(f+1)/2,w=(d+p)/4,C=(h+_)/4,D=(g+m)/4;return M>S&&M>A?M<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(M),r=w/n,s=C/n):S>A?S<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(S),n=w/r,s=D/r):A<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(A),n=C/s,r=D/s),this.set(n,r,s,t),this}let E=Math.sqrt((m-g)*(m-g)+(h-_)*(h-_)+(p-d)*(p-d));return Math.abs(E)<.001&&(E=1),this.x=(m-g)/E,this.y=(h-_)/E,this.z=(p-d)/E,this.w=Math.acos((c+u+f-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Oe(this.x,e.x,t.x),this.y=Oe(this.y,e.y,t.y),this.z=Oe(this.z,e.z,t.z),this.w=Oe(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Oe(this.x,e,t),this.y=Oe(this.y,e,t),this.z=Oe(this.z,e,t),this.w=Oe(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Oe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class bu extends fi{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new at(0,0,e,t),this.scissorTest=!1,this.viewport=new at(0,0,e,t);const r={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:$t,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const s=new Mt(r,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);s.flipY=!1,s.generateMipmaps=n.generateMipmaps,s.internalFormat=n.internalFormat,this.textures=[];const a=n.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const r=Object.assign({},e.textures[t].image);this.textures[t].source=new pa(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Vn extends bu{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class El extends Mt{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Xt,this.minFilter=Xt,this.wrapR=zn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Eu extends Mt{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Xt,this.minFilter=Xt,this.wrapR=zn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ji{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,a,o){let l=n[r+0],c=n[r+1],d=n[r+2],h=n[r+3];const p=s[a+0],u=s[a+1],g=s[a+2],_=s[a+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=d,e[t+3]=h;return}if(o===1){e[t+0]=p,e[t+1]=u,e[t+2]=g,e[t+3]=_;return}if(h!==_||l!==p||c!==u||d!==g){let m=1-o;const f=l*p+c*u+d*g+h*_,E=f>=0?1:-1,M=1-f*f;if(M>Number.EPSILON){const A=Math.sqrt(M),w=Math.atan2(A,f*E);m=Math.sin(m*w)/A,o=Math.sin(o*w)/A}const S=o*E;if(l=l*m+p*S,c=c*m+u*S,d=d*m+g*S,h=h*m+_*S,m===1-o){const A=1/Math.sqrt(l*l+c*c+d*d+h*h);l*=A,c*=A,d*=A,h*=A}}e[t]=l,e[t+1]=c,e[t+2]=d,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,r,s,a){const o=n[r],l=n[r+1],c=n[r+2],d=n[r+3],h=s[a],p=s[a+1],u=s[a+2],g=s[a+3];return e[t]=o*g+d*h+l*u-c*p,e[t+1]=l*g+d*p+c*h-o*u,e[t+2]=c*g+d*u+o*p-l*h,e[t+3]=d*g-o*h-l*p-c*u,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),d=o(r/2),h=o(s/2),p=l(n/2),u=l(r/2),g=l(s/2);switch(a){case"XYZ":this._x=p*d*h+c*u*g,this._y=c*u*h-p*d*g,this._z=c*d*g+p*u*h,this._w=c*d*h-p*u*g;break;case"YXZ":this._x=p*d*h+c*u*g,this._y=c*u*h-p*d*g,this._z=c*d*g-p*u*h,this._w=c*d*h+p*u*g;break;case"ZXY":this._x=p*d*h-c*u*g,this._y=c*u*h+p*d*g,this._z=c*d*g+p*u*h,this._w=c*d*h-p*u*g;break;case"ZYX":this._x=p*d*h-c*u*g,this._y=c*u*h+p*d*g,this._z=c*d*g-p*u*h,this._w=c*d*h+p*u*g;break;case"YZX":this._x=p*d*h+c*u*g,this._y=c*u*h+p*d*g,this._z=c*d*g-p*u*h,this._w=c*d*h-p*u*g;break;case"XZY":this._x=p*d*h-c*u*g,this._y=c*u*h-p*d*g,this._z=c*d*g+p*u*h,this._w=c*d*h+p*u*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],r=t[4],s=t[8],a=t[1],o=t[5],l=t[9],c=t[2],d=t[6],h=t[10],p=n+o+h;if(p>0){const u=.5/Math.sqrt(p+1);this._w=.25/u,this._x=(d-l)*u,this._y=(s-c)*u,this._z=(a-r)*u}else if(n>o&&n>h){const u=2*Math.sqrt(1+n-o-h);this._w=(d-l)/u,this._x=.25*u,this._y=(r+a)/u,this._z=(s+c)/u}else if(o>h){const u=2*Math.sqrt(1+o-n-h);this._w=(s-c)/u,this._x=(r+a)/u,this._y=.25*u,this._z=(l+d)/u}else{const u=2*Math.sqrt(1+h-n-o);this._w=(a-r)/u,this._x=(s+c)/u,this._y=(l+d)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Oe(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,r=e._y,s=e._z,a=e._w,o=t._x,l=t._y,c=t._z,d=t._w;return this._x=n*d+a*o+r*c-s*l,this._y=r*d+a*l+s*o-n*c,this._z=s*d+a*c+n*l-r*o,this._w=a*d-n*o-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,r=this._y,s=this._z,a=this._w;let o=a*e._w+n*e._x+r*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=r,this._z=s,this;const l=1-o*o;if(l<=Number.EPSILON){const u=1-t;return this._w=u*a+t*this._w,this._x=u*n+t*this._x,this._y=u*r+t*this._y,this._z=u*s+t*this._z,this.normalize(),this}const c=Math.sqrt(l),d=Math.atan2(c,o),h=Math.sin((1-t)*d)/c,p=Math.sin(t*d)/c;return this._w=a*h+this._w*p,this._x=n*h+this._x*p,this._y=r*h+this._y*p,this._z=s*h+this._z*p,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class F{constructor(e=0,t=0,n=0){F.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Tl.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Tl.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*a,this}applyQuaternion(e){const t=this.x,n=this.y,r=this.z,s=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*r-o*n),d=2*(o*t-s*r),h=2*(s*n-a*t);return this.x=t+l*c+a*h-o*d,this.y=n+l*d+o*c-s*h,this.z=r+l*h+s*d-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Oe(this.x,e.x,t.x),this.y=Oe(this.y,e.y,t.y),this.z=Oe(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Oe(this.x,e,t),this.y=Oe(this.y,e,t),this.z=Oe(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Oe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,r=e.y,s=e.z,a=t.x,o=t.y,l=t.z;return this.x=r*l-s*o,this.y=s*a-n*l,this.z=n*o-r*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ga.copy(this).projectOnVector(e),this.sub(ga)}reflect(e){return this.sub(ga.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Oe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const ga=new F,Tl=new ji;class Ki{constructor(e=new F(1/0,1/0,1/0),t=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Yt.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Yt.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=Yt.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Yt):Yt.fromBufferAttribute(s,a),Yt.applyMatrix4(e.matrixWorld),this.expandByPoint(Yt);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),br.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),br.copy(n.boundingBox)),br.applyMatrix4(e.matrixWorld),this.union(br)}const r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Yt),Yt.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Zi),Er.subVectors(this.max,Zi),gi.subVectors(e.a,Zi),_i.subVectors(e.b,Zi),xi.subVectors(e.c,Zi),wn.subVectors(_i,gi),An.subVectors(xi,_i),Wn.subVectors(gi,xi);let t=[0,-wn.z,wn.y,0,-An.z,An.y,0,-Wn.z,Wn.y,wn.z,0,-wn.x,An.z,0,-An.x,Wn.z,0,-Wn.x,-wn.y,wn.x,0,-An.y,An.x,0,-Wn.y,Wn.x,0];return!_a(t,gi,_i,xi,Er)||(t=[1,0,0,0,1,0,0,0,1],!_a(t,gi,_i,xi,Er))?!1:(Tr.crossVectors(wn,An),t=[Tr.x,Tr.y,Tr.z],_a(t,gi,_i,xi,Er))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Yt).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Yt).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(fn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),fn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),fn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),fn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),fn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),fn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),fn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),fn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(fn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const fn=[new F,new F,new F,new F,new F,new F,new F,new F],Yt=new F,br=new Ki,gi=new F,_i=new F,xi=new F,wn=new F,An=new F,Wn=new F,Zi=new F,Er=new F,Tr=new F,Xn=new F;function _a(i,e,t,n,r){for(let s=0,a=i.length-3;s<=a;s+=3){Xn.fromArray(i,s);const o=r.x*Math.abs(Xn.x)+r.y*Math.abs(Xn.y)+r.z*Math.abs(Xn.z),l=e.dot(Xn),c=t.dot(Xn),d=n.dot(Xn);if(Math.max(-Math.max(l,c,d),Math.min(l,c,d))>o)return!1}return!0}const Tu=new Ki,Ji=new F,xa=new F;class wr{constructor(e=new F,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):Tu.setFromPoints(e).getCenter(n);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ji.subVectors(e,this.center);const t=Ji.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(Ji,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(xa.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ji.copy(e.center).add(xa)),this.expandByPoint(Ji.copy(e.center).sub(xa))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const pn=new F,va=new F,Ar=new F,Rn=new F,ya=new F,Rr=new F,Sa=new F;class wl{constructor(e=new F,t=new F(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,pn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=pn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(pn.copy(this.origin).addScaledVector(this.direction,t),pn.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){va.copy(e).add(t).multiplyScalar(.5),Ar.copy(t).sub(e).normalize(),Rn.copy(this.origin).sub(va);const s=e.distanceTo(t)*.5,a=-this.direction.dot(Ar),o=Rn.dot(this.direction),l=-Rn.dot(Ar),c=Rn.lengthSq(),d=Math.abs(1-a*a);let h,p,u,g;if(d>0)if(h=a*l-o,p=a*o-l,g=s*d,h>=0)if(p>=-g)if(p<=g){const _=1/d;h*=_,p*=_,u=h*(h+a*p+2*o)+p*(a*h+p+2*l)+c}else p=s,h=Math.max(0,-(a*p+o)),u=-h*h+p*(p+2*l)+c;else p=-s,h=Math.max(0,-(a*p+o)),u=-h*h+p*(p+2*l)+c;else p<=-g?(h=Math.max(0,-(-a*s+o)),p=h>0?-s:Math.min(Math.max(-s,-l),s),u=-h*h+p*(p+2*l)+c):p<=g?(h=0,p=Math.min(Math.max(-s,-l),s),u=p*(p+2*l)+c):(h=Math.max(0,-(a*s+o)),p=h>0?s:Math.min(Math.max(-s,-l),s),u=-h*h+p*(p+2*l)+c);else p=a>0?-s:s,h=Math.max(0,-(a*p+o)),u=-h*h+p*(p+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(va).addScaledVector(Ar,p),u}intersectSphere(e,t){pn.subVectors(e.center,this.origin);const n=pn.dot(this.direction),r=pn.dot(pn)-n*n,s=e.radius*e.radius;if(r>s)return null;const a=Math.sqrt(s-r),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,a,o,l;const c=1/this.direction.x,d=1/this.direction.y,h=1/this.direction.z,p=this.origin;return c>=0?(n=(e.min.x-p.x)*c,r=(e.max.x-p.x)*c):(n=(e.max.x-p.x)*c,r=(e.min.x-p.x)*c),d>=0?(s=(e.min.y-p.y)*d,a=(e.max.y-p.y)*d):(s=(e.max.y-p.y)*d,a=(e.min.y-p.y)*d),n>a||s>r||((s>n||isNaN(n))&&(n=s),(a<r||isNaN(r))&&(r=a),h>=0?(o=(e.min.z-p.z)*h,l=(e.max.z-p.z)*h):(o=(e.max.z-p.z)*h,l=(e.min.z-p.z)*h),n>l||o>r)||((o>n||n!==n)&&(n=o),(l<r||r!==r)&&(r=l),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,pn)!==null}intersectTriangle(e,t,n,r,s){ya.subVectors(t,e),Rr.subVectors(n,e),Sa.crossVectors(ya,Rr);let a=this.direction.dot(Sa),o;if(a>0){if(r)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Rn.subVectors(this.origin,e);const l=o*this.direction.dot(Rr.crossVectors(Rn,Rr));if(l<0)return null;const c=o*this.direction.dot(ya.cross(Rn));if(c<0||l+c>a)return null;const d=-o*Rn.dot(Sa);return d<0?null:this.at(d/a,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class rt{constructor(e,t,n,r,s,a,o,l,c,d,h,p,u,g,_,m){rt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,l,c,d,h,p,u,g,_,m)}set(e,t,n,r,s,a,o,l,c,d,h,p,u,g,_,m){const f=this.elements;return f[0]=e,f[4]=t,f[8]=n,f[12]=r,f[1]=s,f[5]=a,f[9]=o,f[13]=l,f[2]=c,f[6]=d,f[10]=h,f[14]=p,f[3]=u,f[7]=g,f[11]=_,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new rt().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,r=1/vi.setFromMatrixColumn(e,0).length(),s=1/vi.setFromMatrixColumn(e,1).length(),a=1/vi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,r=e.y,s=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(r),c=Math.sin(r),d=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){const p=a*d,u=a*h,g=o*d,_=o*h;t[0]=l*d,t[4]=-l*h,t[8]=c,t[1]=u+g*c,t[5]=p-_*c,t[9]=-o*l,t[2]=_-p*c,t[6]=g+u*c,t[10]=a*l}else if(e.order==="YXZ"){const p=l*d,u=l*h,g=c*d,_=c*h;t[0]=p+_*o,t[4]=g*o-u,t[8]=a*c,t[1]=a*h,t[5]=a*d,t[9]=-o,t[2]=u*o-g,t[6]=_+p*o,t[10]=a*l}else if(e.order==="ZXY"){const p=l*d,u=l*h,g=c*d,_=c*h;t[0]=p-_*o,t[4]=-a*h,t[8]=g+u*o,t[1]=u+g*o,t[5]=a*d,t[9]=_-p*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){const p=a*d,u=a*h,g=o*d,_=o*h;t[0]=l*d,t[4]=g*c-u,t[8]=p*c+_,t[1]=l*h,t[5]=_*c+p,t[9]=u*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){const p=a*l,u=a*c,g=o*l,_=o*c;t[0]=l*d,t[4]=_-p*h,t[8]=g*h+u,t[1]=h,t[5]=a*d,t[9]=-o*d,t[2]=-c*d,t[6]=u*h+g,t[10]=p-_*h}else if(e.order==="XZY"){const p=a*l,u=a*c,g=o*l,_=o*c;t[0]=l*d,t[4]=-h,t[8]=c*d,t[1]=p*h+_,t[5]=a*d,t[9]=u*h-g,t[2]=g*h-u,t[6]=o*d,t[10]=_*h+p}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(wu,e,Au)}lookAt(e,t,n){const r=this.elements;return It.subVectors(e,t),It.lengthSq()===0&&(It.z=1),It.normalize(),Cn.crossVectors(n,It),Cn.lengthSq()===0&&(Math.abs(n.z)===1?It.x+=1e-4:It.z+=1e-4,It.normalize(),Cn.crossVectors(n,It)),Cn.normalize(),Cr.crossVectors(It,Cn),r[0]=Cn.x,r[4]=Cr.x,r[8]=It.x,r[1]=Cn.y,r[5]=Cr.y,r[9]=It.y,r[2]=Cn.z,r[6]=Cr.z,r[10]=It.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],d=n[1],h=n[5],p=n[9],u=n[13],g=n[2],_=n[6],m=n[10],f=n[14],E=n[3],M=n[7],S=n[11],A=n[15],w=r[0],C=r[4],D=r[8],b=r[12],y=r[1],I=r[5],W=r[9],H=r[13],$=r[2],J=r[6],N=r[10],Q=r[14],V=r[3],ie=r[7],he=r[11],Se=r[15];return s[0]=a*w+o*y+l*$+c*V,s[4]=a*C+o*I+l*J+c*ie,s[8]=a*D+o*W+l*N+c*he,s[12]=a*b+o*H+l*Q+c*Se,s[1]=d*w+h*y+p*$+u*V,s[5]=d*C+h*I+p*J+u*ie,s[9]=d*D+h*W+p*N+u*he,s[13]=d*b+h*H+p*Q+u*Se,s[2]=g*w+_*y+m*$+f*V,s[6]=g*C+_*I+m*J+f*ie,s[10]=g*D+_*W+m*N+f*he,s[14]=g*b+_*H+m*Q+f*Se,s[3]=E*w+M*y+S*$+A*V,s[7]=E*C+M*I+S*J+A*ie,s[11]=E*D+M*W+S*N+A*he,s[15]=E*b+M*H+S*Q+A*Se,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],a=e[1],o=e[5],l=e[9],c=e[13],d=e[2],h=e[6],p=e[10],u=e[14],g=e[3],_=e[7],m=e[11],f=e[15];return g*(+s*l*h-r*c*h-s*o*p+n*c*p+r*o*u-n*l*u)+_*(+t*l*u-t*c*p+s*a*p-r*a*u+r*c*d-s*l*d)+m*(+t*c*h-t*o*u-s*a*h+n*a*u+s*o*d-n*c*d)+f*(-r*o*d-t*l*h+t*o*p+r*a*h-n*a*p+n*l*d)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],d=e[8],h=e[9],p=e[10],u=e[11],g=e[12],_=e[13],m=e[14],f=e[15],E=h*m*c-_*p*c+_*l*u-o*m*u-h*l*f+o*p*f,M=g*p*c-d*m*c-g*l*u+a*m*u+d*l*f-a*p*f,S=d*_*c-g*h*c+g*o*u-a*_*u-d*o*f+a*h*f,A=g*h*l-d*_*l-g*o*p+a*_*p+d*o*m-a*h*m,w=t*E+n*M+r*S+s*A;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const C=1/w;return e[0]=E*C,e[1]=(_*p*s-h*m*s-_*r*u+n*m*u+h*r*f-n*p*f)*C,e[2]=(o*m*s-_*l*s+_*r*c-n*m*c-o*r*f+n*l*f)*C,e[3]=(h*l*s-o*p*s-h*r*c+n*p*c+o*r*u-n*l*u)*C,e[4]=M*C,e[5]=(d*m*s-g*p*s+g*r*u-t*m*u-d*r*f+t*p*f)*C,e[6]=(g*l*s-a*m*s-g*r*c+t*m*c+a*r*f-t*l*f)*C,e[7]=(a*p*s-d*l*s+d*r*c-t*p*c-a*r*u+t*l*u)*C,e[8]=S*C,e[9]=(g*h*s-d*_*s-g*n*u+t*_*u+d*n*f-t*h*f)*C,e[10]=(a*_*s-g*o*s+g*n*c-t*_*c-a*n*f+t*o*f)*C,e[11]=(d*o*s-a*h*s-d*n*c+t*h*c+a*n*u-t*o*u)*C,e[12]=A*C,e[13]=(d*_*r-g*h*r+g*n*p-t*_*p-d*n*m+t*h*m)*C,e[14]=(g*o*r-a*_*r-g*n*l+t*_*l+a*n*m-t*o*m)*C,e[15]=(a*h*r-d*o*r+d*n*l-t*h*l-a*n*p+t*o*p)*C,this}scale(e){const t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),r=Math.sin(t),s=1-n,a=e.x,o=e.y,l=e.z,c=s*a,d=s*o;return this.set(c*a+n,c*o-r*l,c*l+r*o,0,c*o+r*l,d*o+n,d*l-r*a,0,c*l-r*o,d*l+r*a,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,a){return this.set(1,n,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){const r=this.elements,s=t._x,a=t._y,o=t._z,l=t._w,c=s+s,d=a+a,h=o+o,p=s*c,u=s*d,g=s*h,_=a*d,m=a*h,f=o*h,E=l*c,M=l*d,S=l*h,A=n.x,w=n.y,C=n.z;return r[0]=(1-(_+f))*A,r[1]=(u+S)*A,r[2]=(g-M)*A,r[3]=0,r[4]=(u-S)*w,r[5]=(1-(p+f))*w,r[6]=(m+E)*w,r[7]=0,r[8]=(g+M)*C,r[9]=(m-E)*C,r[10]=(1-(p+_))*C,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){const r=this.elements;let s=vi.set(r[0],r[1],r[2]).length();const a=vi.set(r[4],r[5],r[6]).length(),o=vi.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],jt.copy(this);const c=1/s,d=1/a,h=1/o;return jt.elements[0]*=c,jt.elements[1]*=c,jt.elements[2]*=c,jt.elements[4]*=d,jt.elements[5]*=d,jt.elements[6]*=d,jt.elements[8]*=h,jt.elements[9]*=h,jt.elements[10]*=h,t.setFromRotationMatrix(jt),n.x=s,n.y=a,n.z=o,this}makePerspective(e,t,n,r,s,a,o=un){const l=this.elements,c=2*s/(t-e),d=2*s/(n-r),h=(t+e)/(t-e),p=(n+r)/(n-r);let u,g;if(o===un)u=-(a+s)/(a-s),g=-2*a*s/(a-s);else if(o===Mr)u=-a/(a-s),g=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=d,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=u,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,r,s,a,o=un){const l=this.elements,c=1/(t-e),d=1/(n-r),h=1/(a-s),p=(t+e)*c,u=(n+r)*d;let g,_;if(o===un)g=(a+s)*h,_=-2*h;else if(o===Mr)g=s*h,_=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-p,l[1]=0,l[5]=2*d,l[9]=0,l[13]=-u,l[2]=0,l[6]=0,l[10]=_,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const vi=new F,jt=new rt,wu=new F(0,0,0),Au=new F(1,1,1),Cn=new F,Cr=new F,It=new F,Al=new rt,Rl=new ji;class nn{constructor(e=0,t=0,n=0,r=nn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const r=e.elements,s=r[0],a=r[4],o=r[8],l=r[1],c=r[5],d=r[9],h=r[2],p=r[6],u=r[10];switch(t){case"XYZ":this._y=Math.asin(Oe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-d,u),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(p,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Oe(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(o,u),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(Oe(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-h,u),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Oe(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(p,u),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Oe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,c),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(o,u));break;case"XZY":this._z=Math.asin(-Oe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(p,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-d,u),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Al.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Al,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Rl.setFromEuler(this),this.setFromQuaternion(Rl,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}nn.DEFAULT_ORDER="XYZ";class Cl{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Ru=0;const Il=new F,yi=new ji,mn=new rt,Ir=new F,Qi=new F,Cu=new F,Iu=new ji,Pl=new F(1,0,0),Ll=new F(0,1,0),Dl=new F(0,0,1),Ul={type:"added"},Pu={type:"removed"},Si={type:"childadded",child:null},Ma={type:"childremoved",child:null};class gt extends fi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ru++}),this.uuid=$i(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=gt.DEFAULT_UP.clone();const e=new F,t=new nn,n=new ji,r=new F(1,1,1);function s(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new rt},normalMatrix:{value:new Pe}}),this.matrix=new rt,this.matrixWorld=new rt,this.matrixAutoUpdate=gt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=gt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Cl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return yi.setFromAxisAngle(e,t),this.quaternion.multiply(yi),this}rotateOnWorldAxis(e,t){return yi.setFromAxisAngle(e,t),this.quaternion.premultiply(yi),this}rotateX(e){return this.rotateOnAxis(Pl,e)}rotateY(e){return this.rotateOnAxis(Ll,e)}rotateZ(e){return this.rotateOnAxis(Dl,e)}translateOnAxis(e,t){return Il.copy(e).applyQuaternion(this.quaternion),this.position.add(Il.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Pl,e)}translateY(e){return this.translateOnAxis(Ll,e)}translateZ(e){return this.translateOnAxis(Dl,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(mn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ir.copy(e):Ir.set(e,t,n);const r=this.parent;this.updateWorldMatrix(!0,!1),Qi.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?mn.lookAt(Qi,Ir,this.up):mn.lookAt(Ir,Qi,this.up),this.quaternion.setFromRotationMatrix(mn),r&&(mn.extractRotation(r.matrixWorld),yi.setFromRotationMatrix(mn),this.quaternion.premultiply(yi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Ul),Si.child=e,this.dispatchEvent(Si),Si.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Pu),Ma.child=e,this.dispatchEvent(Ma),Ma.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),mn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),mn.multiply(e.parent.matrixWorld)),e.applyMatrix4(mn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Ul),Si.child=e,this.dispatchEvent(Si),Si.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){const a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qi,e,Cu),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qi,Iu,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,d=l.length;c<d;c++){const h=l[c];s(e.shapes,h)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(e.materials,this.material[l]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];r.animations.push(s(e.animations,l))}}if(t){const o=a(e.geometries),l=a(e.materials),c=a(e.textures),d=a(e.images),h=a(e.shapes),p=a(e.skeletons),u=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),d.length>0&&(n.images=d),h.length>0&&(n.shapes=h),p.length>0&&(n.skeletons=p),u.length>0&&(n.animations=u),g.length>0&&(n.nodes=g)}return n.object=r,n;function a(o){const l=[];for(const c in o){const d=o[c];delete d.metadata,l.push(d)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const r=e.children[n];this.add(r.clone())}return this}}gt.DEFAULT_UP=new F(0,1,0),gt.DEFAULT_MATRIX_AUTO_UPDATE=!0,gt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Kt=new F,gn=new F,ba=new F,_n=new F,Mi=new F,bi=new F,Nl=new F,Ea=new F,Ta=new F,wa=new F,Aa=new at,Ra=new at,Ca=new at;class Zt{constructor(e=new F,t=new F,n=new F){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Kt.subVectors(e,t),r.cross(Kt);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){Kt.subVectors(r,t),gn.subVectors(n,t),ba.subVectors(e,t);const a=Kt.dot(Kt),o=Kt.dot(gn),l=Kt.dot(ba),c=gn.dot(gn),d=gn.dot(ba),h=a*c-o*o;if(h===0)return s.set(0,0,0),null;const p=1/h,u=(c*l-o*d)*p,g=(a*d-o*l)*p;return s.set(1-u-g,g,u)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,_n)===null?!1:_n.x>=0&&_n.y>=0&&_n.x+_n.y<=1}static getInterpolation(e,t,n,r,s,a,o,l){return this.getBarycoord(e,t,n,r,_n)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,_n.x),l.addScaledVector(a,_n.y),l.addScaledVector(o,_n.z),l)}static getInterpolatedAttribute(e,t,n,r,s,a){return Aa.setScalar(0),Ra.setScalar(0),Ca.setScalar(0),Aa.fromBufferAttribute(e,t),Ra.fromBufferAttribute(e,n),Ca.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Aa,s.x),a.addScaledVector(Ra,s.y),a.addScaledVector(Ca,s.z),a}static isFrontFacing(e,t,n,r){return Kt.subVectors(n,t),gn.subVectors(e,t),Kt.cross(gn).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Kt.subVectors(this.c,this.b),gn.subVectors(this.a,this.b),Kt.cross(gn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(.3333333333333333)}getNormal(e){return Zt.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Zt.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return Zt.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return Zt.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Zt.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,r=this.b,s=this.c;let a,o;Mi.subVectors(r,n),bi.subVectors(s,n),Ea.subVectors(e,n);const l=Mi.dot(Ea),c=bi.dot(Ea);if(l<=0&&c<=0)return t.copy(n);Ta.subVectors(e,r);const d=Mi.dot(Ta),h=bi.dot(Ta);if(d>=0&&h<=d)return t.copy(r);const p=l*h-d*c;if(p<=0&&l>=0&&d<=0)return a=l/(l-d),t.copy(n).addScaledVector(Mi,a);wa.subVectors(e,s);const u=Mi.dot(wa),g=bi.dot(wa);if(g>=0&&u<=g)return t.copy(s);const _=u*c-l*g;if(_<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(n).addScaledVector(bi,o);const m=d*g-u*h;if(m<=0&&h-d>=0&&u-g>=0)return Nl.subVectors(s,r),o=(h-d)/(h-d+(u-g)),t.copy(r).addScaledVector(Nl,o);const f=1/(m+_+p);return a=_*f,o=p*f,t.copy(n).addScaledVector(Mi,a).addScaledVector(bi,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Fl={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},In={h:0,s:0,l:0},Pr={h:0,s:0,l:0};function Ia(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<.16666666666666666?i+(e-i)*6*t:t<.5?e:t<.6666666666666666?i+(e-i)*6*(.6666666666666666-t):i}class Ne{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=vt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Xe.toWorkingColorSpace(this,t),this}setRGB(e,t,n,r=Xe.workingColorSpace){return this.r=e,this.g=t,this.b=n,Xe.toWorkingColorSpace(this,r),this}setHSL(e,t,n,r=Xe.workingColorSpace){if(e=pu(e,1),t=Oe(t,0,1),n=Oe(n,0,1),t===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+t):n+t-n*t,a=2*n-s;this.r=Ia(a,s,e+.3333333333333333),this.g=Ia(a,s,e),this.b=Ia(a,s,e-.3333333333333333)}return Xe.toWorkingColorSpace(this,r),this}setStyle(e,t=vt){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=vt){const n=Fl[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=hn(e.r),this.g=hn(e.g),this.b=hn(e.b),this}copyLinearToSRGB(e){return this.r=pi(e.r),this.g=pi(e.g),this.b=pi(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=vt){return Xe.fromWorkingColorSpace(bt.copy(this),e),Math.round(Oe(bt.r*255,0,255))*65536+Math.round(Oe(bt.g*255,0,255))*256+Math.round(Oe(bt.b*255,0,255))}getHexString(e=vt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Xe.workingColorSpace){Xe.fromWorkingColorSpace(bt.copy(this),t);const n=bt.r,r=bt.g,s=bt.b,a=Math.max(n,r,s),o=Math.min(n,r,s);let l,c;const d=(o+a)/2;if(o===a)l=0,c=0;else{const h=a-o;switch(c=d<=.5?h/(a+o):h/(2-a-o),a){case n:l=(r-s)/h+(r<s?6:0);break;case r:l=(s-n)/h+2;break;case s:l=(n-r)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=d,e}getRGB(e,t=Xe.workingColorSpace){return Xe.fromWorkingColorSpace(bt.copy(this),t),e.r=bt.r,e.g=bt.g,e.b=bt.b,e}getStyle(e=vt){Xe.fromWorkingColorSpace(bt.copy(this),e);const t=bt.r,n=bt.g,r=bt.b;return e!==vt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(In),this.setHSL(In.h+e,In.s+t,In.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(In),e.getHSL(Pr);const n=ha(In.h,Pr.h,t),r=ha(In.s,Pr.s,t),s=ha(In.l,Pr.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const bt=new Ne;Ne.NAMES=Fl;let Lu=0;class Ei extends fi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Lu++}),this.uuid=$i(),this.name="",this.type="Material",this.blending=ri,this.side=Sn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=xs,this.blendDst=vs,this.blendEquation=kn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ne(0,0,0),this.blendAlpha=0,this.depthFunc=si,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=gl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=hi,this.stencilZFail=hi,this.stencilZPass=hi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ri&&(n.blending=this.blending),this.side!==Sn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==xs&&(n.blendSrc=this.blendSrc),this.blendDst!==vs&&(n.blendDst=this.blendDst),this.blendEquation!==kn&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==si&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==gl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==hi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==hi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==hi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){const a=[];for(const o in s){const l=s[o];delete l.metadata,a.push(l)}return a}if(t){const s=r(e.textures),a=r(e.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Ti extends Ei{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ne(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new nn,this.combine=nl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const dt=new F,Lr=new We;let Du=0;class Jt{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Du++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=xl,this.updateRanges=[],this.gpuType=dn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Lr.fromBufferAttribute(this,t),Lr.applyMatrix3(e),this.setXY(t,Lr.x,Lr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)dt.fromBufferAttribute(this,t),dt.applyMatrix3(e),this.setXYZ(t,dt.x,dt.y,dt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)dt.fromBufferAttribute(this,t),dt.applyMatrix4(e),this.setXYZ(t,dt.x,dt.y,dt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)dt.fromBufferAttribute(this,t),dt.applyNormalMatrix(e),this.setXYZ(t,dt.x,dt.y,dt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)dt.fromBufferAttribute(this,t),dt.transformDirection(e),this.setXYZ(t,dt.x,dt.y,dt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=qi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Rt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=qi(t,this.array)),t}setX(e,t){return this.normalized&&(t=Rt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=qi(t,this.array)),t}setY(e,t){return this.normalized&&(t=Rt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=qi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Rt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=qi(t,this.array)),t}setW(e,t){return this.normalized&&(t=Rt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Rt(t,this.array),n=Rt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=Rt(t,this.array),n=Rt(n,this.array),r=Rt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=Rt(t,this.array),n=Rt(n,this.array),r=Rt(r,this.array),s=Rt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==xl&&(e.usage=this.usage),e}}class Ol extends Jt{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Bl extends Jt{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class ft extends Jt{constructor(e,t,n){super(new Float32Array(e),t,n)}}let Uu=0;const Ot=new rt,Pa=new gt,wi=new F,Pt=new Ki,er=new Ki,_t=new F;class Lt extends fi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Uu++}),this.uuid=$i(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(yl(e)?Bl:Ol)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new Pe().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Ot.makeRotationFromQuaternion(e),this.applyMatrix4(Ot),this}rotateX(e){return Ot.makeRotationX(e),this.applyMatrix4(Ot),this}rotateY(e){return Ot.makeRotationY(e),this.applyMatrix4(Ot),this}rotateZ(e){return Ot.makeRotationZ(e),this.applyMatrix4(Ot),this}translate(e,t,n){return Ot.makeTranslation(e,t,n),this.applyMatrix4(Ot),this}scale(e,t,n){return Ot.makeScale(e,t,n),this.applyMatrix4(Ot),this}lookAt(e){return Pa.lookAt(e),Pa.updateMatrix(),this.applyMatrix4(Pa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(wi).negate(),this.translate(wi.x,wi.y,wi.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let r=0,s=e.length;r<s;r++){const a=e[r];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ft(n,3))}else{const n=Math.min(e.length,t.count);for(let r=0;r<n;r++){const s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ki);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){const s=t[n];Pt.setFromBufferAttribute(s),this.morphTargetsRelative?(_t.addVectors(this.boundingBox.min,Pt.min),this.boundingBox.expandByPoint(_t),_t.addVectors(this.boundingBox.max,Pt.max),this.boundingBox.expandByPoint(_t)):(this.boundingBox.expandByPoint(Pt.min),this.boundingBox.expandByPoint(Pt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new wr);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(e){const n=this.boundingSphere.center;if(Pt.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){const o=t[s];er.setFromBufferAttribute(o),this.morphTargetsRelative?(_t.addVectors(Pt.min,er.min),Pt.expandByPoint(_t),_t.addVectors(Pt.max,er.max),Pt.expandByPoint(_t)):(Pt.expandByPoint(er.min),Pt.expandByPoint(er.max))}Pt.getCenter(n);let r=0;for(let s=0,a=e.count;s<a;s++)_t.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(_t));if(t)for(let s=0,a=t.length;s<a;s++){const o=t[s],l=this.morphTargetsRelative;for(let c=0,d=o.count;c<d;c++)_t.fromBufferAttribute(o,c),l&&(wi.fromBufferAttribute(e,c),_t.add(wi)),r=Math.max(r,n.distanceToSquared(_t))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Jt(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let D=0;D<n.count;D++)o[D]=new F,l[D]=new F;const c=new F,d=new F,h=new F,p=new We,u=new We,g=new We,_=new F,m=new F;function f(D,b,y){c.fromBufferAttribute(n,D),d.fromBufferAttribute(n,b),h.fromBufferAttribute(n,y),p.fromBufferAttribute(s,D),u.fromBufferAttribute(s,b),g.fromBufferAttribute(s,y),d.sub(c),h.sub(c),u.sub(p),g.sub(p);const I=1/(u.x*g.y-g.x*u.y);isFinite(I)&&(_.copy(d).multiplyScalar(g.y).addScaledVector(h,-u.y).multiplyScalar(I),m.copy(h).multiplyScalar(u.x).addScaledVector(d,-g.x).multiplyScalar(I),o[D].add(_),o[b].add(_),o[y].add(_),l[D].add(m),l[b].add(m),l[y].add(m))}let E=this.groups;E.length===0&&(E=[{start:0,count:e.count}]);for(let D=0,b=E.length;D<b;++D){const y=E[D],I=y.start,W=y.count;for(let H=I,$=I+W;H<$;H+=3)f(e.getX(H+0),e.getX(H+1),e.getX(H+2))}const M=new F,S=new F,A=new F,w=new F;function C(D){A.fromBufferAttribute(r,D),w.copy(A);const b=o[D];M.copy(b),M.sub(A.multiplyScalar(A.dot(b))).normalize(),S.crossVectors(w,b);const I=S.dot(l[D])<0?-1:1;a.setXYZW(D,M.x,M.y,M.z,I)}for(let D=0,b=E.length;D<b;++D){const y=E[D],I=y.start,W=y.count;for(let H=I,$=I+W;H<$;H+=3)C(e.getX(H+0)),C(e.getX(H+1)),C(e.getX(H+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Jt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let p=0,u=n.count;p<u;p++)n.setXYZ(p,0,0,0);const r=new F,s=new F,a=new F,o=new F,l=new F,c=new F,d=new F,h=new F;if(e)for(let p=0,u=e.count;p<u;p+=3){const g=e.getX(p+0),_=e.getX(p+1),m=e.getX(p+2);r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,_),a.fromBufferAttribute(t,m),d.subVectors(a,s),h.subVectors(r,s),d.cross(h),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,m),o.add(d),l.add(d),c.add(d),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let p=0,u=t.count;p<u;p+=3)r.fromBufferAttribute(t,p+0),s.fromBufferAttribute(t,p+1),a.fromBufferAttribute(t,p+2),d.subVectors(a,s),h.subVectors(r,s),d.cross(h),n.setXYZ(p+0,d.x,d.y,d.z),n.setXYZ(p+1,d.x,d.y,d.z),n.setXYZ(p+2,d.x,d.y,d.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)_t.fromBufferAttribute(e,t),_t.normalize(),e.setXYZ(t,_t.x,_t.y,_t.z)}toNonIndexed(){function e(o,l){const c=o.array,d=o.itemSize,h=o.normalized,p=new c.constructor(l.length*d);let u=0,g=0;for(let _=0,m=l.length;_<m;_++){o.isInterleavedBufferAttribute?u=l[_]*o.data.stride+o.offset:u=l[_]*d;for(let f=0;f<d;f++)p[g++]=c[u++]}return new Jt(p,d,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Lt,n=this.index.array,r=this.attributes;for(const o in r){const l=r[o],c=e(l,n);t.setAttribute(o,c)}const s=this.morphAttributes;for(const o in s){const l=[],c=s[o];for(let d=0,h=c.length;d<h;d++){const p=c[d],u=e(p,n);l.push(u)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const c=n[l];e.data.attributes[l]=c.toJSON(e.data)}const r={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],d=[];for(let h=0,p=c.length;h<p;h++){const u=c[h];d.push(u.toJSON(e.data))}d.length>0&&(r[l]=d,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone(t));const r=e.attributes;for(const c in r){const d=r[c];this.setAttribute(c,d.clone(t))}const s=e.morphAttributes;for(const c in s){const d=[],h=s[c];for(let p=0,u=h.length;p<u;p++)d.push(h[p].clone(t));this.morphAttributes[c]=d}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let c=0,d=a.length;c<d;c++){const h=a[c];this.addGroup(h.start,h.count,h.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const kl=new rt,$n=new wl,Dr=new wr,zl=new F,Ur=new F,Nr=new F,Fr=new F,La=new F,Or=new F,Hl=new F,Br=new F;class xt extends gt{constructor(e=new Lt,t=new Ti){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){const n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);const o=this.morphTargetInfluences;if(s&&o){Or.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const d=o[l],h=s[l];d!==0&&(La.fromBufferAttribute(h,e),a?Or.addScaledVector(La,d):Or.addScaledVector(La.sub(t),d))}t.add(Or)}return t}raycast(e,t){const n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Dr.copy(n.boundingSphere),Dr.applyMatrix4(s),$n.copy(e.ray).recast(e.near),!(Dr.containsPoint($n.origin)===!1&&($n.intersectSphere(Dr,zl)===null||$n.origin.distanceToSquared(zl)>(e.far-e.near)**2))&&(kl.copy(s).invert(),$n.copy(e.ray).applyMatrix4(kl),!(n.boundingBox!==null&&$n.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,$n)))}_computeIntersections(e,t,n){let r;const s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,d=s.attributes.uv1,h=s.attributes.normal,p=s.groups,u=s.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,_=p.length;g<_;g++){const m=p[g],f=a[m.materialIndex],E=Math.max(m.start,u.start),M=Math.min(o.count,Math.min(m.start+m.count,u.start+u.count));for(let S=E,A=M;S<A;S+=3){const w=o.getX(S),C=o.getX(S+1),D=o.getX(S+2);r=kr(this,f,e,n,c,d,h,w,C,D),r&&(r.faceIndex=Math.floor(S/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{const g=Math.max(0,u.start),_=Math.min(o.count,u.start+u.count);for(let m=g,f=_;m<f;m+=3){const E=o.getX(m),M=o.getX(m+1),S=o.getX(m+2);r=kr(this,a,e,n,c,d,h,E,M,S),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,_=p.length;g<_;g++){const m=p[g],f=a[m.materialIndex],E=Math.max(m.start,u.start),M=Math.min(l.count,Math.min(m.start+m.count,u.start+u.count));for(let S=E,A=M;S<A;S+=3){const w=S,C=S+1,D=S+2;r=kr(this,f,e,n,c,d,h,w,C,D),r&&(r.faceIndex=Math.floor(S/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{const g=Math.max(0,u.start),_=Math.min(l.count,u.start+u.count);for(let m=g,f=_;m<f;m+=3){const E=m,M=m+1,S=m+2;r=kr(this,a,e,n,c,d,h,E,M,S),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}}function Nu(i,e,t,n,r,s,a,o){let l;if(e.side===At?l=n.intersectTriangle(a,s,r,!0,o):l=n.intersectTriangle(r,s,a,e.side===Sn,o),l===null)return null;Br.copy(o),Br.applyMatrix4(i.matrixWorld);const c=t.ray.origin.distanceTo(Br);return c<t.near||c>t.far?null:{distance:c,point:Br.clone(),object:i}}function kr(i,e,t,n,r,s,a,o,l,c){i.getVertexPosition(o,Ur),i.getVertexPosition(l,Nr),i.getVertexPosition(c,Fr);const d=Nu(i,e,t,n,Ur,Nr,Fr,Hl);if(d){const h=new F;Zt.getBarycoord(Hl,Ur,Nr,Fr,h),r&&(d.uv=Zt.getInterpolatedAttribute(r,o,l,c,h,new We)),s&&(d.uv1=Zt.getInterpolatedAttribute(s,o,l,c,h,new We)),a&&(d.normal=Zt.getInterpolatedAttribute(a,o,l,c,h,new F),d.normal.dot(n.direction)>0&&d.normal.multiplyScalar(-1));const p={a:o,b:l,c,normal:new F,materialIndex:0};Zt.getNormal(Ur,Nr,Fr,p.normal),d.face=p,d.barycoord=h}return d}class tr extends Lt{constructor(e=1,t=1,n=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:a};const o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);const l=[],c=[],d=[],h=[];let p=0,u=0;g("z","y","x",-1,-1,n,t,e,a,s,0),g("z","y","x",1,-1,n,t,-e,a,s,1),g("x","z","y",1,1,e,n,t,r,a,2),g("x","z","y",1,-1,e,n,-t,r,a,3),g("x","y","z",1,-1,e,t,n,r,s,4),g("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(l),this.setAttribute("position",new ft(c,3)),this.setAttribute("normal",new ft(d,3)),this.setAttribute("uv",new ft(h,2));function g(_,m,f,E,M,S,A,w,C,D,b){const y=S/C,I=A/D,W=S/2,H=A/2,$=w/2,J=C+1,N=D+1;let Q=0,V=0;const ie=new F;for(let he=0;he<N;he++){const Se=he*I-H;for(let Fe=0;Fe<J;Fe++){const Qe=Fe*y-W;ie[_]=Qe*E,ie[m]=Se*M,ie[f]=$,c.push(ie.x,ie.y,ie.z),ie[_]=0,ie[m]=0,ie[f]=w>0?1:-1,d.push(ie.x,ie.y,ie.z),h.push(Fe/C),h.push(1-he/D),Q+=1}}for(let he=0;he<D;he++)for(let Se=0;Se<C;Se++){const Fe=p+Se+J*he,Qe=p+Se+J*(he+1),j=p+(Se+1)+J*(he+1),re=p+(Se+1)+J*he;l.push(Fe,Qe,re),l.push(Qe,j,re),V+=6}o.addGroup(u,V,b),u+=V,p+=Q}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new tr(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Ai(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const r=i[t][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone():Array.isArray(r)?e[t][n]=r.slice():e[t][n]=r}}return e}function Tt(i){const e={};for(let t=0;t<i.length;t++){const n=Ai(i[t]);for(const r in n)e[r]=n[r]}return e}function Fu(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Gl(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Xe.workingColorSpace}const Ou={clone:Ai,merge:Tt};var Bu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ku=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Pn extends Ei{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Bu,this.fragmentShader=ku,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ai(e.uniforms),this.uniformsGroups=Fu(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class Vl extends gt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new rt,this.projectionMatrix=new rt,this.projectionMatrixInverse=new rt,this.coordinateSystem=un}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Ln=new F,Wl=new We,Xl=new We;class Bt extends Vl{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=ua*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(da*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ua*2*Math.atan(Math.tan(da*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ln.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ln.x,Ln.y).multiplyScalar(-e/Ln.z),Ln.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ln.x,Ln.y).multiplyScalar(-e/Ln.z)}getViewSize(e,t){return this.getViewBounds(e,Wl,Xl),t.subVectors(Xl,Wl)}setViewOffset(e,t,n,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(da*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*r/l,t-=a.offsetY*n/c,r*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Ri=-90,Ci=1;class zu extends gt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new Bt(Ri,Ci,e,t);r.layers=this.layers,this.add(r);const s=new Bt(Ri,Ci,e,t);s.layers=this.layers,this.add(s);const a=new Bt(Ri,Ci,e,t);a.layers=this.layers,this.add(a);const o=new Bt(Ri,Ci,e,t);o.layers=this.layers,this.add(o);const l=new Bt(Ri,Ci,e,t);l.layers=this.layers,this.add(l);const c=new Bt(Ri,Ci,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,r,s,a,o,l]=t;for(const c of t)this.remove(c);if(e===un)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Mr)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,a,o,l,c,d]=this.children,h=e.getRenderTarget(),p=e.getActiveCubeFace(),u=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,r),e.render(t,s),e.setRenderTarget(n,1,r),e.render(t,a),e.setRenderTarget(n,2,r),e.render(t,o),e.setRenderTarget(n,3,r),e.render(t,l),e.setRenderTarget(n,4,r),e.render(t,c),n.texture.generateMipmaps=_,e.setRenderTarget(n,5,r),e.render(t,d),e.setRenderTarget(h,p,u),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class $l extends Mt{constructor(e,t,n,r,s,a,o,l,c,d){e=e!==void 0?e:[],t=t!==void 0?t:ai,super(e,t,n,r,s,a,o,l,c,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Hu extends Vn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new $l(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:$t}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new tr(5,5,5),s=new Pn({name:"CubemapFromEquirect",uniforms:Ai(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:At,blending:Mn});s.uniforms.tEquirect.value=t;const a=new xt(r,s),o=t.minFilter;return t.minFilter===En&&(t.minFilter=$t),new zu(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,r){const s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,r);e.setRenderTarget(s)}}class Dn extends gt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Gu={type:"move"};class Da{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Dn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Dn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Dn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(const _ of e.hand.values()){const m=t.getJointPose(_,n),f=this._getHandJoint(c,_);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}const d=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],p=d.position.distanceTo(h.position),u=.02,g=.005;c.inputState.pinching&&p>u+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&p<=u-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Gu)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new Dn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}class Ua{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ne(e),this.density=t}clone(){return new Ua(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Vu extends gt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new nn,this.environmentIntensity=1,this.environmentRotation=new nn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}const Na=new F,Wu=new F,Xu=new Pe;class qn{constructor(e=new F(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const r=Na.subVectors(n,t).cross(Wu.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(Na),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||Xu.getNormalMatrix(e),r=this.coplanarPoint(Na).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Yn=new wr,zr=new F;class Fa{constructor(e=new qn,t=new qn,n=new qn,r=new qn,s=new qn,a=new qn){this.planes=[e,t,n,r,s,a]}set(e,t,n,r,s,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=un){const n=this.planes,r=e.elements,s=r[0],a=r[1],o=r[2],l=r[3],c=r[4],d=r[5],h=r[6],p=r[7],u=r[8],g=r[9],_=r[10],m=r[11],f=r[12],E=r[13],M=r[14],S=r[15];if(n[0].setComponents(l-s,p-c,m-u,S-f).normalize(),n[1].setComponents(l+s,p+c,m+u,S+f).normalize(),n[2].setComponents(l+a,p+d,m+g,S+E).normalize(),n[3].setComponents(l-a,p-d,m-g,S-E).normalize(),n[4].setComponents(l-o,p-h,m-_,S-M).normalize(),t===un)n[5].setComponents(l+o,p+h,m+_,S+M).normalize();else if(t===Mr)n[5].setComponents(o,h,_,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Yn.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Yn.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Yn)}intersectsSprite(e){return Yn.center.set(0,0,0),Yn.radius=.7071067811865476,Yn.applyMatrix4(e.matrixWorld),this.intersectsSphere(Yn)}intersectsSphere(e){const t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const r=t[n];if(zr.x=r.normal.x>0?e.max.x:e.min.x,zr.y=r.normal.y>0?e.max.y:e.min.y,zr.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(zr)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class ql extends Ei{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ne(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Yl=new rt,Oa=new wl,Hr=new wr,Gr=new F;class $u extends gt{constructor(e=new Lt,t=new ql){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Hr.copy(n.boundingSphere),Hr.applyMatrix4(r),Hr.radius+=s,e.ray.intersectsSphere(Hr)===!1)return;Yl.copy(r).invert(),Oa.copy(e.ray).applyMatrix4(Yl);const o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,h=n.attributes.position;if(c!==null){const p=Math.max(0,a.start),u=Math.min(c.count,a.start+a.count);for(let g=p,_=u;g<_;g++){const m=c.getX(g);Gr.fromBufferAttribute(h,m),jl(Gr,m,l,r,e,t,this)}}else{const p=Math.max(0,a.start),u=Math.min(h.count,a.start+a.count);for(let g=p,_=u;g<_;g++)Gr.fromBufferAttribute(h,g),jl(Gr,g,l,r,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function jl(i,e,t,n,r,s,a){const o=Oa.distanceSqToPoint(i);if(o<t){const l=new F;Oa.closestPointToPoint(i,l),l.applyMatrix4(n);const c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;s.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}class Kl extends Mt{constructor(e,t,n,r,s,a,o,l,c){super(e,t,n,r,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Zl extends Mt{constructor(e,t,n,r,s,a,o,l,c,d=ci){if(d!==ci&&d!==di)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&d===ci&&(n=Hn),n===void 0&&d===di&&(n=li),super(null,r,s,a,o,l,d,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:Xt,this.minFilter=l!==void 0?l:Xt,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new pa(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class Vr extends Lt{constructor(e=1,t=1,n=1,r=32,s=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};const c=this;r=Math.floor(r),s=Math.floor(s);const d=[],h=[],p=[],u=[];let g=0;const _=[],m=n/2;let f=0;E(),a===!1&&(e>0&&M(!0),t>0&&M(!1)),this.setIndex(d),this.setAttribute("position",new ft(h,3)),this.setAttribute("normal",new ft(p,3)),this.setAttribute("uv",new ft(u,2));function E(){const S=new F,A=new F;let w=0;const C=(t-e)/n;for(let D=0;D<=s;D++){const b=[],y=D/s,I=y*(t-e)+e;for(let W=0;W<=r;W++){const H=W/r,$=H*l+o,J=Math.sin($),N=Math.cos($);A.x=I*J,A.y=-y*n+m,A.z=I*N,h.push(A.x,A.y,A.z),S.set(J,C,N).normalize(),p.push(S.x,S.y,S.z),u.push(H,1-y),b.push(g++)}_.push(b)}for(let D=0;D<r;D++)for(let b=0;b<s;b++){const y=_[b][D],I=_[b+1][D],W=_[b+1][D+1],H=_[b][D+1];(e>0||b!==0)&&(d.push(y,I,H),w+=3),(t>0||b!==s-1)&&(d.push(I,W,H),w+=3)}c.addGroup(f,w,0),f+=w}function M(S){const A=g,w=new We,C=new F;let D=0;const b=S===!0?e:t,y=S===!0?1:-1;for(let W=1;W<=r;W++)h.push(0,m*y,0),p.push(0,y,0),u.push(.5,.5),g++;const I=g;for(let W=0;W<=r;W++){const $=W/r*l+o,J=Math.cos($),N=Math.sin($);C.x=b*N,C.y=m*y,C.z=b*J,h.push(C.x,C.y,C.z),p.push(0,y,0),w.x=J*.5+.5,w.y=N*.5*y+.5,u.push(w.x,w.y),g++}for(let W=0;W<r;W++){const H=A+W,$=I+W;S===!0?d.push($,$+1,H):d.push($+1,$,H),D+=3}c.addGroup(f,D,S===!0?1:2),f+=D}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Vr(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Ii extends Lt{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};const s=e/2,a=t/2,o=Math.floor(n),l=Math.floor(r),c=o+1,d=l+1,h=e/o,p=t/l,u=[],g=[],_=[],m=[];for(let f=0;f<d;f++){const E=f*p-a;for(let M=0;M<c;M++){const S=M*h-s;g.push(S,-E,0),_.push(0,0,1),m.push(M/o),m.push(1-f/l)}}for(let f=0;f<l;f++)for(let E=0;E<o;E++){const M=E+c*f,S=E+c*(f+1),A=E+1+c*(f+1),w=E+1+c*f;u.push(M,S,w),u.push(S,A,w)}this.setIndex(u),this.setAttribute("position",new ft(g,3)),this.setAttribute("normal",new ft(_,3)),this.setAttribute("uv",new ft(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ii(e.width,e.height,e.widthSegments,e.heightSegments)}}class Ba extends Lt{constructor(e=.5,t=1,n=32,r=1,s=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:s,thetaLength:a},n=Math.max(3,n),r=Math.max(1,r);const o=[],l=[],c=[],d=[];let h=e;const p=(t-e)/r,u=new F,g=new We;for(let _=0;_<=r;_++){for(let m=0;m<=n;m++){const f=s+m/n*a;u.x=h*Math.cos(f),u.y=h*Math.sin(f),l.push(u.x,u.y,u.z),c.push(0,0,1),g.x=(u.x/t+1)/2,g.y=(u.y/t+1)/2,d.push(g.x,g.y)}h+=p}for(let _=0;_<r;_++){const m=_*(n+1);for(let f=0;f<n;f++){const E=f+m,M=E,S=E+n+1,A=E+n+2,w=E+1;o.push(M,S,w),o.push(S,A,w)}}this.setIndex(o),this.setAttribute("position",new ft(l,3)),this.setAttribute("normal",new ft(c,3)),this.setAttribute("uv",new ft(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ba(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class Wr extends Lt{constructor(e=1,t=32,n=16,r=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:s,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const l=Math.min(a+o,Math.PI);let c=0;const d=[],h=new F,p=new F,u=[],g=[],_=[],m=[];for(let f=0;f<=n;f++){const E=[],M=f/n;let S=0;f===0&&a===0?S=.5/t:f===n&&l===Math.PI&&(S=-.5/t);for(let A=0;A<=t;A++){const w=A/t;h.x=-e*Math.cos(r+w*s)*Math.sin(a+M*o),h.y=e*Math.cos(a+M*o),h.z=e*Math.sin(r+w*s)*Math.sin(a+M*o),g.push(h.x,h.y,h.z),p.copy(h).normalize(),_.push(p.x,p.y,p.z),m.push(w+S,1-M),E.push(c++)}d.push(E)}for(let f=0;f<n;f++)for(let E=0;E<t;E++){const M=d[f][E+1],S=d[f][E],A=d[f+1][E],w=d[f+1][E+1];(f!==0||a>0)&&u.push(M,S,w),(f!==n-1||l<Math.PI)&&u.push(S,A,w)}this.setIndex(u),this.setAttribute("position",new ft(g,3)),this.setAttribute("normal",new ft(_,3)),this.setAttribute("uv",new ft(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Wr(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class ka extends Lt{constructor(e=1,t=.4,n=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:s},n=Math.floor(n),r=Math.floor(r);const a=[],o=[],l=[],c=[],d=new F,h=new F,p=new F;for(let u=0;u<=n;u++)for(let g=0;g<=r;g++){const _=g/r*s,m=u/n*Math.PI*2;h.x=(e+t*Math.cos(m))*Math.cos(_),h.y=(e+t*Math.cos(m))*Math.sin(_),h.z=t*Math.sin(m),o.push(h.x,h.y,h.z),d.x=e*Math.cos(_),d.y=e*Math.sin(_),p.subVectors(h,d).normalize(),l.push(p.x,p.y,p.z),c.push(g/r),c.push(u/n)}for(let u=1;u<=n;u++)for(let g=1;g<=r;g++){const _=(r+1)*u+g-1,m=(r+1)*(u-1)+g-1,f=(r+1)*(u-1)+g,E=(r+1)*u+g;a.push(_,m,E),a.push(m,f,E)}this.setIndex(a),this.setAttribute("position",new ft(o,3)),this.setAttribute("normal",new ft(l,3)),this.setAttribute("uv",new ft(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ka(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class Xr extends Ei{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ne(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ne(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ml,this.normalScale=new We(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new nn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class qu extends Ei{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ru,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Yu extends Ei{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const Jl={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};class ju{constructor(e,t,n){const r=this;let s=!1,a=0,o=0,l;const c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(d){o++,s===!1&&r.onStart!==void 0&&r.onStart(d,a,o),s=!0},this.itemEnd=function(d){a++,r.onProgress!==void 0&&r.onProgress(d,a,o),a===o&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(d){r.onError!==void 0&&r.onError(d)},this.resolveURL=function(d){return l?l(d):d},this.setURLModifier=function(d){return l=d,this},this.addHandler=function(d,h){return c.push(d,h),this},this.removeHandler=function(d){const h=c.indexOf(d);return h!==-1&&c.splice(h,2),this},this.getHandler=function(d){for(let h=0,p=c.length;h<p;h+=2){const u=c[h],g=c[h+1];if(u.global&&(u.lastIndex=0),u.test(d))return g}return null}}}const Ku=new ju;class za{constructor(e){this.manager=e!==void 0?e:Ku,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const n=this;return new Promise(function(r,s){n.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}}za.DEFAULT_MATERIAL_NAME="__DEFAULT";class Zu extends za{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=this,a=Jl.get(e);if(a!==void 0)return s.manager.itemStart(e),setTimeout(function(){t&&t(a),s.manager.itemEnd(e)},0),a;const o=Yi("img");function l(){d(),Jl.add(e,this),t&&t(this),s.manager.itemEnd(e)}function c(h){d(),r&&r(h),s.manager.itemError(e),s.manager.itemEnd(e)}function d(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),s.manager.itemStart(e),o.src=e,o}}class Ql extends za{constructor(e){super(e)}load(e,t,n,r){const s=new Mt,a=new Zu(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){s.image=o,s.needsUpdate=!0,t!==void 0&&t(s)},n,r),s}}class ec extends gt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ne(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class Ju extends ec{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(gt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ne(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const Ha=new rt,tc=new F,nc=new F;class Qu{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new We(512,512),this.map=null,this.mapPass=null,this.matrix=new rt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Fa,this._frameExtents=new We(1,1),this._viewportCount=1,this._viewports=[new at(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;tc.setFromMatrixPosition(e.matrixWorld),t.position.copy(tc),nc.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(nc),t.updateMatrixWorld(),Ha.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ha),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ha)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class ic extends Vl{constructor(e=-1,t=1,n=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=n-e,a=n+e,o=r+t,l=r-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=d*this.view.offsetY,l=o-d*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class eh extends Qu{constructor(){super(new ic(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class rc extends ec{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(gt.DEFAULT_UP),this.updateMatrix(),this.target=new gt,this.shadow=new eh}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class th extends Bt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e,this.index=0}}function sc(i,e,t,n){const r=nh(n);switch(t){case ll:return i*e;case dl:return i*e;case ul:return i*e*2;case hl:return i*e/r.components*r.byteLength;case Ns:return i*e/r.components*r.byteLength;case fl:return i*e*2/r.components*r.byteLength;case Fs:return i*e*2/r.components*r.byteLength;case cl:return i*e*3/r.components*r.byteLength;case qt:return i*e*4/r.components*r.byteLength;case Os:return i*e*4/r.components*r.byteLength;case gr:case _r:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case xr:case vr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ks:case Hs:return Math.max(i,16)*Math.max(e,8)/4;case Bs:case zs:return Math.max(i,8)*Math.max(e,8)/2;case Gs:case Vs:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ws:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Xs:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case $s:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case qs:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Ys:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case js:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Ks:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Zs:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Js:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Qs:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case ea:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case ta:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case na:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case ia:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case ra:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case yr:case sa:case aa:return Math.ceil(i/4)*Math.ceil(e/4)*16;case pl:case oa:return Math.ceil(i/4)*Math.ceil(e/4)*8;case la:case ca:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function nh(i){switch(i){case cn:case sl:return{byteLength:1,components:1};case Wi:case al:case Xi:return{byteLength:2,components:1};case Ds:case Us:return{byteLength:2,components:4};case Hn:case Ls:case dn:return{byteLength:4,components:1};case ol:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:_s}})),typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=_s);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function ac(){let i=null,e=!1,t=null,n=null;function r(s,a){t(s,a),n=i.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function ih(i){const e=new WeakMap;function t(o,l){const c=o.array,d=o.usage,h=c.byteLength,p=i.createBuffer();i.bindBuffer(l,p),i.bufferData(l,c,d),o.onUploadCallback();let u;if(c instanceof Float32Array)u=i.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?u=i.HALF_FLOAT:u=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)u=i.SHORT;else if(c instanceof Uint32Array)u=i.UNSIGNED_INT;else if(c instanceof Int32Array)u=i.INT;else if(c instanceof Int8Array)u=i.BYTE;else if(c instanceof Uint8Array)u=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)u=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:p,type:u,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:h}}function n(o,l,c){const d=l.array,h=l.updateRanges;if(i.bindBuffer(c,o),h.length===0)i.bufferSubData(c,0,d);else{h.sort((u,g)=>u.start-g.start);let p=0;for(let u=1;u<h.length;u++){const g=h[p],_=h[u];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++p,h[p]=_)}h.length=p+1;for(let u=0,g=h.length;u<g;u++){const _=h[u];i.bufferSubData(c,_.start*d.BYTES_PER_ELEMENT,d,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const d=e.get(o);(!d||d.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:r,remove:s,update:a}}var rh=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,sh=`#ifdef USE_ALPHAHASH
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
#endif`,ah=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,oh=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,lh=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ch=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,dh=`#ifdef USE_AOMAP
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
#endif`,uh=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,hh=`#ifdef USE_BATCHING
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
#endif`,fh=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ph=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,mh=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,gh=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,_h=`#ifdef USE_IRIDESCENCE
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
#endif`,xh=`#ifdef USE_BUMPMAP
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
#endif`,vh=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,yh=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Sh=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Mh=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,bh=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Eh=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Th=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,wh=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Ah=`#define PI 3.141592653589793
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
} // validated`,Rh=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Ch=`vec3 transformedNormal = objectNormal;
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
#endif`,Ih=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ph=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Lh=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Dh=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Uh="gl_FragColor = linearToOutputTexel( gl_FragColor );",Nh=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Fh=`#ifdef USE_ENVMAP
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
#endif`,Oh=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Bh=`#ifdef USE_ENVMAP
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
#endif`,kh=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,zh=`#ifdef USE_ENVMAP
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
#endif`,Hh=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Gh=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Vh=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Wh=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Xh=`#ifdef USE_GRADIENTMAP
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
}`,$h=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,qh=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Yh=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,jh=`uniform bool receiveShadow;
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
#endif`,Kh=`#ifdef USE_ENVMAP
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
#endif`,Zh=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Jh=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Qh=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ef=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,tf=`PhysicalMaterial material;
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
#endif`,nf=`struct PhysicalMaterial {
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
}`,rf=`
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
#endif`,sf=`#if defined( RE_IndirectDiffuse )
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
#endif`,af=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,of=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,lf=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,cf=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,df=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,uf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,hf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ff=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,pf=`#if defined( USE_POINTS_UV )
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
#endif`,mf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,gf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,_f=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,xf=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,vf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,yf=`#ifdef USE_MORPHTARGETS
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
#endif`,Sf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Mf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,bf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Ef=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Tf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,wf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Af=`#ifdef USE_NORMALMAP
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
#endif`,Rf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Cf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,If=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Pf=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Lf=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Df=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Uf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Nf=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ff=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Of=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Bf=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,kf=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,zf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Hf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Gf=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Vf=`float getShadowMask() {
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
}`,Wf=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Xf=`#ifdef USE_SKINNING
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
#endif`,$f=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,qf=`#ifdef USE_SKINNING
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
#endif`,Yf=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,jf=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Kf=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Zf=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Jf=`#ifdef USE_TRANSMISSION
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
#endif`,Qf=`#ifdef USE_TRANSMISSION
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
#endif`,ep=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,tp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,np=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ip=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const De={alphahash_fragment:rh,alphahash_pars_fragment:sh,alphamap_fragment:ah,alphamap_pars_fragment:oh,alphatest_fragment:lh,alphatest_pars_fragment:ch,aomap_fragment:dh,aomap_pars_fragment:uh,batching_pars_vertex:hh,batching_vertex:fh,begin_vertex:ph,beginnormal_vertex:mh,bsdfs:gh,iridescence_fragment:_h,bumpmap_pars_fragment:xh,clipping_planes_fragment:vh,clipping_planes_pars_fragment:yh,clipping_planes_pars_vertex:Sh,clipping_planes_vertex:Mh,color_fragment:bh,color_pars_fragment:Eh,color_pars_vertex:Th,color_vertex:wh,common:Ah,cube_uv_reflection_fragment:Rh,defaultnormal_vertex:Ch,displacementmap_pars_vertex:Ih,displacementmap_vertex:Ph,emissivemap_fragment:Lh,emissivemap_pars_fragment:Dh,colorspace_fragment:Uh,colorspace_pars_fragment:Nh,envmap_fragment:Fh,envmap_common_pars_fragment:Oh,envmap_pars_fragment:Bh,envmap_pars_vertex:kh,envmap_physical_pars_fragment:Kh,envmap_vertex:zh,fog_vertex:Hh,fog_pars_vertex:Gh,fog_fragment:Vh,fog_pars_fragment:Wh,gradientmap_pars_fragment:Xh,lightmap_pars_fragment:$h,lights_lambert_fragment:qh,lights_lambert_pars_fragment:Yh,lights_pars_begin:jh,lights_toon_fragment:Zh,lights_toon_pars_fragment:Jh,lights_phong_fragment:Qh,lights_phong_pars_fragment:ef,lights_physical_fragment:tf,lights_physical_pars_fragment:nf,lights_fragment_begin:rf,lights_fragment_maps:sf,lights_fragment_end:af,logdepthbuf_fragment:of,logdepthbuf_pars_fragment:lf,logdepthbuf_pars_vertex:cf,logdepthbuf_vertex:df,map_fragment:uf,map_pars_fragment:hf,map_particle_fragment:ff,map_particle_pars_fragment:pf,metalnessmap_fragment:mf,metalnessmap_pars_fragment:gf,morphinstance_vertex:_f,morphcolor_vertex:xf,morphnormal_vertex:vf,morphtarget_pars_vertex:yf,morphtarget_vertex:Sf,normal_fragment_begin:Mf,normal_fragment_maps:bf,normal_pars_fragment:Ef,normal_pars_vertex:Tf,normal_vertex:wf,normalmap_pars_fragment:Af,clearcoat_normal_fragment_begin:Rf,clearcoat_normal_fragment_maps:Cf,clearcoat_pars_fragment:If,iridescence_pars_fragment:Pf,opaque_fragment:Lf,packing:Df,premultiplied_alpha_fragment:Uf,project_vertex:Nf,dithering_fragment:Ff,dithering_pars_fragment:Of,roughnessmap_fragment:Bf,roughnessmap_pars_fragment:kf,shadowmap_pars_fragment:zf,shadowmap_pars_vertex:Hf,shadowmap_vertex:Gf,shadowmask_pars_fragment:Vf,skinbase_vertex:Wf,skinning_pars_vertex:Xf,skinning_vertex:$f,skinnormal_vertex:qf,specularmap_fragment:Yf,specularmap_pars_fragment:jf,tonemapping_fragment:Kf,tonemapping_pars_fragment:Zf,transmission_fragment:Jf,transmission_pars_fragment:Qf,uv_pars_fragment:ep,uv_pars_vertex:tp,uv_vertex:np,worldpos_vertex:ip,background_vert:`varying vec2 vUv;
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
}`},se={common:{diffuse:{value:new Ne(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Pe},alphaMap:{value:null},alphaMapTransform:{value:new Pe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Pe}},envmap:{envMap:{value:null},envMapRotation:{value:new Pe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Pe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Pe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Pe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Pe},normalScale:{value:new We(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Pe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Pe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Pe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Pe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ne(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ne(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Pe},alphaTest:{value:0},uvTransform:{value:new Pe}},sprite:{diffuse:{value:new Ne(16777215)},opacity:{value:1},center:{value:new We(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Pe},alphaMap:{value:null},alphaMapTransform:{value:new Pe},alphaTest:{value:0}}},rn={basic:{uniforms:Tt([se.common,se.specularmap,se.envmap,se.aomap,se.lightmap,se.fog]),vertexShader:De.meshbasic_vert,fragmentShader:De.meshbasic_frag},lambert:{uniforms:Tt([se.common,se.specularmap,se.envmap,se.aomap,se.lightmap,se.emissivemap,se.bumpmap,se.normalmap,se.displacementmap,se.fog,se.lights,{emissive:{value:new Ne(0)}}]),vertexShader:De.meshlambert_vert,fragmentShader:De.meshlambert_frag},phong:{uniforms:Tt([se.common,se.specularmap,se.envmap,se.aomap,se.lightmap,se.emissivemap,se.bumpmap,se.normalmap,se.displacementmap,se.fog,se.lights,{emissive:{value:new Ne(0)},specular:{value:new Ne(1118481)},shininess:{value:30}}]),vertexShader:De.meshphong_vert,fragmentShader:De.meshphong_frag},standard:{uniforms:Tt([se.common,se.envmap,se.aomap,se.lightmap,se.emissivemap,se.bumpmap,se.normalmap,se.displacementmap,se.roughnessmap,se.metalnessmap,se.fog,se.lights,{emissive:{value:new Ne(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:De.meshphysical_vert,fragmentShader:De.meshphysical_frag},toon:{uniforms:Tt([se.common,se.aomap,se.lightmap,se.emissivemap,se.bumpmap,se.normalmap,se.displacementmap,se.gradientmap,se.fog,se.lights,{emissive:{value:new Ne(0)}}]),vertexShader:De.meshtoon_vert,fragmentShader:De.meshtoon_frag},matcap:{uniforms:Tt([se.common,se.bumpmap,se.normalmap,se.displacementmap,se.fog,{matcap:{value:null}}]),vertexShader:De.meshmatcap_vert,fragmentShader:De.meshmatcap_frag},points:{uniforms:Tt([se.points,se.fog]),vertexShader:De.points_vert,fragmentShader:De.points_frag},dashed:{uniforms:Tt([se.common,se.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:De.linedashed_vert,fragmentShader:De.linedashed_frag},depth:{uniforms:Tt([se.common,se.displacementmap]),vertexShader:De.depth_vert,fragmentShader:De.depth_frag},normal:{uniforms:Tt([se.common,se.bumpmap,se.normalmap,se.displacementmap,{opacity:{value:1}}]),vertexShader:De.meshnormal_vert,fragmentShader:De.meshnormal_frag},sprite:{uniforms:Tt([se.sprite,se.fog]),vertexShader:De.sprite_vert,fragmentShader:De.sprite_frag},background:{uniforms:{uvTransform:{value:new Pe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:De.background_vert,fragmentShader:De.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Pe}},vertexShader:De.backgroundCube_vert,fragmentShader:De.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:De.cube_vert,fragmentShader:De.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:De.equirect_vert,fragmentShader:De.equirect_frag},distanceRGBA:{uniforms:Tt([se.common,se.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:De.distanceRGBA_vert,fragmentShader:De.distanceRGBA_frag},shadow:{uniforms:Tt([se.lights,se.fog,{color:{value:new Ne(0)},opacity:{value:1}}]),vertexShader:De.shadow_vert,fragmentShader:De.shadow_frag}};rn.physical={uniforms:Tt([rn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Pe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Pe},clearcoatNormalScale:{value:new We(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Pe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Pe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Pe},sheen:{value:0},sheenColor:{value:new Ne(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Pe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Pe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Pe},transmissionSamplerSize:{value:new We},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Pe},attenuationDistance:{value:0},attenuationColor:{value:new Ne(0)},specularColor:{value:new Ne(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Pe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Pe},anisotropyVector:{value:new We},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Pe}}]),vertexShader:De.meshphysical_vert,fragmentShader:De.meshphysical_frag};const $r={r:0,b:0,g:0},jn=new nn,rp=new rt;function sp(i,e,t,n,r,s,a){const o=new Ne(0);let l=s===!0?0:1,c,d,h=null,p=0,u=null;function g(M){let S=M.isScene===!0?M.background:null;return S&&S.isTexture&&(S=(M.backgroundBlurriness>0?t:e).get(S)),S}function _(M){let S=!1;const A=g(M);A===null?f(o,l):A&&A.isColor&&(f(A,1),S=!0);const w=i.xr.getEnvironmentBlendMode();w==="additive"?n.buffers.color.setClear(0,0,0,1,a):w==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||S)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(M,S){const A=g(S);A&&(A.isCubeTexture||A.mapping===pr)?(d===void 0&&(d=new xt(new tr(1,1,1),new Pn({name:"BackgroundCubeMaterial",uniforms:Ai(rn.backgroundCube.uniforms),vertexShader:rn.backgroundCube.vertexShader,fragmentShader:rn.backgroundCube.fragmentShader,side:At,depthTest:!1,depthWrite:!1,fog:!1})),d.geometry.deleteAttribute("normal"),d.geometry.deleteAttribute("uv"),d.onBeforeRender=function(w,C,D){this.matrixWorld.copyPosition(D.matrixWorld)},Object.defineProperty(d.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(d)),jn.copy(S.backgroundRotation),jn.x*=-1,jn.y*=-1,jn.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(jn.y*=-1,jn.z*=-1),d.material.uniforms.envMap.value=A,d.material.uniforms.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,d.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,d.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,d.material.uniforms.backgroundRotation.value.setFromMatrix4(rp.makeRotationFromEuler(jn)),d.material.toneMapped=Xe.getTransfer(A.colorSpace)!==Je,(h!==A||p!==A.version||u!==i.toneMapping)&&(d.material.needsUpdate=!0,h=A,p=A.version,u=i.toneMapping),d.layers.enableAll(),M.unshift(d,d.geometry,d.material,0,0,null)):A&&A.isTexture&&(c===void 0&&(c=new xt(new Ii(2,2),new Pn({name:"BackgroundMaterial",uniforms:Ai(rn.background.uniforms),vertexShader:rn.background.vertexShader,fragmentShader:rn.background.fragmentShader,side:Sn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=A,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.toneMapped=Xe.getTransfer(A.colorSpace)!==Je,A.matrixAutoUpdate===!0&&A.updateMatrix(),c.material.uniforms.uvTransform.value.copy(A.matrix),(h!==A||p!==A.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=A,p=A.version,u=i.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function f(M,S){M.getRGB($r,Gl(i)),n.buffers.color.setClear($r.r,$r.g,$r.b,S,a)}function E(){d!==void 0&&(d.geometry.dispose(),d.material.dispose(),d=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(M,S=1){o.set(M),l=S,f(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(M){l=M,f(o,l)},render:_,addToRenderList:m,dispose:E}}function ap(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=p(null);let s=r,a=!1;function o(y,I,W,H,$){let J=!1;const N=h(H,W,I);s!==N&&(s=N,c(s.object)),J=u(y,H,W,$),J&&g(y,H,W,$),$!==null&&e.update($,i.ELEMENT_ARRAY_BUFFER),(J||a)&&(a=!1,S(y,I,W,H),$!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get($).buffer))}function l(){return i.createVertexArray()}function c(y){return i.bindVertexArray(y)}function d(y){return i.deleteVertexArray(y)}function h(y,I,W){const H=W.wireframe===!0;let $=n[y.id];$===void 0&&($={},n[y.id]=$);let J=$[I.id];J===void 0&&(J={},$[I.id]=J);let N=J[H];return N===void 0&&(N=p(l()),J[H]=N),N}function p(y){const I=[],W=[],H=[];for(let $=0;$<t;$++)I[$]=0,W[$]=0,H[$]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:W,attributeDivisors:H,object:y,attributes:{},index:null}}function u(y,I,W,H){const $=s.attributes,J=I.attributes;let N=0;const Q=W.getAttributes();for(const V in Q)if(Q[V].location>=0){const he=$[V];let Se=J[V];if(Se===void 0&&(V==="instanceMatrix"&&y.instanceMatrix&&(Se=y.instanceMatrix),V==="instanceColor"&&y.instanceColor&&(Se=y.instanceColor)),he===void 0||he.attribute!==Se||Se&&he.data!==Se.data)return!0;N++}return s.attributesNum!==N||s.index!==H}function g(y,I,W,H){const $={},J=I.attributes;let N=0;const Q=W.getAttributes();for(const V in Q)if(Q[V].location>=0){let he=J[V];he===void 0&&(V==="instanceMatrix"&&y.instanceMatrix&&(he=y.instanceMatrix),V==="instanceColor"&&y.instanceColor&&(he=y.instanceColor));const Se={};Se.attribute=he,he&&he.data&&(Se.data=he.data),$[V]=Se,N++}s.attributes=$,s.attributesNum=N,s.index=H}function _(){const y=s.newAttributes;for(let I=0,W=y.length;I<W;I++)y[I]=0}function m(y){f(y,0)}function f(y,I){const W=s.newAttributes,H=s.enabledAttributes,$=s.attributeDivisors;W[y]=1,H[y]===0&&(i.enableVertexAttribArray(y),H[y]=1),$[y]!==I&&(i.vertexAttribDivisor(y,I),$[y]=I)}function E(){const y=s.newAttributes,I=s.enabledAttributes;for(let W=0,H=I.length;W<H;W++)I[W]!==y[W]&&(i.disableVertexAttribArray(W),I[W]=0)}function M(y,I,W,H,$,J,N){N===!0?i.vertexAttribIPointer(y,I,W,$,J):i.vertexAttribPointer(y,I,W,H,$,J)}function S(y,I,W,H){_();const $=H.attributes,J=W.getAttributes(),N=I.defaultAttributeValues;for(const Q in J){const V=J[Q];if(V.location>=0){let ie=$[Q];if(ie===void 0&&(Q==="instanceMatrix"&&y.instanceMatrix&&(ie=y.instanceMatrix),Q==="instanceColor"&&y.instanceColor&&(ie=y.instanceColor)),ie!==void 0){const he=ie.normalized,Se=ie.itemSize,Fe=e.get(ie);if(Fe===void 0)continue;const Qe=Fe.buffer,j=Fe.type,re=Fe.bytesPerElement,xe=j===i.INT||j===i.UNSIGNED_INT||ie.gpuType===Ls;if(ie.isInterleavedBufferAttribute){const le=ie.data,Te=le.stride,qe=ie.offset;if(le.isInstancedInterleavedBuffer){for(let Ae=0;Ae<V.locationSize;Ae++)f(V.location+Ae,le.meshPerAttribute);y.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=le.meshPerAttribute*le.count)}else for(let Ae=0;Ae<V.locationSize;Ae++)m(V.location+Ae);i.bindBuffer(i.ARRAY_BUFFER,Qe);for(let Ae=0;Ae<V.locationSize;Ae++)M(V.location+Ae,Se/V.locationSize,j,he,Te*re,(qe+Se/V.locationSize*Ae)*re,xe)}else{if(ie.isInstancedBufferAttribute){for(let le=0;le<V.locationSize;le++)f(V.location+le,ie.meshPerAttribute);y.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=ie.meshPerAttribute*ie.count)}else for(let le=0;le<V.locationSize;le++)m(V.location+le);i.bindBuffer(i.ARRAY_BUFFER,Qe);for(let le=0;le<V.locationSize;le++)M(V.location+le,Se/V.locationSize,j,he,Se*re,Se/V.locationSize*le*re,xe)}}else if(N!==void 0){const he=N[Q];if(he!==void 0)switch(he.length){case 2:i.vertexAttrib2fv(V.location,he);break;case 3:i.vertexAttrib3fv(V.location,he);break;case 4:i.vertexAttrib4fv(V.location,he);break;default:i.vertexAttrib1fv(V.location,he)}}}}E()}function A(){D();for(const y in n){const I=n[y];for(const W in I){const H=I[W];for(const $ in H)d(H[$].object),delete H[$];delete I[W]}delete n[y]}}function w(y){if(n[y.id]===void 0)return;const I=n[y.id];for(const W in I){const H=I[W];for(const $ in H)d(H[$].object),delete H[$];delete I[W]}delete n[y.id]}function C(y){for(const I in n){const W=n[I];if(W[y.id]===void 0)continue;const H=W[y.id];for(const $ in H)d(H[$].object),delete H[$];delete W[y.id]}}function D(){b(),a=!0,s!==r&&(s=r,c(s.object))}function b(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:D,resetDefaultState:b,dispose:A,releaseStatesOfGeometry:w,releaseStatesOfProgram:C,initAttributes:_,enableAttribute:m,disableUnusedAttributes:E}}function op(i,e,t){let n;function r(c){n=c}function s(c,d){i.drawArrays(n,c,d),t.update(d,n,1)}function a(c,d,h){h!==0&&(i.drawArraysInstanced(n,c,d,h),t.update(d,n,h))}function o(c,d,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,d,0,h);let u=0;for(let g=0;g<h;g++)u+=d[g];t.update(u,n,1)}function l(c,d,h,p){if(h===0)return;const u=e.get("WEBGL_multi_draw");if(u===null)for(let g=0;g<c.length;g++)a(c[g],d[g],p[g]);else{u.multiDrawArraysInstancedWEBGL(n,c,0,d,0,p,0,h);let g=0;for(let _=0;_<h;_++)g+=d[_]*p[_];t.update(g,n,1)}}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function lp(i,e,t,n){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const C=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(C){return!(C!==qt&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(C){const D=C===Xi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(C!==cn&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==dn&&!D)}function l(C){if(C==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const d=l(c);d!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",d,"instead."),c=d);const h=t.logarithmicDepthBuffer===!0,p=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),E=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=g>0,w=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reverseDepthBuffer:p,maxTextures:u,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:E,maxVaryings:M,maxFragmentUniforms:S,vertexTextures:A,maxSamples:w}}function cp(i){const e=this;let t=null,n=0,r=!1,s=!1;const a=new qn,o=new Pe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,p){const u=h.length!==0||p||n!==0||r;return r=p,n=h.length,u},this.beginShadows=function(){s=!0,d(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,p){t=d(h,p,0)},this.setState=function(h,p,u){const g=h.clippingPlanes,_=h.clipIntersection,m=h.clipShadows,f=i.get(h);if(!r||g===null||g.length===0||s&&!m)s?d(null):c();else{const E=s?0:n,M=E*4;let S=f.clippingState||null;l.value=S,S=d(g,p,M,u);for(let A=0;A!==M;++A)S[A]=t[A];f.clippingState=S,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=E}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function d(h,p,u,g){const _=h!==null?h.length:0;let m=null;if(_!==0){if(m=l.value,g!==!0||m===null){const f=u+_*4,E=p.matrixWorldInverse;o.getNormalMatrix(E),(m===null||m.length<f)&&(m=new Float32Array(f));for(let M=0,S=u;M!==_;++M,S+=4)a.copy(h[M]).applyMatrix4(E,o),a.normal.toArray(m,S),m[S+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}function dp(i){let e=new WeakMap;function t(a,o){return o===As?a.mapping=ai:o===Rs&&(a.mapping=oi),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===As||o===Rs)if(e.has(a)){const l=e.get(a).texture;return t(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new Hu(l.height);return c.fromEquirectangularTexture(i,a),e.set(a,c),a.addEventListener("dispose",r),t(c.texture,a.mapping)}else return null}}return a}function r(a){const o=a.target;o.removeEventListener("dispose",r);const l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}const Pi=4,oc=[.125,.215,.35,.446,.526,.582],Kn=20,Ga=new ic,lc=new Ne;let Va=null,Wa=0,Xa=0,$a=!1;const Zn=(1+Math.sqrt(5))/2,Li=1/Zn,cc=[new F(-Zn,Li,0),new F(Zn,Li,0),new F(-Li,0,Zn),new F(Li,0,Zn),new F(0,Zn,-Li),new F(0,Zn,Li),new F(-1,1,-1),new F(1,1,-1),new F(-1,1,1),new F(1,1,1)],up=new F;class dc{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,r=100,s={}){const{size:a=256,position:o=up}=s;Va=this._renderer.getRenderTarget(),Wa=this._renderer.getActiveCubeFace(),Xa=this._renderer.getActiveMipmapLevel(),$a=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,r,l,o),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=fc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=hc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Va,Wa,Xa),this._renderer.xr.enabled=$a,e.scissorTest=!1,qr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ai||e.mapping===oi?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Va=this._renderer.getRenderTarget(),Wa=this._renderer.getActiveCubeFace(),Xa=this._renderer.getActiveMipmapLevel(),$a=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:$t,minFilter:$t,generateMipmaps:!1,type:Xi,format:qt,colorSpace:ui,depthBuffer:!1},r=uc(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=uc(e,t,n);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=hp(s)),this._blurMaterial=fp(s,e,t)}return r}_compileMaterial(e){const t=new xt(this._lodPlanes[0],e);this._renderer.compile(t,Ga)}_sceneToCubeUV(e,t,n,r,s){const l=new Bt(90,1,t,n),c=[1,-1,1,1,1,1],d=[1,1,1,-1,-1,-1],h=this._renderer,p=h.autoClear,u=h.toneMapping;h.getClearColor(lc),h.toneMapping=bn,h.autoClear=!1;const g=new Ti({name:"PMREM.Background",side:At,depthWrite:!1,depthTest:!1}),_=new xt(new tr,g);let m=!1;const f=e.background;f?f.isColor&&(g.color.copy(f),e.background=null,m=!0):(g.color.copy(lc),m=!0);for(let E=0;E<6;E++){const M=E%3;M===0?(l.up.set(0,c[E],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+d[E],s.y,s.z)):M===1?(l.up.set(0,0,c[E]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+d[E],s.z)):(l.up.set(0,c[E],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+d[E]));const S=this._cubeSize;qr(r,M*S,E>2?S:0,S,S),h.setRenderTarget(r),m&&h.render(_,l),h.render(e,l)}_.geometry.dispose(),_.material.dispose(),h.toneMapping=u,h.autoClear=p,e.background=f}_textureToCubeUV(e,t){const n=this._renderer,r=e.mapping===ai||e.mapping===oi;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=fc()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=hc());const s=r?this._cubemapMaterial:this._equirectMaterial,a=new xt(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=e;const l=this._cubeSize;qr(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(a,Ga)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const r=this._lodPlanes.length;for(let s=1;s<r;s++){const a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=cc[(r-s-1)%cc.length];this._blur(e,s-1,s,a,o)}t.autoClear=n}_blur(e,t,n,r,s){const a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,r,"latitudinal",s),this._halfBlur(a,e,n,n,r,"longitudinal",s)}_halfBlur(e,t,n,r,s,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const d=3,h=new xt(this._lodPlanes[r],c),p=c.uniforms,u=this._sizeLods[n]-1,g=isFinite(s)?Math.PI/(2*u):2*Math.PI/(2*Kn-1),_=s/g,m=isFinite(s)?1+Math.floor(d*_):Kn;m>Kn&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Kn}`);const f=[];let E=0;for(let C=0;C<Kn;++C){const D=C/_,b=Math.exp(-D*D/2);f.push(b),C===0?E+=b:C<m&&(E+=2*b)}for(let C=0;C<f.length;C++)f[C]=f[C]/E;p.envMap.value=e.texture,p.samples.value=m,p.weights.value=f,p.latitudinal.value=a==="latitudinal",o&&(p.poleAxis.value=o);const{_lodMax:M}=this;p.dTheta.value=g,p.mipInt.value=M-n;const S=this._sizeLods[r],A=3*S*(r>M-Pi?r-M+Pi:0),w=4*(this._cubeSize-S);qr(t,A,w,3*S,2*S),l.setRenderTarget(t),l.render(h,Ga)}}function hp(i){const e=[],t=[],n=[];let r=i;const s=i-Pi+1+oc.length;for(let a=0;a<s;a++){const o=Math.pow(2,r);t.push(o);let l=1/o;a>i-Pi?l=oc[a-i+Pi-1]:a===0&&(l=0),n.push(l);const c=1/(o-2),d=-c,h=1+c,p=[d,d,h,d,h,h,d,d,h,h,d,h],u=6,g=6,_=3,m=2,f=1,E=new Float32Array(_*g*u),M=new Float32Array(m*g*u),S=new Float32Array(f*g*u);for(let w=0;w<u;w++){const C=w%3*2/3-1,D=w>2?0:-1,b=[C,D,0,C+2/3,D,0,C+2/3,D+1,0,C,D,0,C+2/3,D+1,0,C,D+1,0];E.set(b,_*g*w),M.set(p,m*g*w);const y=[w,w,w,w,w,w];S.set(y,f*g*w)}const A=new Lt;A.setAttribute("position",new Jt(E,_)),A.setAttribute("uv",new Jt(M,m)),A.setAttribute("faceIndex",new Jt(S,f)),e.push(A),r>Pi&&r--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function uc(i,e,t){const n=new Vn(i,e,t);return n.texture.mapping=pr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function qr(i,e,t,n,r){i.viewport.set(e,t,n,r),i.scissor.set(e,t,n,r)}function fp(i,e,t){const n=new Float32Array(Kn),r=new F(0,1,0);return new Pn({name:"SphericalGaussianBlur",defines:{n:Kn,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:qa(),fragmentShader:`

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
		`,blending:Mn,depthTest:!1,depthWrite:!1})}function hc(){return new Pn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:qa(),fragmentShader:`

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
		`,blending:Mn,depthTest:!1,depthWrite:!1})}function fc(){return new Pn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:qa(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Mn,depthTest:!1,depthWrite:!1})}function qa(){return`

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
	`}function pp(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){const l=o.mapping,c=l===As||l===Rs,d=l===ai||l===oi;if(c||d){let h=e.get(o);const p=h!==void 0?h.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==p)return t===null&&(t=new dc(i)),h=c?t.fromEquirectangular(o,h):t.fromCubemap(o,h),h.texture.pmremVersion=o.pmremVersion,e.set(o,h),h.texture;if(h!==void 0)return h.texture;{const u=o.image;return c&&u&&u.height>0||d&&u&&r(u)?(t===null&&(t=new dc(i)),h=c?t.fromEquirectangular(o):t.fromCubemap(o),h.texture.pmremVersion=o.pmremVersion,e.set(o,h),o.addEventListener("dispose",s),h.texture):null}}}return o}function r(o){let l=0;const c=6;for(let d=0;d<c;d++)o[d]!==void 0&&l++;return l===c}function s(o){const l=o.target;l.removeEventListener("dispose",s);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function mp(i){const e={};function t(n){if(e[n]!==void 0)return e[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const r=t(n);return r===null&&Gn("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function gp(i,e,t,n){const r={},s=new WeakMap;function a(h){const p=h.target;p.index!==null&&e.remove(p.index);for(const g in p.attributes)e.remove(p.attributes[g]);p.removeEventListener("dispose",a),delete r[p.id];const u=s.get(p);u&&(e.remove(u),s.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function o(h,p){return r[p.id]===!0||(p.addEventListener("dispose",a),r[p.id]=!0,t.memory.geometries++),p}function l(h){const p=h.attributes;for(const u in p)e.update(p[u],i.ARRAY_BUFFER)}function c(h){const p=[],u=h.index,g=h.attributes.position;let _=0;if(u!==null){const E=u.array;_=u.version;for(let M=0,S=E.length;M<S;M+=3){const A=E[M+0],w=E[M+1],C=E[M+2];p.push(A,w,w,C,C,A)}}else if(g!==void 0){const E=g.array;_=g.version;for(let M=0,S=E.length/3-1;M<S;M+=3){const A=M+0,w=M+1,C=M+2;p.push(A,w,w,C,C,A)}}else return;const m=new(yl(p)?Bl:Ol)(p,1);m.version=_;const f=s.get(h);f&&e.remove(f),s.set(h,m)}function d(h){const p=s.get(h);if(p){const u=h.index;u!==null&&p.version<u.version&&c(h)}else c(h);return s.get(h)}return{get:o,update:l,getWireframeAttribute:d}}function _p(i,e,t){let n;function r(p){n=p}let s,a;function o(p){s=p.type,a=p.bytesPerElement}function l(p,u){i.drawElements(n,u,s,p*a),t.update(u,n,1)}function c(p,u,g){g!==0&&(i.drawElementsInstanced(n,u,s,p*a,g),t.update(u,n,g))}function d(p,u,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,s,p,0,g);let m=0;for(let f=0;f<g;f++)m+=u[f];t.update(m,n,1)}function h(p,u,g,_){if(g===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<p.length;f++)c(p[f]/a,u[f],_[f]);else{m.multiDrawElementsInstancedWEBGL(n,u,0,s,p,0,_,0,g);let f=0;for(let E=0;E<g;E++)f+=u[E]*_[E];t.update(f,n,1)}}this.setMode=r,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=d,this.renderMultiDrawInstances=h}function xp(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(s/3);break;case i.LINES:t.lines+=o*(s/2);break;case i.LINE_STRIP:t.lines+=o*(s-1);break;case i.LINE_LOOP:t.lines+=o*s;break;case i.POINTS:t.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function vp(i,e,t){const n=new WeakMap,r=new at;function s(a,o,l){const c=a.morphTargetInfluences,d=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=d!==void 0?d.length:0;let p=n.get(o);if(p===void 0||p.count!==h){let b=function(){C.dispose(),n.delete(o),o.removeEventListener("dispose",b)};p!==void 0&&p.texture.dispose();const u=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],f=o.morphAttributes.normal||[],E=o.morphAttributes.color||[];let M=0;u===!0&&(M=1),g===!0&&(M=2),_===!0&&(M=3);let S=o.attributes.position.count*M,A=1;S>e.maxTextureSize&&(A=Math.ceil(S/e.maxTextureSize),S=e.maxTextureSize);const w=new Float32Array(S*A*4*h),C=new El(w,S,A,h);C.type=dn,C.needsUpdate=!0;const D=M*4;for(let y=0;y<h;y++){const I=m[y],W=f[y],H=E[y],$=S*A*4*y;for(let J=0;J<I.count;J++){const N=J*D;u===!0&&(r.fromBufferAttribute(I,J),w[$+N+0]=r.x,w[$+N+1]=r.y,w[$+N+2]=r.z,w[$+N+3]=0),g===!0&&(r.fromBufferAttribute(W,J),w[$+N+4]=r.x,w[$+N+5]=r.y,w[$+N+6]=r.z,w[$+N+7]=0),_===!0&&(r.fromBufferAttribute(H,J),w[$+N+8]=r.x,w[$+N+9]=r.y,w[$+N+10]=r.z,w[$+N+11]=H.itemSize===4?r.w:1)}}p={count:h,texture:C,size:new We(S,A)},n.set(o,p),o.addEventListener("dispose",b)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let u=0;for(let _=0;_<c.length;_++)u+=c[_];const g=o.morphTargetsRelative?1:1-u;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",p.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",p.size)}return{update:s}}function yp(i,e,t,n){let r=new WeakMap;function s(l){const c=n.render.frame,d=l.geometry,h=e.get(l,d);if(r.get(h)!==c&&(e.update(h),r.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),r.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){const p=l.skeleton;r.get(p)!==c&&(p.update(),r.set(p,c))}return h}function a(){r=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:s,dispose:a}}const pc=new Mt,mc=new Zl(1,1),gc=new El,_c=new Eu,xc=new $l,vc=[],yc=[],Sc=new Float32Array(16),Mc=new Float32Array(9),bc=new Float32Array(4);function Di(i,e,t){const n=i[0];if(n<=0||n>0)return i;const r=e*t;let s=vc[r];if(s===void 0&&(s=new Float32Array(r),vc[r]=s),e!==0){n.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(s,o)}return s}function pt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function mt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Yr(i,e){let t=yc[e];t===void 0&&(t=new Int32Array(e),yc[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Sp(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Mp(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(pt(t,e))return;i.uniform2fv(this.addr,e),mt(t,e)}}function bp(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(pt(t,e))return;i.uniform3fv(this.addr,e),mt(t,e)}}function Ep(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(pt(t,e))return;i.uniform4fv(this.addr,e),mt(t,e)}}function Tp(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(pt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),mt(t,e)}else{if(pt(t,n))return;bc.set(n),i.uniformMatrix2fv(this.addr,!1,bc),mt(t,n)}}function wp(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(pt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),mt(t,e)}else{if(pt(t,n))return;Mc.set(n),i.uniformMatrix3fv(this.addr,!1,Mc),mt(t,n)}}function Ap(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(pt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),mt(t,e)}else{if(pt(t,n))return;Sc.set(n),i.uniformMatrix4fv(this.addr,!1,Sc),mt(t,n)}}function Rp(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Cp(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(pt(t,e))return;i.uniform2iv(this.addr,e),mt(t,e)}}function Ip(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(pt(t,e))return;i.uniform3iv(this.addr,e),mt(t,e)}}function Pp(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(pt(t,e))return;i.uniform4iv(this.addr,e),mt(t,e)}}function Lp(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Dp(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(pt(t,e))return;i.uniform2uiv(this.addr,e),mt(t,e)}}function Up(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(pt(t,e))return;i.uniform3uiv(this.addr,e),mt(t,e)}}function Np(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(pt(t,e))return;i.uniform4uiv(this.addr,e),mt(t,e)}}function Fp(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?(mc.compareFunction=_l,s=mc):s=pc,t.setTexture2D(e||s,r)}function Op(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||_c,r)}function Bp(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTextureCube(e||xc,r)}function kp(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||gc,r)}function zp(i){switch(i){case 5126:return Sp;case 35664:return Mp;case 35665:return bp;case 35666:return Ep;case 35674:return Tp;case 35675:return wp;case 35676:return Ap;case 5124:case 35670:return Rp;case 35667:case 35671:return Cp;case 35668:case 35672:return Ip;case 35669:case 35673:return Pp;case 5125:return Lp;case 36294:return Dp;case 36295:return Up;case 36296:return Np;case 35678:case 36198:case 36298:case 36306:case 35682:return Fp;case 35679:case 36299:case 36307:return Op;case 35680:case 36300:case 36308:case 36293:return Bp;case 36289:case 36303:case 36311:case 36292:return kp}}function Hp(i,e){i.uniform1fv(this.addr,e)}function Gp(i,e){const t=Di(e,this.size,2);i.uniform2fv(this.addr,t)}function Vp(i,e){const t=Di(e,this.size,3);i.uniform3fv(this.addr,t)}function Wp(i,e){const t=Di(e,this.size,4);i.uniform4fv(this.addr,t)}function Xp(i,e){const t=Di(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function $p(i,e){const t=Di(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function qp(i,e){const t=Di(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Yp(i,e){i.uniform1iv(this.addr,e)}function jp(i,e){i.uniform2iv(this.addr,e)}function Kp(i,e){i.uniform3iv(this.addr,e)}function Zp(i,e){i.uniform4iv(this.addr,e)}function Jp(i,e){i.uniform1uiv(this.addr,e)}function Qp(i,e){i.uniform2uiv(this.addr,e)}function em(i,e){i.uniform3uiv(this.addr,e)}function tm(i,e){i.uniform4uiv(this.addr,e)}function nm(i,e,t){const n=this.cache,r=e.length,s=Yr(t,r);pt(n,s)||(i.uniform1iv(this.addr,s),mt(n,s));for(let a=0;a!==r;++a)t.setTexture2D(e[a]||pc,s[a])}function im(i,e,t){const n=this.cache,r=e.length,s=Yr(t,r);pt(n,s)||(i.uniform1iv(this.addr,s),mt(n,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||_c,s[a])}function rm(i,e,t){const n=this.cache,r=e.length,s=Yr(t,r);pt(n,s)||(i.uniform1iv(this.addr,s),mt(n,s));for(let a=0;a!==r;++a)t.setTextureCube(e[a]||xc,s[a])}function sm(i,e,t){const n=this.cache,r=e.length,s=Yr(t,r);pt(n,s)||(i.uniform1iv(this.addr,s),mt(n,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||gc,s[a])}function am(i){switch(i){case 5126:return Hp;case 35664:return Gp;case 35665:return Vp;case 35666:return Wp;case 35674:return Xp;case 35675:return $p;case 35676:return qp;case 5124:case 35670:return Yp;case 35667:case 35671:return jp;case 35668:case 35672:return Kp;case 35669:case 35673:return Zp;case 5125:return Jp;case 36294:return Qp;case 36295:return em;case 36296:return tm;case 35678:case 36198:case 36298:case 36306:case 35682:return nm;case 35679:case 36299:case 36307:return im;case 35680:case 36300:case 36308:case 36293:return rm;case 36289:case 36303:case 36311:case 36292:return sm}}class om{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=zp(t.type)}}class lm{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=am(t.type)}}class cm{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const r=this.seq;for(let s=0,a=r.length;s!==a;++s){const o=r[s];o.setValue(e,t[o.id],n)}}}const Ya=/(\w+)(\])?(\[|\.)?/g;function Ec(i,e){i.seq.push(e),i.map[e.id]=e}function dm(i,e,t){const n=i.name,r=n.length;for(Ya.lastIndex=0;;){const s=Ya.exec(n),a=Ya.lastIndex;let o=s[1];const l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===r){Ec(t,c===void 0?new om(o,i,e):new lm(o,i,e));break}else{let h=t.map[o];h===void 0&&(h=new cm(o),Ec(t,h)),t=h}}}class jr{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){const s=e.getActiveUniform(t,r),a=e.getUniformLocation(t,s.name);dm(s,a,this)}}setValue(e,t,n,r){const s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){const r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,a=t.length;s!==a;++s){const o=t[s],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,r)}}static seqWithValue(e,t){const n=[];for(let r=0,s=e.length;r!==s;++r){const a=e[r];a.id in t&&n.push(a)}return n}}function Tc(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const um=37297;let hm=0;function fm(i,e){const t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=r;a<s;a++){const o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}const wc=new Pe;function pm(i){Xe._getMatrix(wc,Xe.workingColorSpace,i);const e=`mat3( ${wc.elements.map(t=>t.toFixed(4))} )`;switch(Xe.getTransfer(i)){case Sr:return[e,"LinearTransferOETF"];case Je:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Ac(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),r=i.getShaderInfoLog(e).trim();if(n&&r==="")return"";const s=/ERROR: 0:(\d+)/.exec(r);if(s){const a=parseInt(s[1]);return t.toUpperCase()+`

`+r+`

`+fm(i.getShaderSource(e),a)}else return r}function mm(i,e){const t=pm(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function gm(i,e){let t;switch(e){case Zd:t="Linear";break;case Jd:t="Reinhard";break;case Qd:t="Cineon";break;case il:t="ACESFilmic";break;case tu:t="AgX";break;case nu:t="Neutral";break;case eu:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Kr=new F;function _m(){Xe.getLuminanceCoefficients(Kr);const i=Kr.x.toFixed(4),e=Kr.y.toFixed(4),t=Kr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function xm(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(nr).join(`
`)}function vm(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function ym(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){const s=i.getActiveAttrib(e,r),a=s.name;let o=1;s.type===i.FLOAT_MAT2&&(o=2),s.type===i.FLOAT_MAT3&&(o=3),s.type===i.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function nr(i){return i!==""}function Rc(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Cc(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Sm=/^[ \t]*#include +<([\w\d./]+)>/gm;function ja(i){return i.replace(Sm,bm)}const Mm=new Map;function bm(i,e){let t=De[e];if(t===void 0){const n=Mm.get(e);if(n!==void 0)t=De[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return ja(t)}const Em=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ic(i){return i.replace(Em,Tm)}function Tm(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Pc(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function wm(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Zo?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Jo?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===ln&&(e="SHADOWMAP_TYPE_VSM"),e}function Am(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case ai:case oi:e="ENVMAP_TYPE_CUBE";break;case pr:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Rm(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case oi:e="ENVMAP_MODE_REFRACTION";break}return e}function Cm(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case nl:e="ENVMAP_BLENDING_MULTIPLY";break;case jd:e="ENVMAP_BLENDING_MIX";break;case Kd:e="ENVMAP_BLENDING_ADD";break}return e}function Im(i){const e=i.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Pm(i,e,t,n){const r=i.getContext(),s=t.defines;let a=t.vertexShader,o=t.fragmentShader;const l=wm(t),c=Am(t),d=Rm(t),h=Cm(t),p=Im(t),u=xm(t),g=vm(s),_=r.createProgram();let m,f,E=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(nr).join(`
`),m.length>0&&(m+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(nr).join(`
`),f.length>0&&(f+=`
`)):(m=[Pc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(nr).join(`
`),f=[Pc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+d:"",t.envMap?"#define "+h:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==bn?"#define TONE_MAPPING":"",t.toneMapping!==bn?De.tonemapping_pars_fragment:"",t.toneMapping!==bn?gm("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",De.colorspace_pars_fragment,mm("linearToOutputTexel",t.outputColorSpace),_m(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(nr).join(`
`)),a=ja(a),a=Rc(a,t),a=Cc(a,t),o=ja(o),o=Rc(o,t),o=Cc(o,t),a=Ic(a),o=Ic(o),t.isRawShaderMaterial!==!0&&(E=`#version 300 es
`,m=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,f=["#define varying in",t.glslVersion===vl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===vl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);const M=E+m+a,S=E+f+o,A=Tc(r,r.VERTEX_SHADER,M),w=Tc(r,r.FRAGMENT_SHADER,S);r.attachShader(_,A),r.attachShader(_,w),t.index0AttributeName!==void 0?r.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(_,0,"position"),r.linkProgram(_);function C(I){if(i.debug.checkShaderErrors){const W=r.getProgramInfoLog(_).trim(),H=r.getShaderInfoLog(A).trim(),$=r.getShaderInfoLog(w).trim();let J=!0,N=!0;if(r.getProgramParameter(_,r.LINK_STATUS)===!1)if(J=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,_,A,w);else{const Q=Ac(r,A,"vertex"),V=Ac(r,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(_,r.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+W+`
`+Q+`
`+V)}else W!==""?console.warn("THREE.WebGLProgram: Program Info Log:",W):(H===""||$==="")&&(N=!1);N&&(I.diagnostics={runnable:J,programLog:W,vertexShader:{log:H,prefix:m},fragmentShader:{log:$,prefix:f}})}r.deleteShader(A),r.deleteShader(w),D=new jr(r,_),b=ym(r,_)}let D;this.getUniforms=function(){return D===void 0&&C(this),D};let b;this.getAttributes=function(){return b===void 0&&C(this),b};let y=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=r.getProgramParameter(_,um)),y},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=hm++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=A,this.fragmentShader=w,this}let Lm=0;class Dm{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new Um(e),t.set(e,n)),n}}class Um{constructor(e){this.id=Lm++,this.code=e,this.usedTimes=0}}function Nm(i,e,t,n,r,s,a){const o=new Cl,l=new Dm,c=new Set,d=[],h=r.logarithmicDepthBuffer,p=r.vertexTextures;let u=r.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(b){return c.add(b),b===0?"uv":`uv${b}`}function m(b,y,I,W,H){const $=W.fog,J=H.geometry,N=b.isMeshStandardMaterial?W.environment:null,Q=(b.isMeshStandardMaterial?t:e).get(b.envMap||N),V=Q&&Q.mapping===pr?Q.image.height:null,ie=g[b.type];b.precision!==null&&(u=r.getMaxPrecision(b.precision),u!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",u,"instead."));const he=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,Se=he!==void 0?he.length:0;let Fe=0;J.morphAttributes.position!==void 0&&(Fe=1),J.morphAttributes.normal!==void 0&&(Fe=2),J.morphAttributes.color!==void 0&&(Fe=3);let Qe,j,re,xe;if(ie){const Ze=rn[ie];Qe=Ze.vertexShader,j=Ze.fragmentShader}else Qe=b.vertexShader,j=b.fragmentShader,l.update(b),re=l.getVertexShaderID(b),xe=l.getFragmentShaderID(b);const le=i.getRenderTarget(),Te=i.state.buffers.depth.getReversed(),qe=H.isInstancedMesh===!0,Ae=H.isBatchedMesh===!0,ct=!!b.map,st=!!b.matcap,Be=!!Q,R=!!b.aoMap,zt=!!b.lightMap,ke=!!b.bumpMap,ze=!!b.normalMap,Me=!!b.displacementMap,nt=!!b.emissiveMap,ye=!!b.metalnessMap,T=!!b.roughnessMap,x=b.anisotropy>0,O=b.clearcoat>0,K=b.dispersion>0,ee=b.iridescence>0,Y=b.sheen>0,ve=b.transmission>0,ce=x&&!!b.anisotropyMap,pe=O&&!!b.clearcoatMap,Ge=O&&!!b.clearcoatNormalMap,ne=O&&!!b.clearcoatRoughnessMap,me=ee&&!!b.iridescenceMap,we=ee&&!!b.iridescenceThicknessMap,Re=Y&&!!b.sheenColorMap,ge=Y&&!!b.sheenRoughnessMap,He=!!b.specularMap,Ue=!!b.specularColorMap,et=!!b.specularIntensityMap,P=ve&&!!b.transmissionMap,ae=ve&&!!b.thicknessMap,X=!!b.gradientMap,Z=!!b.alphaMap,ue=b.alphaTest>0,de=!!b.alphaHash,Le=!!b.extensions;let ot=bn;b.toneMapped&&(le===null||le.isXRRenderTarget===!0)&&(ot=i.toneMapping);const Et={shaderID:ie,shaderType:b.type,shaderName:b.name,vertexShader:Qe,fragmentShader:j,defines:b.defines,customVertexShaderID:re,customFragmentShaderID:xe,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:u,batching:Ae,batchingColor:Ae&&H._colorsTexture!==null,instancing:qe,instancingColor:qe&&H.instanceColor!==null,instancingMorph:qe&&H.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:le===null?i.outputColorSpace:le.isXRRenderTarget===!0?le.texture.colorSpace:ui,alphaToCoverage:!!b.alphaToCoverage,map:ct,matcap:st,envMap:Be,envMapMode:Be&&Q.mapping,envMapCubeUVHeight:V,aoMap:R,lightMap:zt,bumpMap:ke,normalMap:ze,displacementMap:p&&Me,emissiveMap:nt,normalMapObjectSpace:ze&&b.normalMapType===au,normalMapTangentSpace:ze&&b.normalMapType===ml,metalnessMap:ye,roughnessMap:T,anisotropy:x,anisotropyMap:ce,clearcoat:O,clearcoatMap:pe,clearcoatNormalMap:Ge,clearcoatRoughnessMap:ne,dispersion:K,iridescence:ee,iridescenceMap:me,iridescenceThicknessMap:we,sheen:Y,sheenColorMap:Re,sheenRoughnessMap:ge,specularMap:He,specularColorMap:Ue,specularIntensityMap:et,transmission:ve,transmissionMap:P,thicknessMap:ae,gradientMap:X,opaque:b.transparent===!1&&b.blending===ri&&b.alphaToCoverage===!1,alphaMap:Z,alphaTest:ue,alphaHash:de,combine:b.combine,mapUv:ct&&_(b.map.channel),aoMapUv:R&&_(b.aoMap.channel),lightMapUv:zt&&_(b.lightMap.channel),bumpMapUv:ke&&_(b.bumpMap.channel),normalMapUv:ze&&_(b.normalMap.channel),displacementMapUv:Me&&_(b.displacementMap.channel),emissiveMapUv:nt&&_(b.emissiveMap.channel),metalnessMapUv:ye&&_(b.metalnessMap.channel),roughnessMapUv:T&&_(b.roughnessMap.channel),anisotropyMapUv:ce&&_(b.anisotropyMap.channel),clearcoatMapUv:pe&&_(b.clearcoatMap.channel),clearcoatNormalMapUv:Ge&&_(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ne&&_(b.clearcoatRoughnessMap.channel),iridescenceMapUv:me&&_(b.iridescenceMap.channel),iridescenceThicknessMapUv:we&&_(b.iridescenceThicknessMap.channel),sheenColorMapUv:Re&&_(b.sheenColorMap.channel),sheenRoughnessMapUv:ge&&_(b.sheenRoughnessMap.channel),specularMapUv:He&&_(b.specularMap.channel),specularColorMapUv:Ue&&_(b.specularColorMap.channel),specularIntensityMapUv:et&&_(b.specularIntensityMap.channel),transmissionMapUv:P&&_(b.transmissionMap.channel),thicknessMapUv:ae&&_(b.thicknessMap.channel),alphaMapUv:Z&&_(b.alphaMap.channel),vertexTangents:!!J.attributes.tangent&&(ze||x),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,pointsUvs:H.isPoints===!0&&!!J.attributes.uv&&(ct||Z),fog:!!$,useFog:b.fog===!0,fogExp2:!!$&&$.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:Te,skinning:H.isSkinnedMesh===!0,morphTargets:J.morphAttributes.position!==void 0,morphNormals:J.morphAttributes.normal!==void 0,morphColors:J.morphAttributes.color!==void 0,morphTargetsCount:Se,morphTextureStride:Fe,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:b.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:ot,decodeVideoTexture:ct&&b.map.isVideoTexture===!0&&Xe.getTransfer(b.map.colorSpace)===Je,decodeVideoTextureEmissive:nt&&b.emissiveMap.isVideoTexture===!0&&Xe.getTransfer(b.emissiveMap.colorSpace)===Je,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Wt,flipSided:b.side===At,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Le&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Le&&b.extensions.multiDraw===!0||Ae)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Et.vertexUv1s=c.has(1),Et.vertexUv2s=c.has(2),Et.vertexUv3s=c.has(3),c.clear(),Et}function f(b){const y=[];if(b.shaderID?y.push(b.shaderID):(y.push(b.customVertexShaderID),y.push(b.customFragmentShaderID)),b.defines!==void 0)for(const I in b.defines)y.push(I),y.push(b.defines[I]);return b.isRawShaderMaterial===!1&&(E(y,b),M(y,b),y.push(i.outputColorSpace)),y.push(b.customProgramCacheKey),y.join()}function E(b,y){b.push(y.precision),b.push(y.outputColorSpace),b.push(y.envMapMode),b.push(y.envMapCubeUVHeight),b.push(y.mapUv),b.push(y.alphaMapUv),b.push(y.lightMapUv),b.push(y.aoMapUv),b.push(y.bumpMapUv),b.push(y.normalMapUv),b.push(y.displacementMapUv),b.push(y.emissiveMapUv),b.push(y.metalnessMapUv),b.push(y.roughnessMapUv),b.push(y.anisotropyMapUv),b.push(y.clearcoatMapUv),b.push(y.clearcoatNormalMapUv),b.push(y.clearcoatRoughnessMapUv),b.push(y.iridescenceMapUv),b.push(y.iridescenceThicknessMapUv),b.push(y.sheenColorMapUv),b.push(y.sheenRoughnessMapUv),b.push(y.specularMapUv),b.push(y.specularColorMapUv),b.push(y.specularIntensityMapUv),b.push(y.transmissionMapUv),b.push(y.thicknessMapUv),b.push(y.combine),b.push(y.fogExp2),b.push(y.sizeAttenuation),b.push(y.morphTargetsCount),b.push(y.morphAttributeCount),b.push(y.numDirLights),b.push(y.numPointLights),b.push(y.numSpotLights),b.push(y.numSpotLightMaps),b.push(y.numHemiLights),b.push(y.numRectAreaLights),b.push(y.numDirLightShadows),b.push(y.numPointLightShadows),b.push(y.numSpotLightShadows),b.push(y.numSpotLightShadowsWithMaps),b.push(y.numLightProbes),b.push(y.shadowMapType),b.push(y.toneMapping),b.push(y.numClippingPlanes),b.push(y.numClipIntersection),b.push(y.depthPacking)}function M(b,y){o.disableAll(),y.supportsVertexTextures&&o.enable(0),y.instancing&&o.enable(1),y.instancingColor&&o.enable(2),y.instancingMorph&&o.enable(3),y.matcap&&o.enable(4),y.envMap&&o.enable(5),y.normalMapObjectSpace&&o.enable(6),y.normalMapTangentSpace&&o.enable(7),y.clearcoat&&o.enable(8),y.iridescence&&o.enable(9),y.alphaTest&&o.enable(10),y.vertexColors&&o.enable(11),y.vertexAlphas&&o.enable(12),y.vertexUv1s&&o.enable(13),y.vertexUv2s&&o.enable(14),y.vertexUv3s&&o.enable(15),y.vertexTangents&&o.enable(16),y.anisotropy&&o.enable(17),y.alphaHash&&o.enable(18),y.batching&&o.enable(19),y.dispersion&&o.enable(20),y.batchingColor&&o.enable(21),b.push(o.mask),o.disableAll(),y.fog&&o.enable(0),y.useFog&&o.enable(1),y.flatShading&&o.enable(2),y.logarithmicDepthBuffer&&o.enable(3),y.reverseDepthBuffer&&o.enable(4),y.skinning&&o.enable(5),y.morphTargets&&o.enable(6),y.morphNormals&&o.enable(7),y.morphColors&&o.enable(8),y.premultipliedAlpha&&o.enable(9),y.shadowMapEnabled&&o.enable(10),y.doubleSided&&o.enable(11),y.flipSided&&o.enable(12),y.useDepthPacking&&o.enable(13),y.dithering&&o.enable(14),y.transmission&&o.enable(15),y.sheen&&o.enable(16),y.opaque&&o.enable(17),y.pointsUvs&&o.enable(18),y.decodeVideoTexture&&o.enable(19),y.decodeVideoTextureEmissive&&o.enable(20),y.alphaToCoverage&&o.enable(21),b.push(o.mask)}function S(b){const y=g[b.type];let I;if(y){const W=rn[y];I=Ou.clone(W.uniforms)}else I=b.uniforms;return I}function A(b,y){let I;for(let W=0,H=d.length;W<H;W++){const $=d[W];if($.cacheKey===y){I=$,++I.usedTimes;break}}return I===void 0&&(I=new Pm(i,y,b,s),d.push(I)),I}function w(b){if(--b.usedTimes===0){const y=d.indexOf(b);d[y]=d[d.length-1],d.pop(),b.destroy()}}function C(b){l.remove(b)}function D(){l.dispose()}return{getParameters:m,getProgramCacheKey:f,getUniforms:S,acquireProgram:A,releaseProgram:w,releaseShaderCache:C,programs:d,dispose:D}}function Fm(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function r(a,o,l){i.get(a)[o]=l}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:s}}function Om(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Lc(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Dc(){const i=[];let e=0;const t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function a(h,p,u,g,_,m){let f=i[e];return f===void 0?(f={id:h.id,object:h,geometry:p,material:u,groupOrder:g,renderOrder:h.renderOrder,z:_,group:m},i[e]=f):(f.id=h.id,f.object=h,f.geometry=p,f.material=u,f.groupOrder=g,f.renderOrder=h.renderOrder,f.z=_,f.group=m),e++,f}function o(h,p,u,g,_,m){const f=a(h,p,u,g,_,m);u.transmission>0?n.push(f):u.transparent===!0?r.push(f):t.push(f)}function l(h,p,u,g,_,m){const f=a(h,p,u,g,_,m);u.transmission>0?n.unshift(f):u.transparent===!0?r.unshift(f):t.unshift(f)}function c(h,p){t.length>1&&t.sort(h||Om),n.length>1&&n.sort(p||Lc),r.length>1&&r.sort(p||Lc)}function d(){for(let h=e,p=i.length;h<p;h++){const u=i[h];if(u.id===null)break;u.id=null,u.object=null,u.geometry=null,u.material=null,u.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:o,unshift:l,finish:d,sort:c}}function Bm(){let i=new WeakMap;function e(n,r){const s=i.get(n);let a;return s===void 0?(a=new Dc,i.set(n,[a])):r>=s.length?(a=new Dc,s.push(a)):a=s[r],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function km(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new F,color:new Ne};break;case"SpotLight":t={position:new F,direction:new F,color:new Ne,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new F,color:new Ne,distance:0,decay:0};break;case"HemisphereLight":t={direction:new F,skyColor:new Ne,groundColor:new Ne};break;case"RectAreaLight":t={color:new Ne,position:new F,halfWidth:new F,halfHeight:new F};break}return i[e.id]=t,t}}}function zm(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new We};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new We};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new We,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let Hm=0;function Gm(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Vm(i){const e=new km,t=zm(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new F);const r=new F,s=new rt,a=new rt;function o(c){let d=0,h=0,p=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let u=0,g=0,_=0,m=0,f=0,E=0,M=0,S=0,A=0,w=0,C=0;c.sort(Gm);for(let b=0,y=c.length;b<y;b++){const I=c[b],W=I.color,H=I.intensity,$=I.distance,J=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)d+=W.r*H,h+=W.g*H,p+=W.b*H;else if(I.isLightProbe){for(let N=0;N<9;N++)n.probe[N].addScaledVector(I.sh.coefficients[N],H);C++}else if(I.isDirectionalLight){const N=e.get(I);if(N.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){const Q=I.shadow,V=t.get(I);V.shadowIntensity=Q.intensity,V.shadowBias=Q.bias,V.shadowNormalBias=Q.normalBias,V.shadowRadius=Q.radius,V.shadowMapSize=Q.mapSize,n.directionalShadow[u]=V,n.directionalShadowMap[u]=J,n.directionalShadowMatrix[u]=I.shadow.matrix,E++}n.directional[u]=N,u++}else if(I.isSpotLight){const N=e.get(I);N.position.setFromMatrixPosition(I.matrixWorld),N.color.copy(W).multiplyScalar(H),N.distance=$,N.coneCos=Math.cos(I.angle),N.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),N.decay=I.decay,n.spot[_]=N;const Q=I.shadow;if(I.map&&(n.spotLightMap[A]=I.map,A++,Q.updateMatrices(I),I.castShadow&&w++),n.spotLightMatrix[_]=Q.matrix,I.castShadow){const V=t.get(I);V.shadowIntensity=Q.intensity,V.shadowBias=Q.bias,V.shadowNormalBias=Q.normalBias,V.shadowRadius=Q.radius,V.shadowMapSize=Q.mapSize,n.spotShadow[_]=V,n.spotShadowMap[_]=J,S++}_++}else if(I.isRectAreaLight){const N=e.get(I);N.color.copy(W).multiplyScalar(H),N.halfWidth.set(I.width*.5,0,0),N.halfHeight.set(0,I.height*.5,0),n.rectArea[m]=N,m++}else if(I.isPointLight){const N=e.get(I);if(N.color.copy(I.color).multiplyScalar(I.intensity),N.distance=I.distance,N.decay=I.decay,I.castShadow){const Q=I.shadow,V=t.get(I);V.shadowIntensity=Q.intensity,V.shadowBias=Q.bias,V.shadowNormalBias=Q.normalBias,V.shadowRadius=Q.radius,V.shadowMapSize=Q.mapSize,V.shadowCameraNear=Q.camera.near,V.shadowCameraFar=Q.camera.far,n.pointShadow[g]=V,n.pointShadowMap[g]=J,n.pointShadowMatrix[g]=I.shadow.matrix,M++}n.point[g]=N,g++}else if(I.isHemisphereLight){const N=e.get(I);N.skyColor.copy(I.color).multiplyScalar(H),N.groundColor.copy(I.groundColor).multiplyScalar(H),n.hemi[f]=N,f++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=se.LTC_FLOAT_1,n.rectAreaLTC2=se.LTC_FLOAT_2):(n.rectAreaLTC1=se.LTC_HALF_1,n.rectAreaLTC2=se.LTC_HALF_2)),n.ambient[0]=d,n.ambient[1]=h,n.ambient[2]=p;const D=n.hash;(D.directionalLength!==u||D.pointLength!==g||D.spotLength!==_||D.rectAreaLength!==m||D.hemiLength!==f||D.numDirectionalShadows!==E||D.numPointShadows!==M||D.numSpotShadows!==S||D.numSpotMaps!==A||D.numLightProbes!==C)&&(n.directional.length=u,n.spot.length=_,n.rectArea.length=m,n.point.length=g,n.hemi.length=f,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=S,n.spotShadowMap.length=S,n.directionalShadowMatrix.length=E,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=S+A-w,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=C,D.directionalLength=u,D.pointLength=g,D.spotLength=_,D.rectAreaLength=m,D.hemiLength=f,D.numDirectionalShadows=E,D.numPointShadows=M,D.numSpotShadows=S,D.numSpotMaps=A,D.numLightProbes=C,n.version=Hm++)}function l(c,d){let h=0,p=0,u=0,g=0,_=0;const m=d.matrixWorldInverse;for(let f=0,E=c.length;f<E;f++){const M=c[f];if(M.isDirectionalLight){const S=n.directional[h];S.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),S.direction.sub(r),S.direction.transformDirection(m),h++}else if(M.isSpotLight){const S=n.spot[u];S.position.setFromMatrixPosition(M.matrixWorld),S.position.applyMatrix4(m),S.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),S.direction.sub(r),S.direction.transformDirection(m),u++}else if(M.isRectAreaLight){const S=n.rectArea[g];S.position.setFromMatrixPosition(M.matrixWorld),S.position.applyMatrix4(m),a.identity(),s.copy(M.matrixWorld),s.premultiply(m),a.extractRotation(s),S.halfWidth.set(M.width*.5,0,0),S.halfHeight.set(0,M.height*.5,0),S.halfWidth.applyMatrix4(a),S.halfHeight.applyMatrix4(a),g++}else if(M.isPointLight){const S=n.point[p];S.position.setFromMatrixPosition(M.matrixWorld),S.position.applyMatrix4(m),p++}else if(M.isHemisphereLight){const S=n.hemi[_];S.direction.setFromMatrixPosition(M.matrixWorld),S.direction.transformDirection(m),_++}}}return{setup:o,setupView:l,state:n}}function Uc(i){const e=new Vm(i),t=[],n=[];function r(d){c.camera=d,t.length=0,n.length=0}function s(d){t.push(d)}function a(d){n.push(d)}function o(){e.setup(t)}function l(d){e.setupView(t,d)}const c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:o,setupLightsView:l,pushLight:s,pushShadow:a}}function Wm(i){let e=new WeakMap;function t(r,s=0){const a=e.get(r);let o;return a===void 0?(o=new Uc(i),e.set(r,[o])):s>=a.length?(o=new Uc(i),a.push(o)):o=a[s],o}function n(){e=new WeakMap}return{get:t,dispose:n}}const Xm=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,$m=`uniform sampler2D shadow_pass;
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
}`;function qm(i,e,t){let n=new Fa;const r=new We,s=new We,a=new at,o=new qu({depthPacking:su}),l=new Yu,c={},d=t.maxTextureSize,h={[Sn]:At,[At]:Sn,[Wt]:Wt},p=new Pn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new We},radius:{value:4}},vertexShader:Xm,fragmentShader:$m}),u=p.clone();u.defines.HORIZONTAL_PASS=1;const g=new Lt;g.setAttribute("position",new Jt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new xt(g,p),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Zo;let f=this.type;this.render=function(w,C,D){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;const b=i.getRenderTarget(),y=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),W=i.state;W.setBlending(Mn),W.buffers.color.setClear(1,1,1,1),W.buffers.depth.setTest(!0),W.setScissorTest(!1);const H=f!==ln&&this.type===ln,$=f===ln&&this.type!==ln;for(let J=0,N=w.length;J<N;J++){const Q=w[J],V=Q.shadow;if(V===void 0){console.warn("THREE.WebGLShadowMap:",Q,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;r.copy(V.mapSize);const ie=V.getFrameExtents();if(r.multiply(ie),s.copy(V.mapSize),(r.x>d||r.y>d)&&(r.x>d&&(s.x=Math.floor(d/ie.x),r.x=s.x*ie.x,V.mapSize.x=s.x),r.y>d&&(s.y=Math.floor(d/ie.y),r.y=s.y*ie.y,V.mapSize.y=s.y)),V.map===null||H===!0||$===!0){const Se=this.type!==ln?{minFilter:Xt,magFilter:Xt}:{};V.map!==null&&V.map.dispose(),V.map=new Vn(r.x,r.y,Se),V.map.texture.name=Q.name+".shadowMap",V.camera.updateProjectionMatrix()}i.setRenderTarget(V.map),i.clear();const he=V.getViewportCount();for(let Se=0;Se<he;Se++){const Fe=V.getViewport(Se);a.set(s.x*Fe.x,s.y*Fe.y,s.x*Fe.z,s.y*Fe.w),W.viewport(a),V.updateMatrices(Q,Se),n=V.getFrustum(),S(C,D,V.camera,Q,this.type)}V.isPointLightShadow!==!0&&this.type===ln&&E(V,D),V.needsUpdate=!1}f=this.type,m.needsUpdate=!1,i.setRenderTarget(b,y,I)};function E(w,C){const D=e.update(_);p.defines.VSM_SAMPLES!==w.blurSamples&&(p.defines.VSM_SAMPLES=w.blurSamples,u.defines.VSM_SAMPLES=w.blurSamples,p.needsUpdate=!0,u.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new Vn(r.x,r.y)),p.uniforms.shadow_pass.value=w.map.texture,p.uniforms.resolution.value=w.mapSize,p.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(C,null,D,p,_,null),u.uniforms.shadow_pass.value=w.mapPass.texture,u.uniforms.resolution.value=w.mapSize,u.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(C,null,D,u,_,null)}function M(w,C,D,b){let y=null;const I=D.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(I!==void 0)y=I;else if(y=D.isPointLight===!0?l:o,i.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0){const W=y.uuid,H=C.uuid;let $=c[W];$===void 0&&($={},c[W]=$);let J=$[H];J===void 0&&(J=y.clone(),$[H]=J,C.addEventListener("dispose",A)),y=J}if(y.visible=C.visible,y.wireframe=C.wireframe,b===ln?y.side=C.shadowSide!==null?C.shadowSide:C.side:y.side=C.shadowSide!==null?C.shadowSide:h[C.side],y.alphaMap=C.alphaMap,y.alphaTest=C.alphaTest,y.map=C.map,y.clipShadows=C.clipShadows,y.clippingPlanes=C.clippingPlanes,y.clipIntersection=C.clipIntersection,y.displacementMap=C.displacementMap,y.displacementScale=C.displacementScale,y.displacementBias=C.displacementBias,y.wireframeLinewidth=C.wireframeLinewidth,y.linewidth=C.linewidth,D.isPointLight===!0&&y.isMeshDistanceMaterial===!0){const W=i.properties.get(y);W.light=D}return y}function S(w,C,D,b,y){if(w.visible===!1)return;if(w.layers.test(C.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&y===ln)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,w.matrixWorld);const H=e.update(w),$=w.material;if(Array.isArray($)){const J=H.groups;for(let N=0,Q=J.length;N<Q;N++){const V=J[N],ie=$[V.materialIndex];if(ie&&ie.visible){const he=M(w,ie,b,y);w.onBeforeShadow(i,w,C,D,H,he,V),i.renderBufferDirect(D,null,H,he,w,V),w.onAfterShadow(i,w,C,D,H,he,V)}}}else if($.visible){const J=M(w,$,b,y);w.onBeforeShadow(i,w,C,D,H,J,null),i.renderBufferDirect(D,null,H,J,w,null),w.onAfterShadow(i,w,C,D,H,J,null)}}const W=w.children;for(let H=0,$=W.length;H<$;H++)S(W[H],C,D,b,y)}function A(w){w.target.removeEventListener("dispose",A);for(const D in c){const b=c[D],y=w.target.uuid;y in b&&(b[y].dispose(),delete b[y])}}}const Ym={[ys]:Ss,[Ms]:Ts,[bs]:ws,[si]:Es,[Ss]:ys,[Ts]:Ms,[ws]:bs,[Es]:si};function jm(i,e){function t(){let P=!1;const ae=new at;let X=null;const Z=new at(0,0,0,0);return{setMask:function(ue){X!==ue&&!P&&(i.colorMask(ue,ue,ue,ue),X=ue)},setLocked:function(ue){P=ue},setClear:function(ue,de,Le,ot,Et){Et===!0&&(ue*=ot,de*=ot,Le*=ot),ae.set(ue,de,Le,ot),Z.equals(ae)===!1&&(i.clearColor(ue,de,Le,ot),Z.copy(ae))},reset:function(){P=!1,X=null,Z.set(-1,0,0,0)}}}function n(){let P=!1,ae=!1,X=null,Z=null,ue=null;return{setReversed:function(de){if(ae!==de){const Le=e.get("EXT_clip_control");ae?Le.clipControlEXT(Le.LOWER_LEFT_EXT,Le.ZERO_TO_ONE_EXT):Le.clipControlEXT(Le.LOWER_LEFT_EXT,Le.NEGATIVE_ONE_TO_ONE_EXT);const ot=ue;ue=null,this.setClear(ot)}ae=de},getReversed:function(){return ae},setTest:function(de){de?le(i.DEPTH_TEST):Te(i.DEPTH_TEST)},setMask:function(de){X!==de&&!P&&(i.depthMask(de),X=de)},setFunc:function(de){if(ae&&(de=Ym[de]),Z!==de){switch(de){case ys:i.depthFunc(i.NEVER);break;case Ss:i.depthFunc(i.ALWAYS);break;case Ms:i.depthFunc(i.LESS);break;case si:i.depthFunc(i.LEQUAL);break;case bs:i.depthFunc(i.EQUAL);break;case Es:i.depthFunc(i.GEQUAL);break;case Ts:i.depthFunc(i.GREATER);break;case ws:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Z=de}},setLocked:function(de){P=de},setClear:function(de){ue!==de&&(ae&&(de=1-de),i.clearDepth(de),ue=de)},reset:function(){P=!1,X=null,Z=null,ue=null,ae=!1}}}function r(){let P=!1,ae=null,X=null,Z=null,ue=null,de=null,Le=null,ot=null,Et=null;return{setTest:function(Ze){P||(Ze?le(i.STENCIL_TEST):Te(i.STENCIL_TEST))},setMask:function(Ze){ae!==Ze&&!P&&(i.stencilMask(Ze),ae=Ze)},setFunc:function(Ze,Qt,xn){(X!==Ze||Z!==Qt||ue!==xn)&&(i.stencilFunc(Ze,Qt,xn),X=Ze,Z=Qt,ue=xn)},setOp:function(Ze,Qt,xn){(de!==Ze||Le!==Qt||ot!==xn)&&(i.stencilOp(Ze,Qt,xn),de=Ze,Le=Qt,ot=xn)},setLocked:function(Ze){P=Ze},setClear:function(Ze){Et!==Ze&&(i.clearStencil(Ze),Et=Ze)},reset:function(){P=!1,ae=null,X=null,Z=null,ue=null,de=null,Le=null,ot=null,Et=null}}}const s=new t,a=new n,o=new r,l=new WeakMap,c=new WeakMap;let d={},h={},p=new WeakMap,u=[],g=null,_=!1,m=null,f=null,E=null,M=null,S=null,A=null,w=null,C=new Ne(0,0,0),D=0,b=!1,y=null,I=null,W=null,H=null,$=null;const J=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let N=!1,Q=0;const V=i.getParameter(i.VERSION);V.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(V)[1]),N=Q>=1):V.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),N=Q>=2);let ie=null,he={};const Se=i.getParameter(i.SCISSOR_BOX),Fe=i.getParameter(i.VIEWPORT),Qe=new at().fromArray(Se),j=new at().fromArray(Fe);function re(P,ae,X,Z){const ue=new Uint8Array(4),de=i.createTexture();i.bindTexture(P,de),i.texParameteri(P,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(P,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Le=0;Le<X;Le++)P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY?i.texImage3D(ae,0,i.RGBA,1,1,Z,0,i.RGBA,i.UNSIGNED_BYTE,ue):i.texImage2D(ae+Le,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ue);return de}const xe={};xe[i.TEXTURE_2D]=re(i.TEXTURE_2D,i.TEXTURE_2D,1),xe[i.TEXTURE_CUBE_MAP]=re(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),xe[i.TEXTURE_2D_ARRAY]=re(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),xe[i.TEXTURE_3D]=re(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),le(i.DEPTH_TEST),a.setFunc(si),ke(!1),ze(Ko),le(i.CULL_FACE),R(Mn);function le(P){d[P]!==!0&&(i.enable(P),d[P]=!0)}function Te(P){d[P]!==!1&&(i.disable(P),d[P]=!1)}function qe(P,ae){return h[P]!==ae?(i.bindFramebuffer(P,ae),h[P]=ae,P===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=ae),P===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=ae),!0):!1}function Ae(P,ae){let X=u,Z=!1;if(P){X=p.get(ae),X===void 0&&(X=[],p.set(ae,X));const ue=P.textures;if(X.length!==ue.length||X[0]!==i.COLOR_ATTACHMENT0){for(let de=0,Le=ue.length;de<Le;de++)X[de]=i.COLOR_ATTACHMENT0+de;X.length=ue.length,Z=!0}}else X[0]!==i.BACK&&(X[0]=i.BACK,Z=!0);Z&&i.drawBuffers(X)}function ct(P){return g!==P?(i.useProgram(P),g=P,!0):!1}const st={[kn]:i.FUNC_ADD,[Ld]:i.FUNC_SUBTRACT,[Dd]:i.FUNC_REVERSE_SUBTRACT};st[Ud]=i.MIN,st[Nd]=i.MAX;const Be={[Fd]:i.ZERO,[Od]:i.ONE,[Bd]:i.SRC_COLOR,[xs]:i.SRC_ALPHA,[Wd]:i.SRC_ALPHA_SATURATE,[Gd]:i.DST_COLOR,[zd]:i.DST_ALPHA,[kd]:i.ONE_MINUS_SRC_COLOR,[vs]:i.ONE_MINUS_SRC_ALPHA,[Vd]:i.ONE_MINUS_DST_COLOR,[Hd]:i.ONE_MINUS_DST_ALPHA,[Xd]:i.CONSTANT_COLOR,[$d]:i.ONE_MINUS_CONSTANT_COLOR,[qd]:i.CONSTANT_ALPHA,[Yd]:i.ONE_MINUS_CONSTANT_ALPHA};function R(P,ae,X,Z,ue,de,Le,ot,Et,Ze){if(P===Mn){_===!0&&(Te(i.BLEND),_=!1);return}if(_===!1&&(le(i.BLEND),_=!0),P!==Pd){if(P!==m||Ze!==b){if((f!==kn||S!==kn)&&(i.blendEquation(i.FUNC_ADD),f=kn,S=kn),Ze)switch(P){case ri:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Qo:i.blendFunc(i.ONE,i.ONE);break;case el:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case tl:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",P);break}else switch(P){case ri:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Qo:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case el:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case tl:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",P);break}E=null,M=null,A=null,w=null,C.set(0,0,0),D=0,m=P,b=Ze}return}ue=ue||ae,de=de||X,Le=Le||Z,(ae!==f||ue!==S)&&(i.blendEquationSeparate(st[ae],st[ue]),f=ae,S=ue),(X!==E||Z!==M||de!==A||Le!==w)&&(i.blendFuncSeparate(Be[X],Be[Z],Be[de],Be[Le]),E=X,M=Z,A=de,w=Le),(ot.equals(C)===!1||Et!==D)&&(i.blendColor(ot.r,ot.g,ot.b,Et),C.copy(ot),D=Et),m=P,b=!1}function zt(P,ae){P.side===Wt?Te(i.CULL_FACE):le(i.CULL_FACE);let X=P.side===At;ae&&(X=!X),ke(X),P.blending===ri&&P.transparent===!1?R(Mn):R(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),a.setFunc(P.depthFunc),a.setTest(P.depthTest),a.setMask(P.depthWrite),s.setMask(P.colorWrite);const Z=P.stencilWrite;o.setTest(Z),Z&&(o.setMask(P.stencilWriteMask),o.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),o.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),nt(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?le(i.SAMPLE_ALPHA_TO_COVERAGE):Te(i.SAMPLE_ALPHA_TO_COVERAGE)}function ke(P){y!==P&&(P?i.frontFace(i.CW):i.frontFace(i.CCW),y=P)}function ze(P){P!==Cd?(le(i.CULL_FACE),P!==I&&(P===Ko?i.cullFace(i.BACK):P===Id?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Te(i.CULL_FACE),I=P}function Me(P){P!==W&&(N&&i.lineWidth(P),W=P)}function nt(P,ae,X){P?(le(i.POLYGON_OFFSET_FILL),(H!==ae||$!==X)&&(i.polygonOffset(ae,X),H=ae,$=X)):Te(i.POLYGON_OFFSET_FILL)}function ye(P){P?le(i.SCISSOR_TEST):Te(i.SCISSOR_TEST)}function T(P){P===void 0&&(P=i.TEXTURE0+J-1),ie!==P&&(i.activeTexture(P),ie=P)}function x(P,ae,X){X===void 0&&(ie===null?X=i.TEXTURE0+J-1:X=ie);let Z=he[X];Z===void 0&&(Z={type:void 0,texture:void 0},he[X]=Z),(Z.type!==P||Z.texture!==ae)&&(ie!==X&&(i.activeTexture(X),ie=X),i.bindTexture(P,ae||xe[P]),Z.type=P,Z.texture=ae)}function O(){const P=he[ie];P!==void 0&&P.type!==void 0&&(i.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function K(){try{i.compressedTexImage2D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function ee(){try{i.compressedTexImage3D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function Y(){try{i.texSubImage2D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function ve(){try{i.texSubImage3D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function ce(){try{i.compressedTexSubImage2D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function pe(){try{i.compressedTexSubImage3D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function Ge(){try{i.texStorage2D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function ne(){try{i.texStorage3D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function me(){try{i.texImage2D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function we(){try{i.texImage3D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function Re(P){Qe.equals(P)===!1&&(i.scissor(P.x,P.y,P.z,P.w),Qe.copy(P))}function ge(P){j.equals(P)===!1&&(i.viewport(P.x,P.y,P.z,P.w),j.copy(P))}function He(P,ae){let X=c.get(ae);X===void 0&&(X=new WeakMap,c.set(ae,X));let Z=X.get(P);Z===void 0&&(Z=i.getUniformBlockIndex(ae,P.name),X.set(P,Z))}function Ue(P,ae){const Z=c.get(ae).get(P);l.get(ae)!==Z&&(i.uniformBlockBinding(ae,Z,P.__bindingPointIndex),l.set(ae,Z))}function et(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),d={},ie=null,he={},h={},p=new WeakMap,u=[],g=null,_=!1,m=null,f=null,E=null,M=null,S=null,A=null,w=null,C=new Ne(0,0,0),D=0,b=!1,y=null,I=null,W=null,H=null,$=null,Qe.set(0,0,i.canvas.width,i.canvas.height),j.set(0,0,i.canvas.width,i.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:le,disable:Te,bindFramebuffer:qe,drawBuffers:Ae,useProgram:ct,setBlending:R,setMaterial:zt,setFlipSided:ke,setCullFace:ze,setLineWidth:Me,setPolygonOffset:nt,setScissorTest:ye,activeTexture:T,bindTexture:x,unbindTexture:O,compressedTexImage2D:K,compressedTexImage3D:ee,texImage2D:me,texImage3D:we,updateUBOMapping:He,uniformBlockBinding:Ue,texStorage2D:Ge,texStorage3D:ne,texSubImage2D:Y,texSubImage3D:ve,compressedTexSubImage2D:ce,compressedTexSubImage3D:pe,scissor:Re,viewport:ge,reset:et}}function Km(i,e,t,n,r,s,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new We,d=new WeakMap;let h;const p=new WeakMap;let u=!1;try{u=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(T,x){return u?new OffscreenCanvas(T,x):Yi("canvas")}function _(T,x,O){let K=1;const ee=ye(T);if((ee.width>O||ee.height>O)&&(K=O/Math.max(ee.width,ee.height)),K<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){const Y=Math.floor(K*ee.width),ve=Math.floor(K*ee.height);h===void 0&&(h=g(Y,ve));const ce=x?g(Y,ve):h;return ce.width=Y,ce.height=ve,ce.getContext("2d").drawImage(T,0,0,Y,ve),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ee.width+"x"+ee.height+") to ("+Y+"x"+ve+")."),ce}else return"data"in T&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ee.width+"x"+ee.height+")."),T;return T}function m(T){return T.generateMipmaps}function f(T){i.generateMipmap(T)}function E(T){return T.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?i.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(T,x,O,K,ee=!1){if(T!==null){if(i[T]!==void 0)return i[T];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let Y=x;if(x===i.RED&&(O===i.FLOAT&&(Y=i.R32F),O===i.HALF_FLOAT&&(Y=i.R16F),O===i.UNSIGNED_BYTE&&(Y=i.R8)),x===i.RED_INTEGER&&(O===i.UNSIGNED_BYTE&&(Y=i.R8UI),O===i.UNSIGNED_SHORT&&(Y=i.R16UI),O===i.UNSIGNED_INT&&(Y=i.R32UI),O===i.BYTE&&(Y=i.R8I),O===i.SHORT&&(Y=i.R16I),O===i.INT&&(Y=i.R32I)),x===i.RG&&(O===i.FLOAT&&(Y=i.RG32F),O===i.HALF_FLOAT&&(Y=i.RG16F),O===i.UNSIGNED_BYTE&&(Y=i.RG8)),x===i.RG_INTEGER&&(O===i.UNSIGNED_BYTE&&(Y=i.RG8UI),O===i.UNSIGNED_SHORT&&(Y=i.RG16UI),O===i.UNSIGNED_INT&&(Y=i.RG32UI),O===i.BYTE&&(Y=i.RG8I),O===i.SHORT&&(Y=i.RG16I),O===i.INT&&(Y=i.RG32I)),x===i.RGB_INTEGER&&(O===i.UNSIGNED_BYTE&&(Y=i.RGB8UI),O===i.UNSIGNED_SHORT&&(Y=i.RGB16UI),O===i.UNSIGNED_INT&&(Y=i.RGB32UI),O===i.BYTE&&(Y=i.RGB8I),O===i.SHORT&&(Y=i.RGB16I),O===i.INT&&(Y=i.RGB32I)),x===i.RGBA_INTEGER&&(O===i.UNSIGNED_BYTE&&(Y=i.RGBA8UI),O===i.UNSIGNED_SHORT&&(Y=i.RGBA16UI),O===i.UNSIGNED_INT&&(Y=i.RGBA32UI),O===i.BYTE&&(Y=i.RGBA8I),O===i.SHORT&&(Y=i.RGBA16I),O===i.INT&&(Y=i.RGBA32I)),x===i.RGB&&O===i.UNSIGNED_INT_5_9_9_9_REV&&(Y=i.RGB9_E5),x===i.RGBA){const ve=ee?Sr:Xe.getTransfer(K);O===i.FLOAT&&(Y=i.RGBA32F),O===i.HALF_FLOAT&&(Y=i.RGBA16F),O===i.UNSIGNED_BYTE&&(Y=ve===Je?i.SRGB8_ALPHA8:i.RGBA8),O===i.UNSIGNED_SHORT_4_4_4_4&&(Y=i.RGBA4),O===i.UNSIGNED_SHORT_5_5_5_1&&(Y=i.RGB5_A1)}return(Y===i.R16F||Y===i.R32F||Y===i.RG16F||Y===i.RG32F||Y===i.RGBA16F||Y===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Y}function S(T,x){let O;return T?x===null||x===Hn||x===li?O=i.DEPTH24_STENCIL8:x===dn?O=i.DEPTH32F_STENCIL8:x===Wi&&(O=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===Hn||x===li?O=i.DEPTH_COMPONENT24:x===dn?O=i.DEPTH_COMPONENT32F:x===Wi&&(O=i.DEPTH_COMPONENT16),O}function A(T,x){return m(T)===!0||T.isFramebufferTexture&&T.minFilter!==Xt&&T.minFilter!==$t?Math.log2(Math.max(x.width,x.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?x.mipmaps.length:1}function w(T){const x=T.target;x.removeEventListener("dispose",w),D(x),x.isVideoTexture&&d.delete(x)}function C(T){const x=T.target;x.removeEventListener("dispose",C),y(x)}function D(T){const x=n.get(T);if(x.__webglInit===void 0)return;const O=T.source,K=p.get(O);if(K){const ee=K[x.__cacheKey];ee.usedTimes--,ee.usedTimes===0&&b(T),Object.keys(K).length===0&&p.delete(O)}n.remove(T)}function b(T){const x=n.get(T);i.deleteTexture(x.__webglTexture);const O=T.source,K=p.get(O);delete K[x.__cacheKey],a.memory.textures--}function y(T){const x=n.get(T);if(T.depthTexture&&(T.depthTexture.dispose(),n.remove(T.depthTexture)),T.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(x.__webglFramebuffer[K]))for(let ee=0;ee<x.__webglFramebuffer[K].length;ee++)i.deleteFramebuffer(x.__webglFramebuffer[K][ee]);else i.deleteFramebuffer(x.__webglFramebuffer[K]);x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer[K])}else{if(Array.isArray(x.__webglFramebuffer))for(let K=0;K<x.__webglFramebuffer.length;K++)i.deleteFramebuffer(x.__webglFramebuffer[K]);else i.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&i.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let K=0;K<x.__webglColorRenderbuffer.length;K++)x.__webglColorRenderbuffer[K]&&i.deleteRenderbuffer(x.__webglColorRenderbuffer[K]);x.__webglDepthRenderbuffer&&i.deleteRenderbuffer(x.__webglDepthRenderbuffer)}const O=T.textures;for(let K=0,ee=O.length;K<ee;K++){const Y=n.get(O[K]);Y.__webglTexture&&(i.deleteTexture(Y.__webglTexture),a.memory.textures--),n.remove(O[K])}n.remove(T)}let I=0;function W(){I=0}function H(){const T=I;return T>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+r.maxTextures),I+=1,T}function $(T){const x=[];return x.push(T.wrapS),x.push(T.wrapT),x.push(T.wrapR||0),x.push(T.magFilter),x.push(T.minFilter),x.push(T.anisotropy),x.push(T.internalFormat),x.push(T.format),x.push(T.type),x.push(T.generateMipmaps),x.push(T.premultiplyAlpha),x.push(T.flipY),x.push(T.unpackAlignment),x.push(T.colorSpace),x.join()}function J(T,x){const O=n.get(T);if(T.isVideoTexture&&Me(T),T.isRenderTargetTexture===!1&&T.version>0&&O.__version!==T.version){const K=T.image;if(K===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(K.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{j(O,T,x);return}}t.bindTexture(i.TEXTURE_2D,O.__webglTexture,i.TEXTURE0+x)}function N(T,x){const O=n.get(T);if(T.version>0&&O.__version!==T.version){j(O,T,x);return}t.bindTexture(i.TEXTURE_2D_ARRAY,O.__webglTexture,i.TEXTURE0+x)}function Q(T,x){const O=n.get(T);if(T.version>0&&O.__version!==T.version){j(O,T,x);return}t.bindTexture(i.TEXTURE_3D,O.__webglTexture,i.TEXTURE0+x)}function V(T,x){const O=n.get(T);if(T.version>0&&O.__version!==T.version){re(O,T,x);return}t.bindTexture(i.TEXTURE_CUBE_MAP,O.__webglTexture,i.TEXTURE0+x)}const ie={[Cs]:i.REPEAT,[zn]:i.CLAMP_TO_EDGE,[Is]:i.MIRRORED_REPEAT},he={[Xt]:i.NEAREST,[iu]:i.NEAREST_MIPMAP_NEAREST,[mr]:i.NEAREST_MIPMAP_LINEAR,[$t]:i.LINEAR,[Ps]:i.LINEAR_MIPMAP_NEAREST,[En]:i.LINEAR_MIPMAP_LINEAR},Se={[ou]:i.NEVER,[fu]:i.ALWAYS,[lu]:i.LESS,[_l]:i.LEQUAL,[cu]:i.EQUAL,[hu]:i.GEQUAL,[du]:i.GREATER,[uu]:i.NOTEQUAL};function Fe(T,x){if(x.type===dn&&e.has("OES_texture_float_linear")===!1&&(x.magFilter===$t||x.magFilter===Ps||x.magFilter===mr||x.magFilter===En||x.minFilter===$t||x.minFilter===Ps||x.minFilter===mr||x.minFilter===En)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(T,i.TEXTURE_WRAP_S,ie[x.wrapS]),i.texParameteri(T,i.TEXTURE_WRAP_T,ie[x.wrapT]),(T===i.TEXTURE_3D||T===i.TEXTURE_2D_ARRAY)&&i.texParameteri(T,i.TEXTURE_WRAP_R,ie[x.wrapR]),i.texParameteri(T,i.TEXTURE_MAG_FILTER,he[x.magFilter]),i.texParameteri(T,i.TEXTURE_MIN_FILTER,he[x.minFilter]),x.compareFunction&&(i.texParameteri(T,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(T,i.TEXTURE_COMPARE_FUNC,Se[x.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===Xt||x.minFilter!==mr&&x.minFilter!==En||x.type===dn&&e.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||n.get(x).__currentAnisotropy){const O=e.get("EXT_texture_filter_anisotropic");i.texParameterf(T,O.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,r.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy}}}function Qe(T,x){let O=!1;T.__webglInit===void 0&&(T.__webglInit=!0,x.addEventListener("dispose",w));const K=x.source;let ee=p.get(K);ee===void 0&&(ee={},p.set(K,ee));const Y=$(x);if(Y!==T.__cacheKey){ee[Y]===void 0&&(ee[Y]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,O=!0),ee[Y].usedTimes++;const ve=ee[T.__cacheKey];ve!==void 0&&(ee[T.__cacheKey].usedTimes--,ve.usedTimes===0&&b(x)),T.__cacheKey=Y,T.__webglTexture=ee[Y].texture}return O}function j(T,x,O){let K=i.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(K=i.TEXTURE_2D_ARRAY),x.isData3DTexture&&(K=i.TEXTURE_3D);const ee=Qe(T,x),Y=x.source;t.bindTexture(K,T.__webglTexture,i.TEXTURE0+O);const ve=n.get(Y);if(Y.version!==ve.__version||ee===!0){t.activeTexture(i.TEXTURE0+O);const ce=Xe.getPrimaries(Xe.workingColorSpace),pe=x.colorSpace===Tn?null:Xe.getPrimaries(x.colorSpace),Ge=x.colorSpace===Tn||ce===pe?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ge);let ne=_(x.image,!1,r.maxTextureSize);ne=nt(x,ne);const me=s.convert(x.format,x.colorSpace),we=s.convert(x.type);let Re=M(x.internalFormat,me,we,x.colorSpace,x.isVideoTexture);Fe(K,x);let ge;const He=x.mipmaps,Ue=x.isVideoTexture!==!0,et=ve.__version===void 0||ee===!0,P=Y.dataReady,ae=A(x,ne);if(x.isDepthTexture)Re=S(x.format===di,x.type),et&&(Ue?t.texStorage2D(i.TEXTURE_2D,1,Re,ne.width,ne.height):t.texImage2D(i.TEXTURE_2D,0,Re,ne.width,ne.height,0,me,we,null));else if(x.isDataTexture)if(He.length>0){Ue&&et&&t.texStorage2D(i.TEXTURE_2D,ae,Re,He[0].width,He[0].height);for(let X=0,Z=He.length;X<Z;X++)ge=He[X],Ue?P&&t.texSubImage2D(i.TEXTURE_2D,X,0,0,ge.width,ge.height,me,we,ge.data):t.texImage2D(i.TEXTURE_2D,X,Re,ge.width,ge.height,0,me,we,ge.data);x.generateMipmaps=!1}else Ue?(et&&t.texStorage2D(i.TEXTURE_2D,ae,Re,ne.width,ne.height),P&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ne.width,ne.height,me,we,ne.data)):t.texImage2D(i.TEXTURE_2D,0,Re,ne.width,ne.height,0,me,we,ne.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){Ue&&et&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ae,Re,He[0].width,He[0].height,ne.depth);for(let X=0,Z=He.length;X<Z;X++)if(ge=He[X],x.format!==qt)if(me!==null)if(Ue){if(P)if(x.layerUpdates.size>0){const ue=sc(ge.width,ge.height,x.format,x.type);for(const de of x.layerUpdates){const Le=ge.data.subarray(de*ue/ge.data.BYTES_PER_ELEMENT,(de+1)*ue/ge.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,X,0,0,de,ge.width,ge.height,1,me,Le)}x.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,X,0,0,0,ge.width,ge.height,ne.depth,me,ge.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,X,Re,ge.width,ge.height,ne.depth,0,ge.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ue?P&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,X,0,0,0,ge.width,ge.height,ne.depth,me,we,ge.data):t.texImage3D(i.TEXTURE_2D_ARRAY,X,Re,ge.width,ge.height,ne.depth,0,me,we,ge.data)}else{Ue&&et&&t.texStorage2D(i.TEXTURE_2D,ae,Re,He[0].width,He[0].height);for(let X=0,Z=He.length;X<Z;X++)ge=He[X],x.format!==qt?me!==null?Ue?P&&t.compressedTexSubImage2D(i.TEXTURE_2D,X,0,0,ge.width,ge.height,me,ge.data):t.compressedTexImage2D(i.TEXTURE_2D,X,Re,ge.width,ge.height,0,ge.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ue?P&&t.texSubImage2D(i.TEXTURE_2D,X,0,0,ge.width,ge.height,me,we,ge.data):t.texImage2D(i.TEXTURE_2D,X,Re,ge.width,ge.height,0,me,we,ge.data)}else if(x.isDataArrayTexture)if(Ue){if(et&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ae,Re,ne.width,ne.height,ne.depth),P)if(x.layerUpdates.size>0){const X=sc(ne.width,ne.height,x.format,x.type);for(const Z of x.layerUpdates){const ue=ne.data.subarray(Z*X/ne.data.BYTES_PER_ELEMENT,(Z+1)*X/ne.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Z,ne.width,ne.height,1,me,we,ue)}x.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ne.width,ne.height,ne.depth,me,we,ne.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Re,ne.width,ne.height,ne.depth,0,me,we,ne.data);else if(x.isData3DTexture)Ue?(et&&t.texStorage3D(i.TEXTURE_3D,ae,Re,ne.width,ne.height,ne.depth),P&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ne.width,ne.height,ne.depth,me,we,ne.data)):t.texImage3D(i.TEXTURE_3D,0,Re,ne.width,ne.height,ne.depth,0,me,we,ne.data);else if(x.isFramebufferTexture){if(et)if(Ue)t.texStorage2D(i.TEXTURE_2D,ae,Re,ne.width,ne.height);else{let X=ne.width,Z=ne.height;for(let ue=0;ue<ae;ue++)t.texImage2D(i.TEXTURE_2D,ue,Re,X,Z,0,me,we,null),X>>=1,Z>>=1}}else if(He.length>0){if(Ue&&et){const X=ye(He[0]);t.texStorage2D(i.TEXTURE_2D,ae,Re,X.width,X.height)}for(let X=0,Z=He.length;X<Z;X++)ge=He[X],Ue?P&&t.texSubImage2D(i.TEXTURE_2D,X,0,0,me,we,ge):t.texImage2D(i.TEXTURE_2D,X,Re,me,we,ge);x.generateMipmaps=!1}else if(Ue){if(et){const X=ye(ne);t.texStorage2D(i.TEXTURE_2D,ae,Re,X.width,X.height)}P&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,me,we,ne)}else t.texImage2D(i.TEXTURE_2D,0,Re,me,we,ne);m(x)&&f(K),ve.__version=Y.version,x.onUpdate&&x.onUpdate(x)}T.__version=x.version}function re(T,x,O){if(x.image.length!==6)return;const K=Qe(T,x),ee=x.source;t.bindTexture(i.TEXTURE_CUBE_MAP,T.__webglTexture,i.TEXTURE0+O);const Y=n.get(ee);if(ee.version!==Y.__version||K===!0){t.activeTexture(i.TEXTURE0+O);const ve=Xe.getPrimaries(Xe.workingColorSpace),ce=x.colorSpace===Tn?null:Xe.getPrimaries(x.colorSpace),pe=x.colorSpace===Tn||ve===ce?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,pe);const Ge=x.isCompressedTexture||x.image[0].isCompressedTexture,ne=x.image[0]&&x.image[0].isDataTexture,me=[];for(let Z=0;Z<6;Z++)!Ge&&!ne?me[Z]=_(x.image[Z],!0,r.maxCubemapSize):me[Z]=ne?x.image[Z].image:x.image[Z],me[Z]=nt(x,me[Z]);const we=me[0],Re=s.convert(x.format,x.colorSpace),ge=s.convert(x.type),He=M(x.internalFormat,Re,ge,x.colorSpace),Ue=x.isVideoTexture!==!0,et=Y.__version===void 0||K===!0,P=ee.dataReady;let ae=A(x,we);Fe(i.TEXTURE_CUBE_MAP,x);let X;if(Ge){Ue&&et&&t.texStorage2D(i.TEXTURE_CUBE_MAP,ae,He,we.width,we.height);for(let Z=0;Z<6;Z++){X=me[Z].mipmaps;for(let ue=0;ue<X.length;ue++){const de=X[ue];x.format!==qt?Re!==null?Ue?P&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ue,0,0,de.width,de.height,Re,de.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ue,He,de.width,de.height,0,de.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ue?P&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ue,0,0,de.width,de.height,Re,ge,de.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ue,He,de.width,de.height,0,Re,ge,de.data)}}}else{if(X=x.mipmaps,Ue&&et){X.length>0&&ae++;const Z=ye(me[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,ae,He,Z.width,Z.height)}for(let Z=0;Z<6;Z++)if(ne){Ue?P&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,me[Z].width,me[Z].height,Re,ge,me[Z].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,He,me[Z].width,me[Z].height,0,Re,ge,me[Z].data);for(let ue=0;ue<X.length;ue++){const Le=X[ue].image[Z].image;Ue?P&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ue+1,0,0,Le.width,Le.height,Re,ge,Le.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ue+1,He,Le.width,Le.height,0,Re,ge,Le.data)}}else{Ue?P&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,Re,ge,me[Z]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,He,Re,ge,me[Z]);for(let ue=0;ue<X.length;ue++){const de=X[ue];Ue?P&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ue+1,0,0,Re,ge,de.image[Z]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ue+1,He,Re,ge,de.image[Z])}}}m(x)&&f(i.TEXTURE_CUBE_MAP),Y.__version=ee.version,x.onUpdate&&x.onUpdate(x)}T.__version=x.version}function xe(T,x,O,K,ee,Y){const ve=s.convert(O.format,O.colorSpace),ce=s.convert(O.type),pe=M(O.internalFormat,ve,ce,O.colorSpace),Ge=n.get(x),ne=n.get(O);if(ne.__renderTarget=x,!Ge.__hasExternalTextures){const me=Math.max(1,x.width>>Y),we=Math.max(1,x.height>>Y);ee===i.TEXTURE_3D||ee===i.TEXTURE_2D_ARRAY?t.texImage3D(ee,Y,pe,me,we,x.depth,0,ve,ce,null):t.texImage2D(ee,Y,pe,me,we,0,ve,ce,null)}t.bindFramebuffer(i.FRAMEBUFFER,T),ze(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,K,ee,ne.__webglTexture,0,ke(x)):(ee===i.TEXTURE_2D||ee>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ee<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,K,ee,ne.__webglTexture,Y),t.bindFramebuffer(i.FRAMEBUFFER,null)}function le(T,x,O){if(i.bindRenderbuffer(i.RENDERBUFFER,T),x.depthBuffer){const K=x.depthTexture,ee=K&&K.isDepthTexture?K.type:null,Y=S(x.stencilBuffer,ee),ve=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ce=ke(x);ze(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ce,Y,x.width,x.height):O?i.renderbufferStorageMultisample(i.RENDERBUFFER,ce,Y,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,Y,x.width,x.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ve,i.RENDERBUFFER,T)}else{const K=x.textures;for(let ee=0;ee<K.length;ee++){const Y=K[ee],ve=s.convert(Y.format,Y.colorSpace),ce=s.convert(Y.type),pe=M(Y.internalFormat,ve,ce,Y.colorSpace),Ge=ke(x);O&&ze(x)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ge,pe,x.width,x.height):ze(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ge,pe,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,pe,x.width,x.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Te(T,x){if(x&&x.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,T),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const K=n.get(x.depthTexture);K.__renderTarget=x,(!K.__webglTexture||x.depthTexture.image.width!==x.width||x.depthTexture.image.height!==x.height)&&(x.depthTexture.image.width=x.width,x.depthTexture.image.height=x.height,x.depthTexture.needsUpdate=!0),J(x.depthTexture,0);const ee=K.__webglTexture,Y=ke(x);if(x.depthTexture.format===ci)ze(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ee,0,Y):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ee,0);else if(x.depthTexture.format===di)ze(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ee,0,Y):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ee,0);else throw new Error("Unknown depthTexture format")}function qe(T){const x=n.get(T),O=T.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==T.depthTexture){const K=T.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),K){const ee=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,K.removeEventListener("dispose",ee)};K.addEventListener("dispose",ee),x.__depthDisposeCallback=ee}x.__boundDepthTexture=K}if(T.depthTexture&&!x.__autoAllocateDepthBuffer){if(O)throw new Error("target.depthTexture not supported in Cube render targets");Te(x.__webglFramebuffer,T)}else if(O){x.__webglDepthbuffer=[];for(let K=0;K<6;K++)if(t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[K]),x.__webglDepthbuffer[K]===void 0)x.__webglDepthbuffer[K]=i.createRenderbuffer(),le(x.__webglDepthbuffer[K],T,!1);else{const ee=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Y=x.__webglDepthbuffer[K];i.bindRenderbuffer(i.RENDERBUFFER,Y),i.framebufferRenderbuffer(i.FRAMEBUFFER,ee,i.RENDERBUFFER,Y)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=i.createRenderbuffer(),le(x.__webglDepthbuffer,T,!1);else{const K=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ee=x.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ee),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,ee)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ae(T,x,O){const K=n.get(T);x!==void 0&&xe(K.__webglFramebuffer,T,T.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),O!==void 0&&qe(T)}function ct(T){const x=T.texture,O=n.get(T),K=n.get(x);T.addEventListener("dispose",C);const ee=T.textures,Y=T.isWebGLCubeRenderTarget===!0,ve=ee.length>1;if(ve||(K.__webglTexture===void 0&&(K.__webglTexture=i.createTexture()),K.__version=x.version,a.memory.textures++),Y){O.__webglFramebuffer=[];for(let ce=0;ce<6;ce++)if(x.mipmaps&&x.mipmaps.length>0){O.__webglFramebuffer[ce]=[];for(let pe=0;pe<x.mipmaps.length;pe++)O.__webglFramebuffer[ce][pe]=i.createFramebuffer()}else O.__webglFramebuffer[ce]=i.createFramebuffer()}else{if(x.mipmaps&&x.mipmaps.length>0){O.__webglFramebuffer=[];for(let ce=0;ce<x.mipmaps.length;ce++)O.__webglFramebuffer[ce]=i.createFramebuffer()}else O.__webglFramebuffer=i.createFramebuffer();if(ve)for(let ce=0,pe=ee.length;ce<pe;ce++){const Ge=n.get(ee[ce]);Ge.__webglTexture===void 0&&(Ge.__webglTexture=i.createTexture(),a.memory.textures++)}if(T.samples>0&&ze(T)===!1){O.__webglMultisampledFramebuffer=i.createFramebuffer(),O.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let ce=0;ce<ee.length;ce++){const pe=ee[ce];O.__webglColorRenderbuffer[ce]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,O.__webglColorRenderbuffer[ce]);const Ge=s.convert(pe.format,pe.colorSpace),ne=s.convert(pe.type),me=M(pe.internalFormat,Ge,ne,pe.colorSpace,T.isXRRenderTarget===!0),we=ke(T);i.renderbufferStorageMultisample(i.RENDERBUFFER,we,me,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ce,i.RENDERBUFFER,O.__webglColorRenderbuffer[ce])}i.bindRenderbuffer(i.RENDERBUFFER,null),T.depthBuffer&&(O.__webglDepthRenderbuffer=i.createRenderbuffer(),le(O.__webglDepthRenderbuffer,T,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Y){t.bindTexture(i.TEXTURE_CUBE_MAP,K.__webglTexture),Fe(i.TEXTURE_CUBE_MAP,x);for(let ce=0;ce<6;ce++)if(x.mipmaps&&x.mipmaps.length>0)for(let pe=0;pe<x.mipmaps.length;pe++)xe(O.__webglFramebuffer[ce][pe],T,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,pe);else xe(O.__webglFramebuffer[ce],T,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0);m(x)&&f(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ve){for(let ce=0,pe=ee.length;ce<pe;ce++){const Ge=ee[ce],ne=n.get(Ge);t.bindTexture(i.TEXTURE_2D,ne.__webglTexture),Fe(i.TEXTURE_2D,Ge),xe(O.__webglFramebuffer,T,Ge,i.COLOR_ATTACHMENT0+ce,i.TEXTURE_2D,0),m(Ge)&&f(i.TEXTURE_2D)}t.unbindTexture()}else{let ce=i.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(ce=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ce,K.__webglTexture),Fe(ce,x),x.mipmaps&&x.mipmaps.length>0)for(let pe=0;pe<x.mipmaps.length;pe++)xe(O.__webglFramebuffer[pe],T,x,i.COLOR_ATTACHMENT0,ce,pe);else xe(O.__webglFramebuffer,T,x,i.COLOR_ATTACHMENT0,ce,0);m(x)&&f(ce),t.unbindTexture()}T.depthBuffer&&qe(T)}function st(T){const x=T.textures;for(let O=0,K=x.length;O<K;O++){const ee=x[O];if(m(ee)){const Y=E(T),ve=n.get(ee).__webglTexture;t.bindTexture(Y,ve),f(Y),t.unbindTexture()}}}const Be=[],R=[];function zt(T){if(T.samples>0){if(ze(T)===!1){const x=T.textures,O=T.width,K=T.height;let ee=i.COLOR_BUFFER_BIT;const Y=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ve=n.get(T),ce=x.length>1;if(ce)for(let pe=0;pe<x.length;pe++)t.bindFramebuffer(i.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ve.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+pe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ve.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ve.__webglFramebuffer);for(let pe=0;pe<x.length;pe++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(ee|=i.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(ee|=i.STENCIL_BUFFER_BIT)),ce){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ve.__webglColorRenderbuffer[pe]);const Ge=n.get(x[pe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ge,0)}i.blitFramebuffer(0,0,O,K,0,0,O,K,ee,i.NEAREST),l===!0&&(Be.length=0,R.length=0,Be.push(i.COLOR_ATTACHMENT0+pe),T.depthBuffer&&T.resolveDepthBuffer===!1&&(Be.push(Y),R.push(Y),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,R)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Be))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ce)for(let pe=0;pe<x.length;pe++){t.bindFramebuffer(i.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pe,i.RENDERBUFFER,ve.__webglColorRenderbuffer[pe]);const Ge=n.get(x[pe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ve.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+pe,i.TEXTURE_2D,Ge,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ve.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.resolveDepthBuffer===!1&&l){const x=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[x])}}}function ke(T){return Math.min(r.maxSamples,T.samples)}function ze(T){const x=n.get(T);return T.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function Me(T){const x=a.render.frame;d.get(T)!==x&&(d.set(T,x),T.update())}function nt(T,x){const O=T.colorSpace,K=T.format,ee=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||O!==ui&&O!==Tn&&(Xe.getTransfer(O)===Je?(K!==qt||ee!==cn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",O)),x}function ye(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(c.width=T.naturalWidth||T.width,c.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(c.width=T.displayWidth,c.height=T.displayHeight):(c.width=T.width,c.height=T.height),c}this.allocateTextureUnit=H,this.resetTextureUnits=W,this.setTexture2D=J,this.setTexture2DArray=N,this.setTexture3D=Q,this.setTextureCube=V,this.rebindTextures=Ae,this.setupRenderTarget=ct,this.updateRenderTargetMipmap=st,this.updateMultisampleRenderTarget=zt,this.setupDepthRenderbuffer=qe,this.setupFrameBufferTexture=xe,this.useMultisampledRTT=ze}function Zm(i,e){function t(n,r=Tn){let s;const a=Xe.getTransfer(r);if(n===cn)return i.UNSIGNED_BYTE;if(n===Ds)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Us)return i.UNSIGNED_SHORT_5_5_5_1;if(n===ol)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===sl)return i.BYTE;if(n===al)return i.SHORT;if(n===Wi)return i.UNSIGNED_SHORT;if(n===Ls)return i.INT;if(n===Hn)return i.UNSIGNED_INT;if(n===dn)return i.FLOAT;if(n===Xi)return i.HALF_FLOAT;if(n===ll)return i.ALPHA;if(n===cl)return i.RGB;if(n===qt)return i.RGBA;if(n===dl)return i.LUMINANCE;if(n===ul)return i.LUMINANCE_ALPHA;if(n===ci)return i.DEPTH_COMPONENT;if(n===di)return i.DEPTH_STENCIL;if(n===hl)return i.RED;if(n===Ns)return i.RED_INTEGER;if(n===fl)return i.RG;if(n===Fs)return i.RG_INTEGER;if(n===Os)return i.RGBA_INTEGER;if(n===gr||n===_r||n===xr||n===vr)if(a===Je)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===gr)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===_r)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===xr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===vr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===gr)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===_r)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===xr)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===vr)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Bs||n===ks||n===zs||n===Hs)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Bs)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ks)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===zs)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Hs)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Gs||n===Vs||n===Ws)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Gs||n===Vs)return a===Je?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Ws)return a===Je?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Xs||n===$s||n===qs||n===Ys||n===js||n===Ks||n===Zs||n===Js||n===Qs||n===ea||n===ta||n===na||n===ia||n===ra)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Xs)return a===Je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===$s)return a===Je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===qs)return a===Je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ys)return a===Je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===js)return a===Je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ks)return a===Je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Zs)return a===Je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Js)return a===Je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Qs)return a===Je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ea)return a===Je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ta)return a===Je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===na)return a===Je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ia)return a===Je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ra)return a===Je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===yr||n===sa||n===aa)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===yr)return a===Je?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===sa)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===aa)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===pl||n===oa||n===la||n===ca)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===yr)return s.COMPRESSED_RED_RGTC1_EXT;if(n===oa)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===la)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ca)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===li?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const Jm=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Qm=`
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

}`;class eg{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){const r=new Mt,s=e.properties.get(r);s.__webglTexture=t.texture,(t.depthNear!==n.depthNear||t.depthFar!==n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new Pn({vertexShader:Jm,fragmentShader:Qm,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new xt(new Ii(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class tg extends fi{constructor(e,t){super();const n=this;let r=null,s=1,a=null,o="local-floor",l=1,c=null,d=null,h=null,p=null,u=null,g=null;const _=new eg,m=t.getContextAttributes();let f=null,E=null;const M=[],S=[],A=new We;let w=null;const C=new Bt;C.viewport=new at;const D=new Bt;D.viewport=new at;const b=[C,D],y=new th;let I=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let re=M[j];return re===void 0&&(re=new Da,M[j]=re),re.getTargetRaySpace()},this.getControllerGrip=function(j){let re=M[j];return re===void 0&&(re=new Da,M[j]=re),re.getGripSpace()},this.getHand=function(j){let re=M[j];return re===void 0&&(re=new Da,M[j]=re),re.getHandSpace()};function H(j){const re=S.indexOf(j.inputSource);if(re===-1)return;const xe=M[re];xe!==void 0&&(xe.update(j.inputSource,j.frame,c||a),xe.dispatchEvent({type:j.type,data:j.inputSource}))}function $(){r.removeEventListener("select",H),r.removeEventListener("selectstart",H),r.removeEventListener("selectend",H),r.removeEventListener("squeeze",H),r.removeEventListener("squeezestart",H),r.removeEventListener("squeezeend",H),r.removeEventListener("end",$),r.removeEventListener("inputsourceschange",J);for(let j=0;j<M.length;j++){const re=S[j];re!==null&&(S[j]=null,M[j].disconnect(re))}I=null,W=null,_.reset(),e.setRenderTarget(f),u=null,p=null,h=null,r=null,E=null,Qe.stop(),n.isPresenting=!1,e.setPixelRatio(w),e.setSize(A.width,A.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){s=j,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){o=j,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(j){c=j},this.getBaseLayer=function(){return p!==null?p:u},this.getBinding=function(){return h},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(j){if(r=j,r!==null){if(f=e.getRenderTarget(),r.addEventListener("select",H),r.addEventListener("selectstart",H),r.addEventListener("selectend",H),r.addEventListener("squeeze",H),r.addEventListener("squeezestart",H),r.addEventListener("squeezeend",H),r.addEventListener("end",$),r.addEventListener("inputsourceschange",J),m.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(A),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let xe=null,le=null,Te=null;m.depth&&(Te=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,xe=m.stencil?di:ci,le=m.stencil?li:Hn);const qe={colorFormat:t.RGBA8,depthFormat:Te,scaleFactor:s};h=new XRWebGLBinding(r,t),p=h.createProjectionLayer(qe),r.updateRenderState({layers:[p]}),e.setPixelRatio(1),e.setSize(p.textureWidth,p.textureHeight,!1),E=new Vn(p.textureWidth,p.textureHeight,{format:qt,type:cn,depthTexture:new Zl(p.textureWidth,p.textureHeight,le,void 0,void 0,void 0,void 0,void 0,void 0,xe),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}else{const xe={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};u=new XRWebGLLayer(r,t,xe),r.updateRenderState({baseLayer:u}),e.setPixelRatio(1),e.setSize(u.framebufferWidth,u.framebufferHeight,!1),E=new Vn(u.framebufferWidth,u.framebufferHeight,{format:qt,type:cn,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await r.requestReferenceSpace(o),Qe.setContext(r),Qe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function J(j){for(let re=0;re<j.removed.length;re++){const xe=j.removed[re],le=S.indexOf(xe);le>=0&&(S[le]=null,M[le].disconnect(xe))}for(let re=0;re<j.added.length;re++){const xe=j.added[re];let le=S.indexOf(xe);if(le===-1){for(let qe=0;qe<M.length;qe++)if(qe>=S.length){S.push(xe),le=qe;break}else if(S[qe]===null){S[qe]=xe,le=qe;break}if(le===-1)break}const Te=M[le];Te&&Te.connect(xe)}}const N=new F,Q=new F;function V(j,re,xe){N.setFromMatrixPosition(re.matrixWorld),Q.setFromMatrixPosition(xe.matrixWorld);const le=N.distanceTo(Q),Te=re.projectionMatrix.elements,qe=xe.projectionMatrix.elements,Ae=Te[14]/(Te[10]-1),ct=Te[14]/(Te[10]+1),st=(Te[9]+1)/Te[5],Be=(Te[9]-1)/Te[5],R=(Te[8]-1)/Te[0],zt=(qe[8]+1)/qe[0],ke=Ae*R,ze=Ae*zt,Me=le/(-R+zt),nt=Me*-R;if(re.matrixWorld.decompose(j.position,j.quaternion,j.scale),j.translateX(nt),j.translateZ(Me),j.matrixWorld.compose(j.position,j.quaternion,j.scale),j.matrixWorldInverse.copy(j.matrixWorld).invert(),Te[10]===-1)j.projectionMatrix.copy(re.projectionMatrix),j.projectionMatrixInverse.copy(re.projectionMatrixInverse);else{const ye=Ae+Me,T=ct+Me,x=ke-nt,O=ze+(le-nt),K=st*ct/T*ye,ee=Be*ct/T*ye;j.projectionMatrix.makePerspective(x,O,K,ee,ye,T),j.projectionMatrixInverse.copy(j.projectionMatrix).invert()}}function ie(j,re){re===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(re.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(r===null)return;let re=j.near,xe=j.far;_.texture!==null&&(_.depthNear>0&&(re=_.depthNear),_.depthFar>0&&(xe=_.depthFar)),y.near=D.near=C.near=re,y.far=D.far=C.far=xe,(I!==y.near||W!==y.far)&&(r.updateRenderState({depthNear:y.near,depthFar:y.far}),I=y.near,W=y.far),C.layers.mask=j.layers.mask|2,D.layers.mask=j.layers.mask|4,y.layers.mask=C.layers.mask|D.layers.mask;const le=j.parent,Te=y.cameras;ie(y,le);for(let qe=0;qe<Te.length;qe++)ie(Te[qe],le);Te.length===2?V(y,C,D):y.projectionMatrix.copy(C.projectionMatrix),he(j,y,le)};function he(j,re,xe){xe===null?j.matrix.copy(re.matrixWorld):(j.matrix.copy(xe.matrixWorld),j.matrix.invert(),j.matrix.multiply(re.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(re.projectionMatrix),j.projectionMatrixInverse.copy(re.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=ua*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(p===null&&u===null))return l},this.setFoveation=function(j){l=j,p!==null&&(p.fixedFoveation=j),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=j)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(y)};let Se=null;function Fe(j,re){if(d=re.getViewerPose(c||a),g=re,d!==null){const xe=d.views;u!==null&&(e.setRenderTargetFramebuffer(E,u.framebuffer),e.setRenderTarget(E));let le=!1;xe.length!==y.cameras.length&&(y.cameras.length=0,le=!0);for(let Ae=0;Ae<xe.length;Ae++){const ct=xe[Ae];let st=null;if(u!==null)st=u.getViewport(ct);else{const R=h.getViewSubImage(p,ct);st=R.viewport,Ae===0&&(e.setRenderTargetTextures(E,R.colorTexture,p.ignoreDepthValues?void 0:R.depthStencilTexture),e.setRenderTarget(E))}let Be=b[Ae];Be===void 0&&(Be=new Bt,Be.layers.enable(Ae),Be.viewport=new at,b[Ae]=Be),Be.matrix.fromArray(ct.transform.matrix),Be.matrix.decompose(Be.position,Be.quaternion,Be.scale),Be.projectionMatrix.fromArray(ct.projectionMatrix),Be.projectionMatrixInverse.copy(Be.projectionMatrix).invert(),Be.viewport.set(st.x,st.y,st.width,st.height),Ae===0&&(y.matrix.copy(Be.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),le===!0&&y.cameras.push(Be)}const Te=r.enabledFeatures;if(Te&&Te.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&h){const Ae=h.getDepthInformation(xe[0]);Ae&&Ae.isValid&&Ae.texture&&_.init(e,Ae,r.renderState)}}for(let xe=0;xe<M.length;xe++){const le=S[xe],Te=M[xe];le!==null&&Te!==void 0&&Te.update(le,re,c||a)}Se&&Se(j,re),re.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:re}),g=null}const Qe=new ac;Qe.setAnimationLoop(Fe),this.setAnimationLoop=function(j){Se=j},this.dispose=function(){}}}const Jn=new nn,ng=new rt;function ig(i,e){function t(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function n(m,f){f.color.getRGB(m.fogColor.value,Gl(i)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function r(m,f,E,M,S){f.isMeshBasicMaterial||f.isMeshLambertMaterial?s(m,f):f.isMeshToonMaterial?(s(m,f),h(m,f)):f.isMeshPhongMaterial?(s(m,f),d(m,f)):f.isMeshStandardMaterial?(s(m,f),p(m,f),f.isMeshPhysicalMaterial&&u(m,f,S)):f.isMeshMatcapMaterial?(s(m,f),g(m,f)):f.isMeshDepthMaterial?s(m,f):f.isMeshDistanceMaterial?(s(m,f),_(m,f)):f.isMeshNormalMaterial?s(m,f):f.isLineBasicMaterial?(a(m,f),f.isLineDashedMaterial&&o(m,f)):f.isPointsMaterial?l(m,f,E,M):f.isSpriteMaterial?c(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function s(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,t(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===At&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,t(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===At&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,t(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,t(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);const E=e.get(f),M=E.envMap,S=E.envMapRotation;M&&(m.envMap.value=M,Jn.copy(S),Jn.x*=-1,Jn.y*=-1,Jn.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Jn.y*=-1,Jn.z*=-1),m.envMapRotation.value.setFromMatrix4(ng.makeRotationFromEuler(Jn)),m.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,m.aoMapTransform))}function a(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform))}function o(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function l(m,f,E,M){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*E,m.scale.value=M*.5,f.map&&(m.map.value=f.map,t(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function c(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function d(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function h(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function p(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function u(m,f,E){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===At&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=E.texture,m.transmissionSamplerSize.value.set(E.width,E.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,f){f.matcap&&(m.matcap.value=f.matcap)}function _(m,f){const E=e.get(f).light;m.referencePosition.value.setFromMatrixPosition(E.matrixWorld),m.nearDistance.value=E.shadow.camera.near,m.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function rg(i,e,t,n){let r={},s={},a=[];const o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(E,M){const S=M.program;n.uniformBlockBinding(E,S)}function c(E,M){let S=r[E.id];S===void 0&&(g(E),S=d(E),r[E.id]=S,E.addEventListener("dispose",m));const A=M.program;n.updateUBOMapping(E,A);const w=e.render.frame;s[E.id]!==w&&(p(E),s[E.id]=w)}function d(E){const M=h();E.__bindingPointIndex=M;const S=i.createBuffer(),A=E.__size,w=E.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,A,w),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,M,S),S}function h(){for(let E=0;E<o;E++)if(a.indexOf(E)===-1)return a.push(E),E;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(E){const M=r[E.id],S=E.uniforms,A=E.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let w=0,C=S.length;w<C;w++){const D=Array.isArray(S[w])?S[w]:[S[w]];for(let b=0,y=D.length;b<y;b++){const I=D[b];if(u(I,w,b,A)===!0){const W=I.__offset,H=Array.isArray(I.value)?I.value:[I.value];let $=0;for(let J=0;J<H.length;J++){const N=H[J],Q=_(N);typeof N=="number"||typeof N=="boolean"?(I.__data[0]=N,i.bufferSubData(i.UNIFORM_BUFFER,W+$,I.__data)):N.isMatrix3?(I.__data[0]=N.elements[0],I.__data[1]=N.elements[1],I.__data[2]=N.elements[2],I.__data[3]=0,I.__data[4]=N.elements[3],I.__data[5]=N.elements[4],I.__data[6]=N.elements[5],I.__data[7]=0,I.__data[8]=N.elements[6],I.__data[9]=N.elements[7],I.__data[10]=N.elements[8],I.__data[11]=0):(N.toArray(I.__data,$),$+=Q.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,W,I.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(E,M,S,A){const w=E.value,C=M+"_"+S;if(A[C]===void 0)return typeof w=="number"||typeof w=="boolean"?A[C]=w:A[C]=w.clone(),!0;{const D=A[C];if(typeof w=="number"||typeof w=="boolean"){if(D!==w)return A[C]=w,!0}else if(D.equals(w)===!1)return D.copy(w),!0}return!1}function g(E){const M=E.uniforms;let S=0;const A=16;for(let C=0,D=M.length;C<D;C++){const b=Array.isArray(M[C])?M[C]:[M[C]];for(let y=0,I=b.length;y<I;y++){const W=b[y],H=Array.isArray(W.value)?W.value:[W.value];for(let $=0,J=H.length;$<J;$++){const N=H[$],Q=_(N),V=S%A,ie=V%Q.boundary,he=V+ie;S+=ie,he!==0&&A-he<Q.storage&&(S+=A-he),W.__data=new Float32Array(Q.storage/Float32Array.BYTES_PER_ELEMENT),W.__offset=S,S+=Q.storage}}}const w=S%A;return w>0&&(S+=A-w),E.__size=S,E.__cache={},this}function _(E){const M={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(M.boundary=4,M.storage=4):E.isVector2?(M.boundary=8,M.storage=8):E.isVector3||E.isColor?(M.boundary=16,M.storage=12):E.isVector4?(M.boundary=16,M.storage=16):E.isMatrix3?(M.boundary=48,M.storage=48):E.isMatrix4?(M.boundary=64,M.storage=64):E.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",E),M}function m(E){const M=E.target;M.removeEventListener("dispose",m);const S=a.indexOf(M.__bindingPointIndex);a.splice(S,1),i.deleteBuffer(r[M.id]),delete r[M.id],delete s[M.id]}function f(){for(const E in r)i.deleteBuffer(r[E]);a=[],r={},s={}}return{bind:l,update:c,dispose:f}}class sg{constructor(e={}){const{canvas:t=mu(),context:n=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:p=!1}=e;this.isWebGLRenderer=!0;let u;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");u=n.getContextAttributes().alpha}else u=a;const g=new Uint32Array(4),_=new Int32Array(4);let m=null,f=null;const E=[],M=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=vt,this.toneMapping=bn,this.toneMappingExposure=1;const S=this;let A=!1,w=0,C=0,D=null,b=-1,y=null;const I=new at,W=new at;let H=null;const $=new Ne(0);let J=0,N=t.width,Q=t.height,V=1,ie=null,he=null;const Se=new at(0,0,N,Q),Fe=new at(0,0,N,Q);let Qe=!1;const j=new Fa;let re=!1,xe=!1;this.transmissionResolutionScale=1;const le=new rt,Te=new rt,qe=new F,Ae=new at,ct={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let st=!1;function Be(){return D===null?V:1}let R=n;function zt(v,L){return t.getContext(v,L)}try{const v={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:d,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${_s}`),t.addEventListener("webglcontextlost",Z,!1),t.addEventListener("webglcontextrestored",ue,!1),t.addEventListener("webglcontextcreationerror",de,!1),R===null){const L="webgl2";if(R=zt(L,v),R===null)throw zt(L)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(v){throw console.error("THREE.WebGLRenderer: "+v.message),v}let ke,ze,Me,nt,ye,T,x,O,K,ee,Y,ve,ce,pe,Ge,ne,me,we,Re,ge,He,Ue,et,P;function ae(){ke=new mp(R),ke.init(),Ue=new Zm(R,ke),ze=new lp(R,ke,e,Ue),Me=new jm(R,ke),ze.reverseDepthBuffer&&p&&Me.buffers.depth.setReversed(!0),nt=new xp(R),ye=new Fm,T=new Km(R,ke,Me,ye,ze,Ue,nt),x=new dp(S),O=new pp(S),K=new ih(R),et=new ap(R,K),ee=new gp(R,K,nt,et),Y=new yp(R,ee,K,nt),Re=new vp(R,ze,T),ne=new cp(ye),ve=new Nm(S,x,O,ke,ze,et,ne),ce=new ig(S,ye),pe=new Bm,Ge=new Wm(ke),we=new sp(S,x,O,Me,Y,u,l),me=new qm(S,Y,ze),P=new rg(R,nt,ze,Me),ge=new op(R,ke,nt),He=new _p(R,ke,nt),nt.programs=ve.programs,S.capabilities=ze,S.extensions=ke,S.properties=ye,S.renderLists=pe,S.shadowMap=me,S.state=Me,S.info=nt}ae();const X=new tg(S,R);this.xr=X,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){const v=ke.get("WEBGL_lose_context");v&&v.loseContext()},this.forceContextRestore=function(){const v=ke.get("WEBGL_lose_context");v&&v.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(v){v!==void 0&&(V=v,this.setSize(N,Q,!1))},this.getSize=function(v){return v.set(N,Q)},this.setSize=function(v,L,k=!0){if(X.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}N=v,Q=L,t.width=Math.floor(v*V),t.height=Math.floor(L*V),k===!0&&(t.style.width=v+"px",t.style.height=L+"px"),this.setViewport(0,0,v,L)},this.getDrawingBufferSize=function(v){return v.set(N*V,Q*V).floor()},this.setDrawingBufferSize=function(v,L,k){N=v,Q=L,V=k,t.width=Math.floor(v*k),t.height=Math.floor(L*k),this.setViewport(0,0,v,L)},this.getCurrentViewport=function(v){return v.copy(I)},this.getViewport=function(v){return v.copy(Se)},this.setViewport=function(v,L,k,G){v.isVector4?Se.set(v.x,v.y,v.z,v.w):Se.set(v,L,k,G),Me.viewport(I.copy(Se).multiplyScalar(V).round())},this.getScissor=function(v){return v.copy(Fe)},this.setScissor=function(v,L,k,G){v.isVector4?Fe.set(v.x,v.y,v.z,v.w):Fe.set(v,L,k,G),Me.scissor(W.copy(Fe).multiplyScalar(V).round())},this.getScissorTest=function(){return Qe},this.setScissorTest=function(v){Me.setScissorTest(Qe=v)},this.setOpaqueSort=function(v){ie=v},this.setTransparentSort=function(v){he=v},this.getClearColor=function(v){return v.copy(we.getClearColor())},this.setClearColor=function(){we.setClearColor(...arguments)},this.getClearAlpha=function(){return we.getClearAlpha()},this.setClearAlpha=function(){we.setClearAlpha(...arguments)},this.clear=function(v=!0,L=!0,k=!0){let G=0;if(v){let U=!1;if(D!==null){const te=D.texture.format;U=te===Os||te===Fs||te===Ns}if(U){const te=D.texture.type,oe=te===cn||te===Hn||te===Wi||te===li||te===Ds||te===Us,fe=we.getClearColor(),_e=we.getClearAlpha(),Ce=fe.r,Ie=fe.g,be=fe.b;oe?(g[0]=Ce,g[1]=Ie,g[2]=be,g[3]=_e,R.clearBufferuiv(R.COLOR,0,g)):(_[0]=Ce,_[1]=Ie,_[2]=be,_[3]=_e,R.clearBufferiv(R.COLOR,0,_))}else G|=R.COLOR_BUFFER_BIT}L&&(G|=R.DEPTH_BUFFER_BIT),k&&(G|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),R.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Z,!1),t.removeEventListener("webglcontextrestored",ue,!1),t.removeEventListener("webglcontextcreationerror",de,!1),we.dispose(),pe.dispose(),Ge.dispose(),ye.dispose(),x.dispose(),O.dispose(),Y.dispose(),et.dispose(),P.dispose(),ve.dispose(),X.dispose(),X.removeEventListener("sessionstart",qc),X.removeEventListener("sessionend",Yc),ei.stop()};function Z(v){v.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function ue(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;const v=nt.autoReset,L=me.enabled,k=me.autoUpdate,G=me.needsUpdate,U=me.type;ae(),nt.autoReset=v,me.enabled=L,me.autoUpdate=k,me.needsUpdate=G,me.type=U}function de(v){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",v.statusMessage)}function Le(v){const L=v.target;L.removeEventListener("dispose",Le),ot(L)}function ot(v){Et(v),ye.remove(v)}function Et(v){const L=ye.get(v).programs;L!==void 0&&(L.forEach(function(k){ve.releaseProgram(k)}),v.isShaderMaterial&&ve.releaseShaderCache(v))}this.renderBufferDirect=function(v,L,k,G,U,te){L===null&&(L=ct);const oe=U.isMesh&&U.matrixWorld.determinant()<0,fe=hg(v,L,k,G,U);Me.setMaterial(G,oe);let _e=k.index,Ce=1;if(G.wireframe===!0){if(_e=ee.getWireframeAttribute(k),_e===void 0)return;Ce=2}const Ie=k.drawRange,be=k.attributes.position;let Ve=Ie.start*Ce,Ye=(Ie.start+Ie.count)*Ce;te!==null&&(Ve=Math.max(Ve,te.start*Ce),Ye=Math.min(Ye,(te.start+te.count)*Ce)),_e!==null?(Ve=Math.max(Ve,0),Ye=Math.min(Ye,_e.count)):be!=null&&(Ve=Math.max(Ve,0),Ye=Math.min(Ye,be.count));const ut=Ye-Ve;if(ut<0||ut===1/0)return;et.setup(U,G,fe,k,_e);let lt,$e=ge;if(_e!==null&&(lt=K.get(_e),$e=He,$e.setIndex(lt)),U.isMesh)G.wireframe===!0?(Me.setLineWidth(G.wireframeLinewidth*Be()),$e.setMode(R.LINES)):$e.setMode(R.TRIANGLES);else if(U.isLine){let Ee=G.linewidth;Ee===void 0&&(Ee=1),Me.setLineWidth(Ee*Be()),U.isLineSegments?$e.setMode(R.LINES):U.isLineLoop?$e.setMode(R.LINE_LOOP):$e.setMode(R.LINE_STRIP)}else U.isPoints?$e.setMode(R.POINTS):U.isSprite&&$e.setMode(R.TRIANGLES);if(U.isBatchedMesh)if(U._multiDrawInstances!==null)Gn("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),$e.renderMultiDrawInstances(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount,U._multiDrawInstances);else if(ke.get("WEBGL_multi_draw"))$e.renderMultiDraw(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount);else{const Ee=U._multiDrawStarts,yt=U._multiDrawCounts,je=U._multiDrawCount,en=_e?K.get(_e).bytesPerElement:1,Ui=ye.get(G).currentProgram.getUniforms();for(let Dt=0;Dt<je;Dt++)Ui.setValue(R,"_gl_DrawID",Dt),$e.render(Ee[Dt]/en,yt[Dt])}else if(U.isInstancedMesh)$e.renderInstances(Ve,ut,U.count);else if(k.isInstancedBufferGeometry){const Ee=k._maxInstanceCount!==void 0?k._maxInstanceCount:1/0,yt=Math.min(k.instanceCount,Ee);$e.renderInstances(Ve,ut,yt)}else $e.render(Ve,ut)};function Ze(v,L,k){v.transparent===!0&&v.side===Wt&&v.forceSinglePass===!1?(v.side=At,v.needsUpdate=!0,ts(v,L,k),v.side=Sn,v.needsUpdate=!0,ts(v,L,k),v.side=Wt):ts(v,L,k)}this.compile=function(v,L,k=null){k===null&&(k=v),f=Ge.get(k),f.init(L),M.push(f),k.traverseVisible(function(U){U.isLight&&U.layers.test(L.layers)&&(f.pushLight(U),U.castShadow&&f.pushShadow(U))}),v!==k&&v.traverseVisible(function(U){U.isLight&&U.layers.test(L.layers)&&(f.pushLight(U),U.castShadow&&f.pushShadow(U))}),f.setupLights();const G=new Set;return v.traverse(function(U){if(!(U.isMesh||U.isPoints||U.isLine||U.isSprite))return;const te=U.material;if(te)if(Array.isArray(te))for(let oe=0;oe<te.length;oe++){const fe=te[oe];Ze(fe,k,U),G.add(fe)}else Ze(te,k,U),G.add(te)}),f=M.pop(),G},this.compileAsync=function(v,L,k=null){const G=this.compile(v,L,k);return new Promise(U=>{function te(){if(G.forEach(function(oe){ye.get(oe).currentProgram.isReady()&&G.delete(oe)}),G.size===0){U(v);return}setTimeout(te,10)}ke.get("KHR_parallel_shader_compile")!==null?te():setTimeout(te,10)})};let Qt=null;function xn(v){Qt&&Qt(v)}function qc(){ei.stop()}function Yc(){ei.start()}const ei=new ac;ei.setAnimationLoop(xn),typeof self<"u"&&ei.setContext(self),this.setAnimationLoop=function(v){Qt=v,X.setAnimationLoop(v),v===null?ei.stop():ei.start()},X.addEventListener("sessionstart",qc),X.addEventListener("sessionend",Yc),this.render=function(v,L){if(L!==void 0&&L.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(v.matrixWorldAutoUpdate===!0&&v.updateMatrixWorld(),L.parent===null&&L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),X.enabled===!0&&X.isPresenting===!0&&(X.cameraAutoUpdate===!0&&X.updateCamera(L),L=X.getCamera()),v.isScene===!0&&v.onBeforeRender(S,v,L,D),f=Ge.get(v,M.length),f.init(L),M.push(f),Te.multiplyMatrices(L.projectionMatrix,L.matrixWorldInverse),j.setFromProjectionMatrix(Te),xe=this.localClippingEnabled,re=ne.init(this.clippingPlanes,xe),m=pe.get(v,E.length),m.init(),E.push(m),X.enabled===!0&&X.isPresenting===!0){const te=S.xr.getDepthSensingMesh();te!==null&&Ja(te,L,-1/0,S.sortObjects)}Ja(v,L,0,S.sortObjects),m.finish(),S.sortObjects===!0&&m.sort(ie,he),st=X.enabled===!1||X.isPresenting===!1||X.hasDepthSensing()===!1,st&&we.addToRenderList(m,v),this.info.render.frame++,re===!0&&ne.beginShadows();const k=f.state.shadowsArray;me.render(k,v,L),re===!0&&ne.endShadows(),this.info.autoReset===!0&&this.info.reset();const G=m.opaque,U=m.transmissive;if(f.setupLights(),L.isArrayCamera){const te=L.cameras;if(U.length>0)for(let oe=0,fe=te.length;oe<fe;oe++){const _e=te[oe];Kc(G,U,v,_e)}st&&we.render(v);for(let oe=0,fe=te.length;oe<fe;oe++){const _e=te[oe];jc(m,v,_e,_e.viewport)}}else U.length>0&&Kc(G,U,v,L),st&&we.render(v),jc(m,v,L);D!==null&&C===0&&(T.updateMultisampleRenderTarget(D),T.updateRenderTargetMipmap(D)),v.isScene===!0&&v.onAfterRender(S,v,L),et.resetDefaultState(),b=-1,y=null,M.pop(),M.length>0?(f=M[M.length-1],re===!0&&ne.setGlobalState(S.clippingPlanes,f.state.camera)):f=null,E.pop(),E.length>0?m=E[E.length-1]:m=null};function Ja(v,L,k,G){if(v.visible===!1)return;if(v.layers.test(L.layers)){if(v.isGroup)k=v.renderOrder;else if(v.isLOD)v.autoUpdate===!0&&v.update(L);else if(v.isLight)f.pushLight(v),v.castShadow&&f.pushShadow(v);else if(v.isSprite){if(!v.frustumCulled||j.intersectsSprite(v)){G&&Ae.setFromMatrixPosition(v.matrixWorld).applyMatrix4(Te);const oe=Y.update(v),fe=v.material;fe.visible&&m.push(v,oe,fe,k,Ae.z,null)}}else if((v.isMesh||v.isLine||v.isPoints)&&(!v.frustumCulled||j.intersectsObject(v))){const oe=Y.update(v),fe=v.material;if(G&&(v.boundingSphere!==void 0?(v.boundingSphere===null&&v.computeBoundingSphere(),Ae.copy(v.boundingSphere.center)):(oe.boundingSphere===null&&oe.computeBoundingSphere(),Ae.copy(oe.boundingSphere.center)),Ae.applyMatrix4(v.matrixWorld).applyMatrix4(Te)),Array.isArray(fe)){const _e=oe.groups;for(let Ce=0,Ie=_e.length;Ce<Ie;Ce++){const be=_e[Ce],Ve=fe[be.materialIndex];Ve&&Ve.visible&&m.push(v,oe,Ve,k,Ae.z,be)}}else fe.visible&&m.push(v,oe,fe,k,Ae.z,null)}}const te=v.children;for(let oe=0,fe=te.length;oe<fe;oe++)Ja(te[oe],L,k,G)}function jc(v,L,k,G){const U=v.opaque,te=v.transmissive,oe=v.transparent;f.setupLightsView(k),re===!0&&ne.setGlobalState(S.clippingPlanes,k),G&&Me.viewport(I.copy(G)),U.length>0&&es(U,L,k),te.length>0&&es(te,L,k),oe.length>0&&es(oe,L,k),Me.buffers.depth.setTest(!0),Me.buffers.depth.setMask(!0),Me.buffers.color.setMask(!0),Me.setPolygonOffset(!1)}function Kc(v,L,k,G){if((k.isScene===!0?k.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[G.id]===void 0&&(f.state.transmissionRenderTarget[G.id]=new Vn(1,1,{generateMipmaps:!0,type:ke.has("EXT_color_buffer_half_float")||ke.has("EXT_color_buffer_float")?Xi:cn,minFilter:En,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Xe.workingColorSpace}));const te=f.state.transmissionRenderTarget[G.id],oe=G.viewport||I;te.setSize(oe.z*S.transmissionResolutionScale,oe.w*S.transmissionResolutionScale);const fe=S.getRenderTarget();S.setRenderTarget(te),S.getClearColor($),J=S.getClearAlpha(),J<1&&S.setClearColor(16777215,.5),S.clear(),st&&we.render(k);const _e=S.toneMapping;S.toneMapping=bn;const Ce=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),f.setupLightsView(G),re===!0&&ne.setGlobalState(S.clippingPlanes,G),es(v,k,G),T.updateMultisampleRenderTarget(te),T.updateRenderTargetMipmap(te),ke.has("WEBGL_multisampled_render_to_texture")===!1){let Ie=!1;for(let be=0,Ve=L.length;be<Ve;be++){const Ye=L[be],ut=Ye.object,lt=Ye.geometry,$e=Ye.material,Ee=Ye.group;if($e.side===Wt&&ut.layers.test(G.layers)){const yt=$e.side;$e.side=At,$e.needsUpdate=!0,Zc(ut,k,G,lt,$e,Ee),$e.side=yt,$e.needsUpdate=!0,Ie=!0}}Ie===!0&&(T.updateMultisampleRenderTarget(te),T.updateRenderTargetMipmap(te))}S.setRenderTarget(fe),S.setClearColor($,J),Ce!==void 0&&(G.viewport=Ce),S.toneMapping=_e}function es(v,L,k){const G=L.isScene===!0?L.overrideMaterial:null;for(let U=0,te=v.length;U<te;U++){const oe=v[U],fe=oe.object,_e=oe.geometry,Ce=G===null?oe.material:G,Ie=oe.group;fe.layers.test(k.layers)&&Zc(fe,L,k,_e,Ce,Ie)}}function Zc(v,L,k,G,U,te){v.onBeforeRender(S,L,k,G,U,te),v.modelViewMatrix.multiplyMatrices(k.matrixWorldInverse,v.matrixWorld),v.normalMatrix.getNormalMatrix(v.modelViewMatrix),U.onBeforeRender(S,L,k,G,v,te),U.transparent===!0&&U.side===Wt&&U.forceSinglePass===!1?(U.side=At,U.needsUpdate=!0,S.renderBufferDirect(k,L,G,U,v,te),U.side=Sn,U.needsUpdate=!0,S.renderBufferDirect(k,L,G,U,v,te),U.side=Wt):S.renderBufferDirect(k,L,G,U,v,te),v.onAfterRender(S,L,k,G,U,te)}function ts(v,L,k){L.isScene!==!0&&(L=ct);const G=ye.get(v),U=f.state.lights,te=f.state.shadowsArray,oe=U.state.version,fe=ve.getParameters(v,U.state,te,L,k),_e=ve.getProgramCacheKey(fe);let Ce=G.programs;G.environment=v.isMeshStandardMaterial?L.environment:null,G.fog=L.fog,G.envMap=(v.isMeshStandardMaterial?O:x).get(v.envMap||G.environment),G.envMapRotation=G.environment!==null&&v.envMap===null?L.environmentRotation:v.envMapRotation,Ce===void 0&&(v.addEventListener("dispose",Le),Ce=new Map,G.programs=Ce);let Ie=Ce.get(_e);if(Ie!==void 0){if(G.currentProgram===Ie&&G.lightsStateVersion===oe)return Qc(v,fe),Ie}else fe.uniforms=ve.getUniforms(v),v.onBeforeCompile(fe,S),Ie=ve.acquireProgram(fe,_e),Ce.set(_e,Ie),G.uniforms=fe.uniforms;const be=G.uniforms;return(!v.isShaderMaterial&&!v.isRawShaderMaterial||v.clipping===!0)&&(be.clippingPlanes=ne.uniform),Qc(v,fe),G.needsLights=pg(v),G.lightsStateVersion=oe,G.needsLights&&(be.ambientLightColor.value=U.state.ambient,be.lightProbe.value=U.state.probe,be.directionalLights.value=U.state.directional,be.directionalLightShadows.value=U.state.directionalShadow,be.spotLights.value=U.state.spot,be.spotLightShadows.value=U.state.spotShadow,be.rectAreaLights.value=U.state.rectArea,be.ltc_1.value=U.state.rectAreaLTC1,be.ltc_2.value=U.state.rectAreaLTC2,be.pointLights.value=U.state.point,be.pointLightShadows.value=U.state.pointShadow,be.hemisphereLights.value=U.state.hemi,be.directionalShadowMap.value=U.state.directionalShadowMap,be.directionalShadowMatrix.value=U.state.directionalShadowMatrix,be.spotShadowMap.value=U.state.spotShadowMap,be.spotLightMatrix.value=U.state.spotLightMatrix,be.spotLightMap.value=U.state.spotLightMap,be.pointShadowMap.value=U.state.pointShadowMap,be.pointShadowMatrix.value=U.state.pointShadowMatrix),G.currentProgram=Ie,G.uniformsList=null,Ie}function Jc(v){if(v.uniformsList===null){const L=v.currentProgram.getUniforms();v.uniformsList=jr.seqWithValue(L.seq,v.uniforms)}return v.uniformsList}function Qc(v,L){const k=ye.get(v);k.outputColorSpace=L.outputColorSpace,k.batching=L.batching,k.batchingColor=L.batchingColor,k.instancing=L.instancing,k.instancingColor=L.instancingColor,k.instancingMorph=L.instancingMorph,k.skinning=L.skinning,k.morphTargets=L.morphTargets,k.morphNormals=L.morphNormals,k.morphColors=L.morphColors,k.morphTargetsCount=L.morphTargetsCount,k.numClippingPlanes=L.numClippingPlanes,k.numIntersection=L.numClipIntersection,k.vertexAlphas=L.vertexAlphas,k.vertexTangents=L.vertexTangents,k.toneMapping=L.toneMapping}function hg(v,L,k,G,U){L.isScene!==!0&&(L=ct),T.resetTextureUnits();const te=L.fog,oe=G.isMeshStandardMaterial?L.environment:null,fe=D===null?S.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:ui,_e=(G.isMeshStandardMaterial?O:x).get(G.envMap||oe),Ce=G.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,Ie=!!k.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),be=!!k.morphAttributes.position,Ve=!!k.morphAttributes.normal,Ye=!!k.morphAttributes.color;let ut=bn;G.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&(ut=S.toneMapping);const lt=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,$e=lt!==void 0?lt.length:0,Ee=ye.get(G),yt=f.state.lights;if(re===!0&&(xe===!0||v!==y)){const wt=v===y&&G.id===b;ne.setState(G,v,wt)}let je=!1;G.version===Ee.__version?(Ee.needsLights&&Ee.lightsStateVersion!==yt.state.version||Ee.outputColorSpace!==fe||U.isBatchedMesh&&Ee.batching===!1||!U.isBatchedMesh&&Ee.batching===!0||U.isBatchedMesh&&Ee.batchingColor===!0&&U.colorTexture===null||U.isBatchedMesh&&Ee.batchingColor===!1&&U.colorTexture!==null||U.isInstancedMesh&&Ee.instancing===!1||!U.isInstancedMesh&&Ee.instancing===!0||U.isSkinnedMesh&&Ee.skinning===!1||!U.isSkinnedMesh&&Ee.skinning===!0||U.isInstancedMesh&&Ee.instancingColor===!0&&U.instanceColor===null||U.isInstancedMesh&&Ee.instancingColor===!1&&U.instanceColor!==null||U.isInstancedMesh&&Ee.instancingMorph===!0&&U.morphTexture===null||U.isInstancedMesh&&Ee.instancingMorph===!1&&U.morphTexture!==null||Ee.envMap!==_e||G.fog===!0&&Ee.fog!==te||Ee.numClippingPlanes!==void 0&&(Ee.numClippingPlanes!==ne.numPlanes||Ee.numIntersection!==ne.numIntersection)||Ee.vertexAlphas!==Ce||Ee.vertexTangents!==Ie||Ee.morphTargets!==be||Ee.morphNormals!==Ve||Ee.morphColors!==Ye||Ee.toneMapping!==ut||Ee.morphTargetsCount!==$e)&&(je=!0):(je=!0,Ee.__version=G.version);let en=Ee.currentProgram;je===!0&&(en=ts(G,L,U));let Ui=!1,Dt=!1,lr=!1;const it=en.getUniforms(),Ht=Ee.uniforms;if(Me.useProgram(en.program)&&(Ui=!0,Dt=!0,lr=!0),G.id!==b&&(b=G.id,Dt=!0),Ui||y!==v){Me.buffers.depth.getReversed()?(le.copy(v.projectionMatrix),_u(le),xu(le),it.setValue(R,"projectionMatrix",le)):it.setValue(R,"projectionMatrix",v.projectionMatrix),it.setValue(R,"viewMatrix",v.matrixWorldInverse);const Ct=it.map.cameraPosition;Ct!==void 0&&Ct.setValue(R,qe.setFromMatrixPosition(v.matrixWorld)),ze.logarithmicDepthBuffer&&it.setValue(R,"logDepthBufFC",2/(Math.log(v.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&it.setValue(R,"isOrthographic",v.isOrthographicCamera===!0),y!==v&&(y=v,Dt=!0,lr=!0)}if(U.isSkinnedMesh){it.setOptional(R,U,"bindMatrix"),it.setOptional(R,U,"bindMatrixInverse");const wt=U.skeleton;wt&&(wt.boneTexture===null&&wt.computeBoneTexture(),it.setValue(R,"boneTexture",wt.boneTexture,T))}U.isBatchedMesh&&(it.setOptional(R,U,"batchingTexture"),it.setValue(R,"batchingTexture",U._matricesTexture,T),it.setOptional(R,U,"batchingIdTexture"),it.setValue(R,"batchingIdTexture",U._indirectTexture,T),it.setOptional(R,U,"batchingColorTexture"),U._colorsTexture!==null&&it.setValue(R,"batchingColorTexture",U._colorsTexture,T));const Gt=k.morphAttributes;if((Gt.position!==void 0||Gt.normal!==void 0||Gt.color!==void 0)&&Re.update(U,k,en),(Dt||Ee.receiveShadow!==U.receiveShadow)&&(Ee.receiveShadow=U.receiveShadow,it.setValue(R,"receiveShadow",U.receiveShadow)),G.isMeshGouraudMaterial&&G.envMap!==null&&(Ht.envMap.value=_e,Ht.flipEnvMap.value=_e.isCubeTexture&&_e.isRenderTargetTexture===!1?-1:1),G.isMeshStandardMaterial&&G.envMap===null&&L.environment!==null&&(Ht.envMapIntensity.value=L.environmentIntensity),Dt&&(it.setValue(R,"toneMappingExposure",S.toneMappingExposure),Ee.needsLights&&fg(Ht,lr),te&&G.fog===!0&&ce.refreshFogUniforms(Ht,te),ce.refreshMaterialUniforms(Ht,G,V,Q,f.state.transmissionRenderTarget[v.id]),jr.upload(R,Jc(Ee),Ht,T)),G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(jr.upload(R,Jc(Ee),Ht,T),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&it.setValue(R,"center",U.center),it.setValue(R,"modelViewMatrix",U.modelViewMatrix),it.setValue(R,"normalMatrix",U.normalMatrix),it.setValue(R,"modelMatrix",U.matrixWorld),G.isShaderMaterial||G.isRawShaderMaterial){const wt=G.uniformsGroups;for(let Ct=0,Qa=wt.length;Ct<Qa;Ct++){const ti=wt[Ct];P.update(ti,en),P.bind(ti,en)}}return en}function fg(v,L){v.ambientLightColor.needsUpdate=L,v.lightProbe.needsUpdate=L,v.directionalLights.needsUpdate=L,v.directionalLightShadows.needsUpdate=L,v.pointLights.needsUpdate=L,v.pointLightShadows.needsUpdate=L,v.spotLights.needsUpdate=L,v.spotLightShadows.needsUpdate=L,v.rectAreaLights.needsUpdate=L,v.hemisphereLights.needsUpdate=L}function pg(v){return v.isMeshLambertMaterial||v.isMeshToonMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isShadowMaterial||v.isShaderMaterial&&v.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return D},this.setRenderTargetTextures=function(v,L,k){ye.get(v.texture).__webglTexture=L,ye.get(v.depthTexture).__webglTexture=k;const G=ye.get(v);G.__hasExternalTextures=!0,G.__autoAllocateDepthBuffer=k===void 0,G.__autoAllocateDepthBuffer||ke.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),G.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(v,L){const k=ye.get(v);k.__webglFramebuffer=L,k.__useDefaultFramebuffer=L===void 0};const mg=R.createFramebuffer();this.setRenderTarget=function(v,L=0,k=0){D=v,w=L,C=k;let G=!0,U=null,te=!1,oe=!1;if(v){const _e=ye.get(v);if(_e.__useDefaultFramebuffer!==void 0)Me.bindFramebuffer(R.FRAMEBUFFER,null),G=!1;else if(_e.__webglFramebuffer===void 0)T.setupRenderTarget(v);else if(_e.__hasExternalTextures)T.rebindTextures(v,ye.get(v.texture).__webglTexture,ye.get(v.depthTexture).__webglTexture);else if(v.depthBuffer){const be=v.depthTexture;if(_e.__boundDepthTexture!==be){if(be!==null&&ye.has(be)&&(v.width!==be.image.width||v.height!==be.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");T.setupDepthRenderbuffer(v)}}const Ce=v.texture;(Ce.isData3DTexture||Ce.isDataArrayTexture||Ce.isCompressedArrayTexture)&&(oe=!0);const Ie=ye.get(v).__webglFramebuffer;v.isWebGLCubeRenderTarget?(Array.isArray(Ie[L])?U=Ie[L][k]:U=Ie[L],te=!0):v.samples>0&&T.useMultisampledRTT(v)===!1?U=ye.get(v).__webglMultisampledFramebuffer:Array.isArray(Ie)?U=Ie[k]:U=Ie,I.copy(v.viewport),W.copy(v.scissor),H=v.scissorTest}else I.copy(Se).multiplyScalar(V).floor(),W.copy(Fe).multiplyScalar(V).floor(),H=Qe;if(k!==0&&(U=mg),Me.bindFramebuffer(R.FRAMEBUFFER,U)&&G&&Me.drawBuffers(v,U),Me.viewport(I),Me.scissor(W),Me.setScissorTest(H),te){const _e=ye.get(v.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+L,_e.__webglTexture,k)}else if(oe){const _e=ye.get(v.texture),Ce=L;R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,_e.__webglTexture,k,Ce)}else if(v!==null&&k!==0){const _e=ye.get(v.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,_e.__webglTexture,k)}b=-1},this.readRenderTargetPixels=function(v,L,k,G,U,te,oe){if(!(v&&v.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let fe=ye.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&oe!==void 0&&(fe=fe[oe]),fe){Me.bindFramebuffer(R.FRAMEBUFFER,fe);try{const _e=v.texture,Ce=_e.format,Ie=_e.type;if(!ze.textureFormatReadable(Ce)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ze.textureTypeReadable(Ie)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}L>=0&&L<=v.width-G&&k>=0&&k<=v.height-U&&R.readPixels(L,k,G,U,Ue.convert(Ce),Ue.convert(Ie),te)}finally{const _e=D!==null?ye.get(D).__webglFramebuffer:null;Me.bindFramebuffer(R.FRAMEBUFFER,_e)}}},this.readRenderTargetPixelsAsync=async function(v,L,k,G,U,te,oe){if(!(v&&v.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let fe=ye.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&oe!==void 0&&(fe=fe[oe]),fe){const _e=v.texture,Ce=_e.format,Ie=_e.type;if(!ze.textureFormatReadable(Ce))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ze.textureTypeReadable(Ie))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(L>=0&&L<=v.width-G&&k>=0&&k<=v.height-U){Me.bindFramebuffer(R.FRAMEBUFFER,fe);const be=R.createBuffer();R.bindBuffer(R.PIXEL_PACK_BUFFER,be),R.bufferData(R.PIXEL_PACK_BUFFER,te.byteLength,R.STREAM_READ),R.readPixels(L,k,G,U,Ue.convert(Ce),Ue.convert(Ie),0);const Ve=D!==null?ye.get(D).__webglFramebuffer:null;Me.bindFramebuffer(R.FRAMEBUFFER,Ve);const Ye=R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE,0);return R.flush(),await gu(R,Ye,4),R.bindBuffer(R.PIXEL_PACK_BUFFER,be),R.getBufferSubData(R.PIXEL_PACK_BUFFER,0,te),R.deleteBuffer(be),R.deleteSync(Ye),te}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(v,L=null,k=0){v.isTexture!==!0&&(Gn("WebGLRenderer: copyFramebufferToTexture function signature has changed."),L=arguments[0]||null,v=arguments[1]);const G=Math.pow(2,-k),U=Math.floor(v.image.width*G),te=Math.floor(v.image.height*G),oe=L!==null?L.x:0,fe=L!==null?L.y:0;T.setTexture2D(v,0),R.copyTexSubImage2D(R.TEXTURE_2D,k,0,0,oe,fe,U,te),Me.unbindTexture()};const gg=R.createFramebuffer(),_g=R.createFramebuffer();this.copyTextureToTexture=function(v,L,k=null,G=null,U=0,te=null){v.isTexture!==!0&&(Gn("WebGLRenderer: copyTextureToTexture function signature has changed."),G=arguments[0]||null,v=arguments[1],L=arguments[2],te=arguments[3]||0,k=null),te===null&&(U!==0?(Gn("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),te=U,U=0):te=0);let oe,fe,_e,Ce,Ie,be,Ve,Ye,ut;const lt=v.isCompressedTexture?v.mipmaps[te]:v.image;if(k!==null)oe=k.max.x-k.min.x,fe=k.max.y-k.min.y,_e=k.isBox3?k.max.z-k.min.z:1,Ce=k.min.x,Ie=k.min.y,be=k.isBox3?k.min.z:0;else{const Gt=Math.pow(2,-U);oe=Math.floor(lt.width*Gt),fe=Math.floor(lt.height*Gt),v.isDataArrayTexture?_e=lt.depth:v.isData3DTexture?_e=Math.floor(lt.depth*Gt):_e=1,Ce=0,Ie=0,be=0}G!==null?(Ve=G.x,Ye=G.y,ut=G.z):(Ve=0,Ye=0,ut=0);const $e=Ue.convert(L.format),Ee=Ue.convert(L.type);let yt;L.isData3DTexture?(T.setTexture3D(L,0),yt=R.TEXTURE_3D):L.isDataArrayTexture||L.isCompressedArrayTexture?(T.setTexture2DArray(L,0),yt=R.TEXTURE_2D_ARRAY):(T.setTexture2D(L,0),yt=R.TEXTURE_2D),R.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,L.flipY),R.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),R.pixelStorei(R.UNPACK_ALIGNMENT,L.unpackAlignment);const je=R.getParameter(R.UNPACK_ROW_LENGTH),en=R.getParameter(R.UNPACK_IMAGE_HEIGHT),Ui=R.getParameter(R.UNPACK_SKIP_PIXELS),Dt=R.getParameter(R.UNPACK_SKIP_ROWS),lr=R.getParameter(R.UNPACK_SKIP_IMAGES);R.pixelStorei(R.UNPACK_ROW_LENGTH,lt.width),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,lt.height),R.pixelStorei(R.UNPACK_SKIP_PIXELS,Ce),R.pixelStorei(R.UNPACK_SKIP_ROWS,Ie),R.pixelStorei(R.UNPACK_SKIP_IMAGES,be);const it=v.isDataArrayTexture||v.isData3DTexture,Ht=L.isDataArrayTexture||L.isData3DTexture;if(v.isDepthTexture){const Gt=ye.get(v),wt=ye.get(L),Ct=ye.get(Gt.__renderTarget),Qa=ye.get(wt.__renderTarget);Me.bindFramebuffer(R.READ_FRAMEBUFFER,Ct.__webglFramebuffer),Me.bindFramebuffer(R.DRAW_FRAMEBUFFER,Qa.__webglFramebuffer);for(let ti=0;ti<_e;ti++)it&&(R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,ye.get(v).__webglTexture,U,be+ti),R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,ye.get(L).__webglTexture,te,ut+ti)),R.blitFramebuffer(Ce,Ie,oe,fe,Ve,Ye,oe,fe,R.DEPTH_BUFFER_BIT,R.NEAREST);Me.bindFramebuffer(R.READ_FRAMEBUFFER,null),Me.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else if(U!==0||v.isRenderTargetTexture||ye.has(v)){const Gt=ye.get(v),wt=ye.get(L);Me.bindFramebuffer(R.READ_FRAMEBUFFER,gg),Me.bindFramebuffer(R.DRAW_FRAMEBUFFER,_g);for(let Ct=0;Ct<_e;Ct++)it?R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,Gt.__webglTexture,U,be+Ct):R.framebufferTexture2D(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,Gt.__webglTexture,U),Ht?R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,wt.__webglTexture,te,ut+Ct):R.framebufferTexture2D(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,wt.__webglTexture,te),U!==0?R.blitFramebuffer(Ce,Ie,oe,fe,Ve,Ye,oe,fe,R.COLOR_BUFFER_BIT,R.NEAREST):Ht?R.copyTexSubImage3D(yt,te,Ve,Ye,ut+Ct,Ce,Ie,oe,fe):R.copyTexSubImage2D(yt,te,Ve,Ye,Ce,Ie,oe,fe);Me.bindFramebuffer(R.READ_FRAMEBUFFER,null),Me.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else Ht?v.isDataTexture||v.isData3DTexture?R.texSubImage3D(yt,te,Ve,Ye,ut,oe,fe,_e,$e,Ee,lt.data):L.isCompressedArrayTexture?R.compressedTexSubImage3D(yt,te,Ve,Ye,ut,oe,fe,_e,$e,lt.data):R.texSubImage3D(yt,te,Ve,Ye,ut,oe,fe,_e,$e,Ee,lt):v.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,te,Ve,Ye,oe,fe,$e,Ee,lt.data):v.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,te,Ve,Ye,lt.width,lt.height,$e,lt.data):R.texSubImage2D(R.TEXTURE_2D,te,Ve,Ye,oe,fe,$e,Ee,lt);R.pixelStorei(R.UNPACK_ROW_LENGTH,je),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,en),R.pixelStorei(R.UNPACK_SKIP_PIXELS,Ui),R.pixelStorei(R.UNPACK_SKIP_ROWS,Dt),R.pixelStorei(R.UNPACK_SKIP_IMAGES,lr),te===0&&L.generateMipmaps&&R.generateMipmap(yt),Me.unbindTexture()},this.copyTextureToTexture3D=function(v,L,k=null,G=null,U=0){return v.isTexture!==!0&&(Gn("WebGLRenderer: copyTextureToTexture3D function signature has changed."),k=arguments[0]||null,G=arguments[1]||null,v=arguments[2],L=arguments[3],U=arguments[4]||0),Gn('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(v,L,k,G,U)},this.initRenderTarget=function(v){ye.get(v).__webglFramebuffer===void 0&&T.setupRenderTarget(v)},this.initTexture=function(v){v.isCubeTexture?T.setTextureCube(v,0):v.isData3DTexture?T.setTexture3D(v,0):v.isDataArrayTexture||v.isCompressedArrayTexture?T.setTexture2DArray(v,0):T.setTexture2D(v,0),Me.unbindTexture()},this.resetState=function(){w=0,C=0,D=null,Me.reset(),et.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return un}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=Xe._getDrawingBufferColorSpace(e),t.unpackColorSpace=Xe._getUnpackColorSpace()}}const ir={clear:{id:"clear",fogColor:1448740,fogDensity:.022,skyColor:8295608,groundColor:2761758,hemiIntensity:.85,keyColor:16770238,keyIntensity:1.55,rimColor:7115460,rimIntensity:.55,particleColor:14275264,particleOpacity:.22,particleSize:.07,velocity:{x:.18,y:.08,z:.04},swirl:.15},darkness:{id:"darkness",fogColor:790811,fogDensity:.052,skyColor:3886960,groundColor:1053464,hemiIntensity:.55,keyColor:9349580,keyIntensity:.9,rimColor:6061224,rimIntensity:.65,particleColor:10466508,particleOpacity:.45,particleSize:.22,velocity:{x:.55,y:.05,z:.12},swirl:.35},sandstorm:{id:"sandstorm",fogColor:3879204,fogDensity:.044,skyColor:12757382,groundColor:4010016,hemiIntensity:.8,keyColor:16766883,keyIntensity:1.45,rimColor:13215605,rimIntensity:.5,particleColor:15127475,particleOpacity:.68,particleSize:.1,velocity:{x:-5.4,y:-.65,z:.3},swirl:.4},scorched_earth:{id:"scorched_earth",fogColor:2823184,fogDensity:.036,skyColor:14248760,groundColor:3675404,hemiIntensity:.78,keyColor:16751186,keyIntensity:1.65,rimColor:16734763,rimIntensity:.9,particleColor:16747576,particleOpacity:.85,particleSize:.12,velocity:{x:.35,y:1.65,z:.1},swirl:.55},cleansing_rain:{id:"cleansing_rain",fogColor:1253936,fogDensity:.038,skyColor:7251401,groundColor:1582384,hemiIntensity:.75,keyColor:12115186,keyIntensity:1.25,rimColor:5417172,rimIntensity:.75,particleColor:11197429,particleOpacity:.65,particleSize:.09,velocity:{x:-.9,y:-6.8,z:.1},swirl:.05},arcane_winds:{id:"arcane_winds",fogColor:1512491,fogDensity:.035,skyColor:9335513,groundColor:1841203,hemiIntensity:.8,keyColor:11923698,keyIntensity:1.4,rimColor:10186495,rimIntensity:.95,particleColor:10089215,particleOpacity:.78,particleSize:.13,velocity:{x:1.4,y:.95,z:-.25},swirl:1.15}};function Nc(i){return i?ir[i]??ir.clear:ir.clear}const Ka=160,kt={x:7.5,y:6.5,z:5.5};class Fc{constructor(e,t,n,r){z(this,"points");z(this,"scene");z(this,"fog");z(this,"hemiLight");z(this,"keyLight");z(this,"rimLight");z(this,"positions");z(this,"geometry");z(this,"material");z(this,"targetPreset",ir.clear);z(this,"tmpColor",new Ne);z(this,"disposed",!1);this.scene=e,this.hemiLight=t,this.keyLight=n,this.rimLight=r,this.fog=new Ua(this.targetPreset.fogColor,this.targetPreset.fogDensity),this.scene.fog=this.fog,this.scene.background=new Ne(this.targetPreset.fogColor),this.positions=new Float32Array(Ka*3);for(let s=0;s<Ka;s++)this.positions[s*3]=(s*.6180339%1*2-1)*kt.x,this.positions[s*3+1]=s*.381966%1*kt.y+.2,this.positions[s*3+2]=(s*.754877%1*2-1)*kt.z;this.geometry=new Lt,this.geometry.setAttribute("position",new Jt(this.positions,3)),this.material=new ql({color:this.targetPreset.particleColor,size:this.targetPreset.particleSize,transparent:!0,opacity:this.targetPreset.particleOpacity,depthWrite:!1}),this.points=new $u(this.geometry,this.material),this.scene.add(this.points),this.applyImmediate(this.targetPreset)}setWeather(e){this.targetPreset=Nc(e)}getWeatherId(){return this.targetPreset.id}applyImmediate(e){this.fog.color.setHex(e.fogColor),this.fog.density=e.fogDensity,this.scene.background instanceof Ne&&this.scene.background.setHex(e.fogColor),this.hemiLight.color.setHex(e.skyColor),this.hemiLight.groundColor.setHex(e.groundColor),this.hemiLight.intensity=e.hemiIntensity,this.keyLight.color.setHex(e.keyColor),this.keyLight.intensity=e.keyIntensity,this.rimLight.color.setHex(e.rimColor),this.rimLight.intensity=e.rimIntensity,this.material.color.setHex(e.particleColor),this.material.opacity=e.particleOpacity,this.material.size=e.particleSize}update(e,t){if(this.disposed)return;const n=this.targetPreset,r=Math.min(1,e*3.5);this.tmpColor.setHex(n.fogColor),this.fog.color.lerp(this.tmpColor,r),this.fog.density+=(n.fogDensity-this.fog.density)*r,this.scene.background instanceof Ne&&this.scene.background.lerp(this.tmpColor,r),this.tmpColor.setHex(n.skyColor),this.hemiLight.color.lerp(this.tmpColor,r),this.tmpColor.setHex(n.groundColor),this.hemiLight.groundColor.lerp(this.tmpColor,r),this.hemiLight.intensity+=(n.hemiIntensity-this.hemiLight.intensity)*r,this.tmpColor.setHex(n.keyColor),this.keyLight.color.lerp(this.tmpColor,r),this.keyLight.intensity+=(n.keyIntensity-this.keyLight.intensity)*r,this.tmpColor.setHex(n.rimColor),this.rimLight.color.lerp(this.tmpColor,r),this.rimLight.intensity+=(n.rimIntensity-this.rimLight.intensity)*r,this.tmpColor.setHex(n.particleColor),this.material.color.lerp(this.tmpColor,r),this.material.opacity+=(n.particleOpacity-this.material.opacity)*r,this.material.size+=(n.particleSize-this.material.size)*r;const s=this.geometry.getAttribute("position");for(let a=0;a<Ka;a++){const o=a*3;let l=this.positions[o]+n.velocity.x*e,c=this.positions[o+1]+n.velocity.y*e,d=this.positions[o+2]+n.velocity.z*e;n.swirl>0&&(l+=Math.sin(t*1.8+a)*n.swirl*e,d+=Math.cos(t*1.5+a)*n.swirl*e),l<-7.5&&(l+=kt.x*2),l>kt.x&&(l-=kt.x*2),c<.1&&(c+=kt.y),c>kt.y+.2&&(c-=kt.y),d<-5.5&&(d+=kt.z*2),d>kt.z&&(d-=kt.z*2),this.positions[o]=l,this.positions[o+1]=c,this.positions[o+2]=d}s.needsUpdate=!0}dispose(){this.disposed||(this.disposed=!0,this.scene.remove(this.points),this.geometry.dispose(),this.material.dispose())}}const Zr={humanoid:"#d4a65a",mechanical:"#c7853a",undead:"#7eb89a",magic:"#a478e8",aquatic:"#4ca8c9",elemental:"#e86a3a",beast:"#c45a4a",critter:"#96a868",flying:"#88c2d8",dragonkin:"#d95b7a"},Jr={player:{x:-1.35,z:.35},enemy:{x:1.35,z:-.15}},rr={player:[{x:-3.25,z:-.75},{x:-4.15,z:-1.65}],enemy:[{x:3.25,z:-1.15},{x:4.15,z:-1.95}]},sr=.24,Qr=1.15,Za=3.1;function Oc(i,e){if(typeof document>"u")return null;const t=document.createElement("canvas");t.width=512,t.height=512;const n=t.getContext("2d");if(!n)return null;const r=Zr[e]??"#c8b07a";n.clearRect(0,0,512,512);const s=26,a=96,o=48,l=320,c=512-o-s,d=n.createLinearGradient(0,o,0,o+c);d.addColorStop(0,"#232833"),d.addColorStop(1,"#12151c"),n.save(),n.beginPath(),n.roundRect(a,o,l,c,28),n.fillStyle=d,n.fill(),n.lineWidth=8,n.strokeStyle=r,n.stroke(),n.beginPath(),n.arc(256,200,74,0,Math.PI*2),n.fillStyle="rgba(255,255,255,0.06)",n.fill(),n.lineWidth=4,n.strokeStyle=r,n.stroke();const h=i.split(/\s+/).filter(Boolean).slice(0,2).map(u=>{var g;return((g=u[0])==null?void 0:g.toUpperCase())??""}).join("");n.fillStyle=r,n.font="700 58px Georgia, serif",n.textAlign="center",n.textBaseline="middle",n.fillText(h||"?",256,202),n.fillStyle="#f2ead8",n.font="700 30px Georgia, serif",n.fillText(i.slice(0,18),256,336),n.fillStyle=r,n.font="600 22px system-ui, sans-serif",n.fillText(an[e].toUpperCase(),256,382),n.restore();const p=new Kl(t);return p.colorSpace=vt,p.needsUpdate=!0,p}class Qn{constructor(e,t){z(this,"side");z(this,"group");z(this,"plinthMesh");z(this,"ringMesh");z(this,"spritePivot");z(this,"spriteMesh");z(this,"spriteMaterial");z(this,"textureLoader");z(this,"currentTexture",null);z(this,"currentUnitId",null);z(this,"loadToken",0);z(this,"basePos");z(this,"rigScaleMult");z(this,"isReserve");z(this,"baseScale",1);z(this,"isPlaceholder",!0);z(this,"dashTimer",0);z(this,"dashDuration",.48);z(this,"swapSlideOffset",0);z(this,"targetSwapSlide",0);z(this,"recoilOffset",0);z(this,"hopOffset",0);z(this,"flashTimer",0);z(this,"flashColor",new Ne(16777215));z(this,"targetOpacity",1);z(this,"currentOpacity",1);z(this,"targetTiltZ",0);z(this,"currentTiltZ",0);z(this,"stunned",!1);z(this,"deflecting",!1);z(this,"immortal",!1);z(this,"disposed",!1);this.side=e,this.basePos=(t==null?void 0:t.position)??Jr[e],this.rigScaleMult=(t==null?void 0:t.scaleMult)??1,this.isReserve=!!(t!=null&&t.isReserve),this.textureLoader=new Ql,this.group=new Dn,this.group.position.set(this.basePos.x,0,this.basePos.z),this.rigScaleMult!==1&&this.group.scale.setScalar(this.rigScaleMult);const n=new Vr(Qr*.92,Qr,sr,24),r=new Xr({color:2500912,roughness:.88,metalness:.14});this.plinthMesh=new xt(n,r),this.plinthMesh.position.y=sr/2,this.plinthMesh.receiveShadow=!0,this.plinthMesh.castShadow=!0,this.group.add(this.plinthMesh);const s=new Ba(Qr*.72,Qr*.86,32);s.rotateX(-Math.PI/2);const a=new Ti({color:13936218,transparent:!0,opacity:.75,side:Wt});this.ringMesh=new xt(s,a),this.ringMesh.position.y=sr+.008,this.group.add(this.ringMesh),this.spritePivot=new Dn,this.spritePivot.position.y=sr,this.group.add(this.spritePivot);const o=new Ii(Za,Za);o.translate(0,Za/2-.12,0),this.spriteMaterial=new Xr({color:this.isReserve?12433584:16777215,transparent:!0,alphaTest:.18,roughness:.78,metalness:.05,side:Wt}),this.spriteMesh=new xt(o,this.spriteMaterial),this.spriteMesh.castShadow=!0,this.spriteMesh.receiveShadow=!1,this.spritePivot.add(this.spriteMesh)}getCurrentUnitId(){return this.currentUnitId}setVisible(e){this.group.visible=e,e||(this.currentUnitId=null)}setUnit(e){if(this.disposed)return;this.currentUnitId=e.unitId,this.group.visible=!0,this.baseScale=e.scale??(e.isBoss?1.35:1),this.stunned=!1,this.deflecting=!1,this.immortal=!1,this.targetOpacity=e.hp>0?1:.25,this.currentOpacity=this.targetOpacity,this.targetTiltZ=e.hp>0?0:this.side==="player"?.55:-.55,this.currentTiltZ=this.targetTiltZ,this.ringMesh.material.color.set(Zr[e.family]??"#d4a65a"),this.applyPlaceholder(e.name,e.family);const n=++this.loadToken;e.sprite&&this.textureLoader.load(e.sprite,r=>{if(this.disposed||n!==this.loadToken){r.dispose();return}r.colorSpace=vt,r.minFilter=En,r.magFilter=$t,this.setTexture(r,!1)},void 0,()=>{})}applyPlaceholder(e,t){const n=Oc(e,t);n&&this.setTexture(n,!0)}setTexture(e,t){this.currentTexture&&this.currentTexture.dispose(),this.currentTexture=e,this.isPlaceholder=t,this.spriteMaterial.map=e,this.spriteMaterial.needsUpdate=!0,this.applyScaleAndMirror()}applyScaleAndMirror(){const e=this.side==="enemy"&&!this.isPlaceholder?-1:1;this.spriteMesh.scale.set(e*this.baseScale,this.baseScale,1)}triggerLunge(){this.dashTimer=this.dashDuration,this.hopOffset=.16}triggerCastLift(){this.hopOffset=.42,this.flashColor.set(16110728),this.flashTimer=.32}triggerHitFlash(e){this.recoilOffset=this.side==="player"?-.52:.52,this.flashColor.set(e==="strong"?16734778:e==="weak"?10073036:16777215),this.flashTimer=e==="strong"?.35:.22}triggerHealPulse(){this.hopOffset=.26,this.flashColor.set(6219931),this.flashTimer=.36}triggerDodge(){this.recoilOffset=this.side==="player"?-.65:.65,this.hopOffset=.24}triggerKO(){this.targetOpacity=.18,this.targetTiltZ=this.side==="player"?.65:-.65}setStatusVisual(e,t){e==="stunned"&&(this.stunned=t),e==="deflecting"&&(this.deflecting=t),e==="undead_immortal"&&(this.immortal=t)}setSwapVisibility(e){const t=this.side==="player"?-2:2;e?(this.swapSlideOffset=t,this.targetSwapSlide=0,this.targetOpacity=1):(this.targetSwapSlide=t,this.targetOpacity=0)}update(e,t){if(this.disposed)return;const n=Math.min(1,e*11);let r=0,s=0;if(this.dashTimer>0){this.dashTimer=Math.max(0,this.dashTimer-e);const c=this.dashDuration-this.dashTimer,d=this.side==="player"?1:-1,h=1.65;if(c<.16){const p=c/.16,u=1-(1-p)*(1-p);r=d*h*u,s=-d*.18*u}else if(c<.24)r=d*h,s=-d*.18;else{const p=Math.min(1,(c-.24)/(this.dashDuration-.24)),u=1-p*p*(3-2*p);r=d*h*u,s=-d*.14*u}}this.swapSlideOffset+=(this.targetSwapSlide-this.swapSlideOffset)*n,this.recoilOffset*=Math.max(0,1-e*8.5),this.hopOffset*=Math.max(0,1-e*6.5),this.currentOpacity+=(this.targetOpacity-this.currentOpacity)*n,this.currentTiltZ+=(this.targetTiltZ-this.currentTiltZ)*n;const a=this.side==="player"?0:Math.PI*.7,o=this.targetOpacity>.5?Math.sin(t*2.4+a)*.045:0,l=this.stunned?Math.sin(t*7.5)*.09:0;if(this.group.position.x=this.basePos.x+r+this.swapSlideOffset+this.recoilOffset,this.spritePivot.position.y=sr+Math.max(0,this.hopOffset)+o,this.spritePivot.rotation.z=this.currentTiltZ+s+l,this.spriteMaterial.opacity=this.currentOpacity,this.flashTimer>0){this.flashTimer=Math.max(0,this.flashTimer-e);const c=Math.min(1,this.flashTimer*3.5);this.spriteMaterial.emissive.copy(this.flashColor),this.spriteMaterial.emissiveIntensity=c*.75}else this.deflecting?(this.spriteMaterial.emissive.set(8177919),this.spriteMaterial.emissiveIntensity=.28+Math.sin(t*6)*.1):this.immortal?(this.spriteMaterial.emissive.set(5425032),this.spriteMaterial.emissiveIntensity=.32+Math.sin(t*5)*.12):(this.spriteMaterial.emissive.set(0),this.spriteMaterial.emissiveIntensity=0)}dispose(){this.disposed||(this.disposed=!0,this.loadToken+=1,this.currentTexture&&(this.currentTexture.dispose(),this.currentTexture=null),this.plinthMesh.geometry.dispose(),this.plinthMesh.material.dispose(),this.ringMesh.geometry.dispose(),this.ringMesh.material.dispose(),this.spriteMesh.geometry.dispose(),this.spriteMaterial.dispose())}}function ag(){if(typeof document>"u")return null;const i=document.createElement("canvas");i.width=512,i.height=512;const e=i.getContext("2d");if(!e)return null;const t=e.createRadialGradient(256,256,30,256,256,256);t.addColorStop(0,"#383d46"),t.addColorStop(.7,"#262a31"),t.addColorStop(1,"#181b21"),e.fillStyle=t,e.fillRect(0,0,512,512),e.strokeStyle="rgba(10, 12, 16, 0.45)",e.lineWidth=3;for(const r of[90,165,228])e.beginPath(),e.arc(256,256,r,0,Math.PI*2),e.stroke();for(let r=0;r<12;r++){const s=r/12*Math.PI*2;e.beginPath(),e.moveTo(256+Math.cos(s)*90,256+Math.sin(s)*90),e.lineTo(256+Math.cos(s)*245,256+Math.sin(s)*245),e.stroke()}for(let r=0;r<420;r++){const s=r*73%512,a=(r*197+31)%512;e.fillStyle=r%3===0?"rgba(215, 210, 195, 0.08)":"rgba(0, 0, 0, 0.12)",e.fillRect(s,a,2,2)}const n=new Kl(i);return n.colorSpace=vt,n.needsUpdate=!0,n}class Bc{constructor(e){z(this,"group");z(this,"slabMesh");z(this,"rimMesh");z(this,"backdropMesh");z(this,"stoneTexture");z(this,"backdropTexture",null);z(this,"textureLoader",new Ql);z(this,"disposed",!1);this.group=new Dn,this.stoneTexture=ag();const t=new Vr(5.6,6,.75,48),n=new Xr({color:16777215,map:this.stoneTexture??void 0,roughness:.92,metalness:.08});this.slabMesh=new xt(t,n),this.slabMesh.position.y=-.375,this.slabMesh.receiveShadow=!0,this.group.add(this.slabMesh);const r=new ka(5.55,.14,10,48);r.rotateX(Math.PI/2);const s=new Xr({color:3882823,roughness:.86,metalness:.12});this.rimMesh=new xt(r,s),this.rimMesh.position.y=.02,this.rimMesh.receiveShadow=!0,this.group.add(this.rimMesh);const a=new Ii(24,12.5),o=new Ti({color:1777705,fog:!0});this.backdropMesh=new xt(a,o),this.backdropMesh.position.set(0,4.4,-7.2),this.group.add(this.backdropMesh),e&&this.setBackdrop(e)}setBackdrop(e){this.disposed||this.textureLoader.load(e,t=>{if(this.disposed){t.dispose();return}this.backdropTexture&&this.backdropTexture.dispose(),t.colorSpace=vt,this.backdropTexture=t;const n=this.backdropMesh.material;n.map=t,n.color.set(13160150),n.needsUpdate=!0},void 0,()=>{})}dispose(){var e,t;this.disposed||(this.disposed=!0,(e=this.stoneTexture)==null||e.dispose(),(t=this.backdropTexture)==null||t.dispose(),this.slabMesh.geometry.dispose(),this.slabMesh.material.dispose(),this.rimMesh.geometry.dispose(),this.rimMesh.material.dispose(),this.backdropMesh.geometry.dispose(),this.backdropMesh.material.dispose())}}const kc=550;class zc{constructor(e){z(this,"driver");z(this,"activeTimer",null);z(this,"activeResolve",null);z(this,"cancelled",!1);z(this,"playing",!1);this.driver=e}isPlaying(){return this.playing}cancel(){if(this.cancelled=!0,this.activeTimer!==null&&(clearTimeout(this.activeTimer),this.activeTimer=null),this.activeResolve){const e=this.activeResolve;this.activeResolve=null,e()}this.playing=!1}async play(e,t={}){var r,s;this.cancel(),this.cancelled=!1,this.playing=!0;const n=t.beatMs??kc;try{for(const a of e){if(this.cancelled)break;(s=(r=this.driver).onEvent)==null||s.call(r,a);const o=await this.dispatchEvent(a,n,t);if(this.cancelled)break;o>0&&await this.sleep(o)}}finally{this.driver.focusSide(null),this.playing=!1}}async dispatchEvent(e,t,n){var r,s,a;switch(e.type){case"ROUND_START":return this.driver.focusSide(null),Math.round(t*.25);case"UNIT_SWAPPED":{const o=(r=n.resolveUnit)==null?void 0:r.call(n,e.side,e.unitId);return this.driver.focusSide(e.side),o&&await this.driver.swapUnit(e.side,o),Math.round(t*.45)}case"ABILITY_USED":return this.driver.focusSide(e.side),e.style==="spell"?(this.driver.castLift(e.side),(a=(s=this.driver).launchProjectile)==null||a.call(s,e.side,e.family)):e.style==="buff"?this.driver.castLift(e.side):this.driver.lunge(e.side),Math.round(t*.65);case"TURN_PASSED":return this.driver.emitCallout({side:e.side,text:"PASS",kind:"status"}),Math.round(t*.55);case"TURN_SKIPPED":return this.driver.emitCallout({side:e.side,text:"STUNNED",kind:"status"}),Math.round(t*.65);case"ATTACK_MISSED":return this.driver.dodge(e.targetSide),this.driver.emitCallout({side:e.targetSide,text:e.reason==="deflected"?"DEFLECTED":"MISS",kind:"miss"}),Math.round(t*.75);case"DAMAGE":{const o=e.effectiveness==="strong"?"strong":e.effectiveness==="weak"?"weak":"normal";this.driver.hitFlash(e.targetSide,o),this.driver.shake(o==="strong"?.22:.1);const l=e.effectiveness==="strong"?" ▲":e.effectiveness==="weak"?" ▼":"",c=e.effectiveness==="strong"?"strong":e.effectiveness==="weak"?"weak":"damage";this.driver.emitCallout({side:e.targetSide,text:`-${e.amount}${l}`,kind:c});const d=e.totalHits&&e.totalHits>1?.52:1;return Math.round(t*d)}case"HEAL":return e.amount>0?(this.driver.healPulse(e.side),this.driver.emitCallout({side:e.side,text:`+${e.amount}`,kind:"heal"}),Math.round(t*.75)):0;case"STATUS_APPLIED":return this.driver.setStatusVisual(e.side,e.statusId,!0),e.statusId==="deflecting"&&this.driver.castLift(e.side),this.driver.emitCallout({side:e.side,text:e.statusName,kind:"status"}),Math.round(t*.5);case"STATUS_EXPIRED":return this.driver.setStatusVisual(e.side,e.statusId,!1),Math.round(t*.2);case"STATUS_IMMUNE":return this.driver.emitCallout({side:e.side,text:"IMMUNE",kind:"miss"}),Math.round(t*.55);case"WEATHER_CHANGED":return this.driver.setWeather(e.weatherId),this.driver.emitCallout({side:"center",text:e.weatherName,kind:"weather"}),Math.round(t*.8);case"WEATHER_EXPIRED":return this.driver.setWeather(null),Math.round(t*.35);case"DELAYED_STRIKE_QUEUED":return this.driver.emitCallout({side:e.targetSide,text:`${e.abilityName} (${e.roundsRemaining}r)`,kind:"status"}),Math.round(t*.55);case"PASSIVE_TRIGGERED":return this.driver.emitCallout({side:e.side,text:og(e.passive),kind:"passive"}),Math.round(t*.45);case"UNIT_KO":return this.driver.ko(e.side),this.driver.shake(.26),this.driver.emitCallout({side:e.side,text:"KO!",kind:"strong"}),Math.round(t*1.25);case"FORCED_SWAP_REQUIRED":return this.driver.focusSide(null),0;case"BATTLE_END":return this.driver.focusSide(null),Math.round(t*.6)}}sleep(e){return e<=0||this.cancelled?Promise.resolve():new Promise(t=>{this.activeResolve=t,this.activeTimer=setTimeout(()=>{this.activeTimer=null,this.activeResolve=null,t()},e)})}}function og(i){switch(i){case"humanoid_recovery":return"Recovery";case"dragonkin_execution":return"Execution";case"flying_swiftness":return"Swiftness";case"undead_damned":return"Damned!";case"critter_elusive":return"Elusive";case"magic_spellshield":return"Spellshield";case"elemental_weatherproof":return"Weatherproof";case"beast_enrage":return"Enrage";case"aquatic_purity":return"Purity";case"mechanical_failsafe":return"Fail-Safe!";default:return i}}function Hc(i){if(i!==void 0)return i;if(typeof window>"u")return!1;const e=window.innerWidth<=820,t=typeof window.matchMedia=="function"&&window.matchMedia("(pointer: coarse)").matches;return e||t}class Gc{constructor(e){z(this,"container");z(this,"renderer");z(this,"scene");z(this,"camera");z(this,"arena");z(this,"weather");z(this,"standees");z(this,"backlineStandees");z(this,"projectileGroup");z(this,"projectileCoreMat");z(this,"projectileHaloMat");z(this,"projectileFrom",new F);z(this,"projectileTo",new F);z(this,"projectileTimer",0);z(this,"projectileDuration",.28);z(this,"player");z(this,"onCallout");z(this,"onEvent");z(this,"hemiLight");z(this,"keyLight");z(this,"rimLight");z(this,"cameraMode");z(this,"framing");z(this,"focusLeanTarget",0);z(this,"focusLeanCurrent",0);z(this,"shakeIntensity",0);z(this,"rafId",null);z(this,"lastTimestamp",0);z(this,"elapsedSec",0);z(this,"paused",!1);z(this,"contextLost",!1);z(this,"disposed",!1);z(this,"resizeObserver",null);z(this,"handleVisibilityBound");z(this,"handleResizeBound");z(this,"handleContextLostBound");z(this,"handleContextRestoredBound");this.container=e.container,this.cameraMode=e.cameraMode??"gentle_pan",this.onCallout=e.onCallout,this.onEvent=e.onEvent;const t=Hc(e.isMobile),n=Math.max(1,this.container.clientWidth||800),r=Math.max(1,this.container.clientHeight||450);this.renderer=new sg({antialias:!t,alpha:!1,powerPreference:"high-performance"});const s=typeof window<"u"?Math.min(window.devicePixelRatio||1,2):1;this.renderer.setPixelRatio(s),this.renderer.setSize(n,r,!1),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=Jo,this.renderer.outputColorSpace=vt,this.renderer.toneMapping=il,this.renderer.toneMappingExposure=1.05,this.renderer.domElement.style.width="100%",this.renderer.domElement.style.height="100%",this.renderer.domElement.style.display="block",this.container.appendChild(this.renderer.domElement),this.scene=new Vu,this.framing=gs(n,r),this.camera=new Bt(this.framing.fov,n/r,.2,60),this.applyCameraPosition(0),this.hemiLight=new Ju(8295608,2761758,.85),this.scene.add(this.hemiLight);const a=t?1024:2048;this.keyLight=new rc(16770238,1.55),this.keyLight.position.set(4.5,9.5,6),this.keyLight.castShadow=!0,this.keyLight.shadow.mapSize.width=a,this.keyLight.shadow.mapSize.height=a,this.keyLight.shadow.camera.near=1,this.keyLight.shadow.camera.far=26,this.keyLight.shadow.camera.left=-7,this.keyLight.shadow.camera.right=7,this.keyLight.shadow.camera.top=7,this.keyLight.shadow.camera.bottom=-5,this.keyLight.shadow.bias=-5e-4,this.scene.add(this.keyLight),this.rimLight=new rc(7115460,.55),this.rimLight.position.set(-5,5.5,-5.5),this.scene.add(this.rimLight),this.arena=new Bc(e.arenaBackdropUrl),this.scene.add(this.arena.group),this.weather=new Fc(this.scene,this.hemiLight,this.keyLight,this.rimLight),this.standees={player:new Qn("player"),enemy:new Qn("enemy")},this.scene.add(this.standees.player.group),this.scene.add(this.standees.enemy.group),this.backlineStandees={player:[new Qn("player",{position:rr.player[0],scaleMult:.72,isReserve:!0}),new Qn("player",{position:rr.player[1],scaleMult:.68,isReserve:!0})],enemy:[new Qn("enemy",{position:rr.enemy[0],scaleMult:.72,isReserve:!0}),new Qn("enemy",{position:rr.enemy[1],scaleMult:.68,isReserve:!0})]};for(const c of["player","enemy"])for(const d of this.backlineStandees[c])d.setVisible(!1),this.scene.add(d.group);this.projectileGroup=new Dn,this.projectileCoreMat=new Ti({color:16110728}),this.projectileHaloMat=new Ti({color:16110728,transparent:!0,opacity:.35});const o=new xt(new Wr(.22,16,12),this.projectileCoreMat),l=new xt(new Wr(.44,16,12),this.projectileHaloMat);this.projectileGroup.add(o,l),this.projectileGroup.visible=!1,this.scene.add(this.projectileGroup),this.player=new zc(this.createAnimationDriver()),this.handleVisibilityBound=()=>{typeof document<"u"&&document.hidden?this.pause():this.resume()},this.handleResizeBound=()=>this.resize(),this.handleContextLostBound=c=>{c.preventDefault(),this.contextLost=!0,this.stopLoop()},this.handleContextRestoredBound=()=>{this.contextLost=!1,this.resize(),!this.paused&&!this.disposed&&this.startLoop()},typeof document<"u"&&document.addEventListener("visibilitychange",this.handleVisibilityBound),typeof window<"u"&&window.addEventListener("resize",this.handleResizeBound),this.renderer.domElement.addEventListener("webglcontextlost",this.handleContextLostBound),this.renderer.domElement.addEventListener("webglcontextrestored",this.handleContextRestoredBound),typeof ResizeObserver<"u"&&(this.resizeObserver=new ResizeObserver(()=>this.resize()),this.resizeObserver.observe(this.container)),this.startLoop()}createAnimationDriver(){return{lunge:e=>this.standees[e].triggerLunge(),castLift:e=>this.standees[e].triggerCastLift(),launchProjectile:(e,t)=>this.launchProjectile(e,t),hitFlash:(e,t)=>this.standees[e].triggerHitFlash(t),healPulse:e=>this.standees[e].triggerHealPulse(),dodge:e=>this.standees[e].triggerDodge(),ko:e=>this.standees[e].triggerKO(),setStatusVisual:(e,t,n)=>this.standees[e].setStatusVisual(t,n),setWeather:e=>this.setWeather(e),swapUnit:(e,t)=>this.swapUnit(e,t),focusSide:e=>{this.focusLeanTarget=e==="player"?-.45:e==="enemy"?.45:0},shake:e=>{this.shakeIntensity=Math.max(this.shakeIntensity,e)},emitCallout:e=>{var t;return(t=this.onCallout)==null?void 0:t.call(this,e)},onEvent:e=>{var t;return(t=this.onEvent)==null?void 0:t.call(this,e)}}}setUnits(e,t){this.disposed||(this.standees.player.setUnit(e),this.standees.enemy.setUnit(t))}setReserves(e,t){if(this.disposed)return;const n={player:e,enemy:t};for(const r of["player","enemy"]){const s=n[r],a=this.backlineStandees[r];for(let o=0;o<a.length;o++){const l=a[o],c=s[o];!c||c.hp<=0?l.setVisible(!1):(l.getCurrentUnitId()!==c.unitId||!l.group.visible)&&l.setUnit(c)}}}async swapUnit(e,t){if(this.disposed)return;const n=this.standees[e];n.setSwapVisibility(!1),await new Promise(r=>setTimeout(r,160)),!this.disposed&&(n.setUnit(t),n.setSwapVisibility(!0))}launchProjectile(e,t){if(this.disposed)return;const n=e==="player"?"enemy":"player",r=Jr[e],s=Jr[n];this.projectileFrom.set(r.x,1.55,r.z),this.projectileTo.set(s.x,1.45,s.z);const a=Zr[t]??"#f5d488";this.projectileCoreMat.color.set(a),this.projectileHaloMat.color.set(a),this.projectileGroup.position.copy(this.projectileFrom),this.projectileGroup.visible=!0,this.projectileTimer=this.projectileDuration}setWeather(e){this.disposed||this.weather.setWeather(e)}setCameraMode(e){this.cameraMode=e,e==="static"&&(this.focusLeanCurrent=0,this.shakeIntensity=0)}getCameraMode(){return this.cameraMode}playEvents(e,t){return this.disposed?Promise.resolve():this.player.play(e,t)}cancelPlayback(){this.player.cancel()}resize(e,t){if(this.disposed)return;const n=Math.max(1,e??this.container.clientWidth??800),r=Math.max(1,t??this.container.clientHeight??450),s=typeof window<"u"?Math.min(window.devicePixelRatio||1,2):1;this.renderer.setPixelRatio(s),this.renderer.setSize(n,r,!1),this.framing=gs(n,r),this.camera.fov=this.framing.fov,this.camera.aspect=n/r,this.camera.updateProjectionMatrix(),this.applyCameraPosition(0)}pause(){this.paused=!0,this.stopLoop()}resume(){this.disposed||this.contextLost||(this.paused=!1,this.lastTimestamp=0,this.startLoop())}startLoop(){if(this.rafId!==null||this.paused||this.contextLost||this.disposed)return;const e=t=>{if(this.paused||this.contextLost||this.disposed){this.rafId=null;return}const n=this.lastTimestamp>0?Math.min(.05,(t-this.lastTimestamp)/1e3):.016;this.lastTimestamp=t,this.elapsedSec+=n,this.update(n),this.renderer.render(this.scene,this.camera),this.rafId=requestAnimationFrame(e)};this.rafId=requestAnimationFrame(e)}stopLoop(){this.rafId!==null&&(cancelAnimationFrame(this.rafId),this.rafId=null)}update(e){this.standees.player.update(e,this.elapsedSec),this.standees.enemy.update(e,this.elapsedSec);for(const t of["player","enemy"])for(const n of this.backlineStandees[t])n.group.visible&&n.update(e,this.elapsedSec);if(this.projectileTimer>0){this.projectileTimer=Math.max(0,this.projectileTimer-e);const t=1-this.projectileTimer/this.projectileDuration;this.projectileGroup.position.lerpVectors(this.projectileFrom,this.projectileTo,t),this.projectileGroup.position.y+=Math.sin(t*Math.PI)*.65;const n=.9+Math.sin(t*Math.PI)*.35;this.projectileGroup.scale.setScalar(n),this.projectileTimer<=0&&(this.projectileGroup.visible=!1)}this.weather.update(e,this.elapsedSec),this.applyCameraPosition(e)}applyCameraPosition(e){e>0&&(this.focusLeanCurrent+=(this.focusLeanTarget-this.focusLeanCurrent)*Math.min(1,e*5),this.shakeIntensity=Math.max(0,this.shakeIntensity-e*1.4));const t=jo(this.cameraMode,this.elapsedSec,this.focusLeanCurrent,this.shakeIntensity);this.camera.position.set(this.framing.x+t.x,this.framing.y+t.y,this.framing.z+t.z),this.camera.lookAt(this.framing.lookAtX,this.framing.lookAtY,this.framing.lookAtZ)}dispose(){if(!this.disposed){this.disposed=!0,this.player.cancel(),this.stopLoop(),typeof document<"u"&&document.removeEventListener("visibilitychange",this.handleVisibilityBound),typeof window<"u"&&window.removeEventListener("resize",this.handleResizeBound),this.renderer.domElement.removeEventListener("webglcontextlost",this.handleContextLostBound),this.renderer.domElement.removeEventListener("webglcontextrestored",this.handleContextRestoredBound),this.resizeObserver&&(this.resizeObserver.disconnect(),this.resizeObserver=null),this.standees.player.dispose(),this.standees.enemy.dispose();for(const e of["player","enemy"])for(const t of this.backlineStandees[e])t.dispose();this.arena.dispose(),this.weather.dispose(),this.scene.traverse(e=>{var t;if(e instanceof xt){(t=e.geometry)==null||t.dispose();const n=Array.isArray(e.material)?e.material:[e.material];for(const r of n)r==null||r.dispose()}}),this.renderer.dispose(),this.renderer.domElement.parentElement===this.container&&this.container.removeChild(this.renderer.domElement)}}}function lg(i){if(typeof i!="string")return i;if(typeof document>"u")throw new Error("Cannot resolve container selector without a DOM document.");const e=document.getElementById(i.replace(/^#/,""))??document.querySelector(i);if(!e)throw new Error(`Battle container "${i}" not found in document.`);return e}function cg(){var e;const i=globalThis;return i.State??((e=i.SugarCube)==null?void 0:e.State)}function dg(){var e;const i=globalThis;return i.Engine??((e=i.SugarCube)==null?void 0:e.Engine)}function ug(){const i=globalThis;return typeof i.jQuery=="function"?i.jQuery:typeof i.$=="function"?i.$:void 0}function ar(i){return{side:i.side,unitId:i.unitId,name:i.name,family:i.family,sprite:i.sprite,scale:i.scale,isBoss:i.isBoss,hp:i.hp,maxHp:i.maxHp}}async function Vc(i,e,t){const n=e.bookId??"ashmere",r=await i.loadContentPack(n),s=r.getEncounter(e.encounterId),a=r.getArena(s.arenaId);if(e.container===void 0&&!e.createHud)throw new Error("Battle container is required when createHud is not provided.");const o=e.container!==void 0?lg(e.container):null,l=cg();let c;e.campaign?c=Bi(e.campaign,r,n):l!=null&&l.variables?(c=Bi(l.variables.campaign,r,n),l.variables.campaign=c):c=Bi(void 0,r,n);const d=po(c,r);let h=!1,p=!1,u=null,g=[],_=[],m=0,f=null,E=null;const M=ug(),S=()=>{J()};let A=null;e.registerTeardown?A=e.registerTeardown(()=>J()):M&&typeof document<"u"&&(M(document).one(":passagestart",S),A=()=>{M(document).off(":passagestart",S)});const w=(N,Q)=>{if(J(),!N)return;if(e.onNavigate){e.onNavigate(N,Q);return}const V=dg();V&&typeof V.play=="function"&&V.play(N)},C=(N,Q)=>{if(!u)return;const ie=(N==="player"?u.player:u.enemy).units.find(he=>he.unitId===Q);return ie?ar(ie):void 0},D=()=>{if(!u||!E||!E.setReserves)return;const N=u.player.units.filter((V,ie)=>ie!==u.player.activeIndex&&V.hp>0).map(ar),Q=u.enemy.units.filter((V,ie)=>ie!==u.enemy.activeIndex&&V.hp>0).map(ar);E.setReserves(N,Q)},b=N=>{if(h||!f||!E)return;const Q=e.seed!==void 0?e.seed+m:(Date.now()^m*2654435761)>>>0;u=Do(r,{encounterId:e.encounterId,playerSquad:N.map(he=>({...he})),seed:Q}),g=[];const V=tt(u,"player"),ie=tt(u,"enemy");E.setUnits(ar(V),ar(ie)),D(),E.setWeather(null),f.hideTeamSelect(),f.hideResultOverlay(),f.clearLog(),f.renderBattle(u,!1)},y=async N=>{if(!(h||!u||!f||!E)&&(f.appendLogEvents(N,u.round),await E.playEvents(N,{resolveUnit:C,beatMs:e.beatMs}),!(h||!u||!f))){if(D(),u.phase==="FINISHED"){const Q=N.find(V=>V.type==="BATTLE_END");g=Q&&Q.type==="BATTLE_END"?[...Q.xpResults]:[],f.renderBattle(u,!0),u.winner==="player"?(is(c,u,g,r),f.showVictory(u,g)):f.showDefeat(u);return}f.renderBattle(u,!1),u.phase==="AWAITING_ACTION"&&Ft(u,"player",r).autoSkip&&await I(void 0)}},I=async N=>{if(!(h||p||!u||!f||!E)&&u.phase!=="FINISHED"){p=!0,f.renderBattle(u,!0);try{let Q;if(u.phase==="AWAITING_FORCED_SWAP"){if(!N||N.type!=="SWAP"){p=!1,f.renderBattle(u,!1);return}Q=No(u,N.targetIndex).events}else Q=Uo(u,r,N).events;p=!1,await y(Q)}catch(Q){p=!1,!h&&u&&f&&f.renderBattle(u,!1),console.error("[AshmereBattlefield] Error resolving battle turn:",Q)}}};f=(e.createHud??Yo)({container:o,pack:r,cameraMode:c.cameraMode,callbacks:{onTeamConfirm:N=>{h||(c.lastSquadIds=[...N],_=go(c,N,r),m=0,b(_))},onAction:N=>{I(N)},onCameraModeChange:N=>{h||(c.cameraMode=N,E==null||E.setCameraMode(N),f==null||f.setCameraMode(N))},onVictoryContinue:()=>{h||w(e.onWin,"victory")},onDefeatRetry:()=>{h||p||(m+=1,b(_))},onDefeatContinue:()=>{h||(u&&is(c,u,[],r),w(e.onLose,"defeat"))}}}),E=(e.createStage??(N=>new Gc(N)))({container:f.getStageContainer(),arenaBackdropUrl:a.backdrop,cameraMode:c.cameraMode,onCallout:N=>{h||f==null||f.showCallout(N)}});const $=mo(c,r);f.showTeamSelect({encounter:s,roster:$,lastSquadIds:c.lastSquadIds,hardMode:c.hardMode,autoRallied:d,maxSquadSize:3,pack:r});function J(){if(!h){if(h=!0,A){const N=A;A=null,N()}E&&(E.cancelPlayback(),E.dispose(),E=null),f&&(f.dispose(),f=null),t==null||t()}}return{get state(){return u},campaign:c,dispose:J}}const Wc="0.6.0-m6";function or(){var t,n;const i=globalThis,e=i.State??((t=i.SugarCube)==null?void 0:t.State);return(n=e==null?void 0:e.variables)==null?void 0:n.campaign}function Xc(i){const e=ns(i),t=new Map;let n=null;function r(){if(n){const s=n;n=null,s.dispose()}}return{version:Wc,async start(s){r();const a=s.bookId??"ashmere",o=await e.loadContentPack(a);t.set(a,o);const l=await Vc(e,s,()=>{n===l&&(n=null)});n=l},destroy:r,async preload(s="ashmere"){const a=await e.preload(s);t.set(s,a)},exportCampaignCode(s){const a=s??or(),o=t.get("ashmere"),l=Bi(a,o,"ashmere");return _o(l)},importCampaignCode(s){return xo(s)},restCompendium(s){const a=s??or();if(!a||typeof a!="object")return;const o=a,l=typeof o.bookId=="string"?o.bookId:"ashmere",c=t.get(l)??t.get("ashmere");co(o,c)},createDefaultCampaign(s="ashmere"){return dr(t.get(s),s)},createStoryCampaign(s="ashmere"){return lo(t.get(s),s)},recruitCompanion(s,a){const o=s??or();if(!o||typeof o!="object")return!1;const l=o,c=typeof l.bookId=="string"?l.bookId:"ashmere",d=t.get(c)??t.get("ashmere");return uo(l,a,d)},getDownedCount(s){const a=s??or();return!a||typeof a!="object"?0:ho(a)},getRosterRows(s){const a=s??or();if(!a||typeof a!="object")return[];const o=a,l=typeof o.bookId=="string"?o.bookId:"ashmere",c=t.get(l)??t.get("ashmere");return fo(o,c)}}}const $c=Xc();return typeof window<"u"&&(window.AshmereBattlefield=$c),q.AB_HUD_CSS=Bo,q.ArenaDiorama=Bc,q.AshmereBattlefield=$c,q.BACKLINE_POSITIONS=rr,q.BattleHud=qo,q.BattleStage=Gc,q.CAMERA_LOOK_AT=Vi,q.CAMPAIGN_CODE_PREFIX=Oi,q.CAMPAIGN_SCHEMA_VERSION=ni,q.CANONICAL_FAMILY_IDS=sn,q.CANONICAL_FAMILY_NAMES=an,q.DEFAULT_BEAT_MS=kc,q.DESKTOP_CAMERA_POS=ii,q.DataLoadError=Ut,q.FAMILY_COLORS=Zr,q.FAMILY_MATRIX=bo,q.HUD_FAMILY_COLORS=Bn,q.HUD_STYLE_ELEMENT_ID=ms,q.MAX_LEVEL=Un,q.MIN_LEVEL=cr,q.NEUTRAL_MULTIPLIER=Mo,q.STANDEE_POSITIONS=Jr,q.STARTER_COMPANION_IDS=so,q.STORY_STARTER_ID=ro,q.STRONG_MULTIPLIER=yo,q.StandeeRig=Qn,q.TurnEventPlayer=zc,q.VERSION=Wc,q.WEAK_MULTIPLIER=So,q.WEATHER_PRESETS=ir,q.WeatherController=Fc,q.applyBattleResultToCampaign=is,q.applyHardModeAutoRally=po,q.applyUnitXp=no,q.buildAbilityButtonViewModels=zo,q.buildCompendiumRoster=mo,q.buildFieldDraughtViewModel=Ho,q.buildPlayerSquadInputs=go,q.chooseAiAction=Co,q.chooseAiForcedSwap=Po,q.chooseTacticalAction=ps,q.chooseWildAction=Io,q.clampLevel=Vt,q.clearDataCache=od,q.computeCameraFraming=gs,q.computeCameraOffset=jo,q.computeSandstormFlatReduction=ss,q.computeUnitStats=Nn,q.createBattle=Do,q.createBattleHud=Yo,q.createBattlefieldAPI=Xc,q.createContentLoader=ns,q.createContentPack=to,q.createDefaultCampaign=dr,q.createPlaceholderTexture=Oc,q.createRng=vo,q.createStoryCampaign=lo,q.cumulativeXpForLevel=ld,q.detectMobileViewport=Hc,q.distributeEncounterXp=io,q.ensureCampaign=Bi,q.evaluateAttackHit=Ao,q.evaluateAttackRawDamage=os,q.evaluateMitigatedDamage=ls,q.exportCampaignCode=_o,q.extractBookId=nd,q.findAbilitySlot=Ro,q.formatTurnEventToLog=Wo,q.formatTurnEventsBatch=Xo,q.getActiveUnit=tt,q.getCampaignRosterRows=fo,q.getCompendiumUnitMaxHp=Fn,q.getDownedCount=ho,q.getEffectiveAccuracy=hs,q.getEffectiveSpeed=us,q.getEffectiveness=Nt,q.getFieldDraughtHealAmount=as,q.getLegalActions=Ft,q.getLegalSwapIndices=zi,q.getOpponentSide=On,q.getSandstormFlatReduction=hd,q.getTeam=on,q.getTypeMultiplier=ki,q.hasStatus=tn,q.importCampaignCode=xo,q.injectHudStyles=ko,q.isDirectDamageAbility=wo,q.isHostileAbility=To,q.isUnitAlive=Ke,q.isUnitStunned=cs,q.loadBook=rd,q.loadContentPack=sd,q.loadCore=id,q.preloadData=ad,q.previewAbilityDamage=fs,q.recruitCompanion=uo,q.resolveInitialTeamSelection=Vo,q.resolveRound=Uo,q.resolveWeatherPreset=Nc,q.restCompendium=co,q.shouldOpenAllyPicker=Go,q.startBattleSession=Vc,q.submitForcedSwap=No,q.unitCountsAsStatus=ds,q.validateCampaignObject=rs,q.xpToNextLevel=Fi,Object.defineProperty(q,Symbol.toStringTag,{value:"Module"}),q})({});
