class ConfigManager{constructor(){this.config=null;this.defaultConfig={site:{loginUrl:"https://ticketu.ir",appUrl:"https://app.ticketu.ir",hotelUrl:"https://hotelyas.ir"},contact:{telegramUrl:"https://t.me/poshtibani_parvazonline",contactPage:"https://faxir.ir"}}}
async load(){try{const r=await fetch('/config.json?v='+Date.now());this.config=r.ok?await r.json():this.defaultConfig}catch{this.config=this.defaultConfig}return this.config}
get(p){return p.split('.').reduce((o,k)=>o?.[k],this.config)}}

class App{constructor(){this.cm=new ConfigManager();this.config=null}
async init(){this.config=await this.cm.load();
document.getElementById('login-btn')?.setAttribute('href',this.config.site.loginUrl);
document.getElementById('app-btn')?.setAttribute('href',this.config.site.appUrl);
document.getElementById('telegram-btn')?.setAttribute('href',this.config.contact.telegramUrl);
document.getElementById('whatsapp-btn')?.setAttribute('href',this.config.contact.contactPage);
document.querySelectorAll('.card').forEach(c=>{c.href=c.querySelector('h3').textContent.includes('هتل')?this.config.site.hotelUrl:this.config.site.loginUrl;});
const img=new Image();img.src='banner.webp';img.onerror=()=>{document.getElementById('header')?.setAttribute('data-fallback','true');};
document.querySelectorAll('.loading').forEach(el=>{el.classList.remove('loading');el.classList.add('loaded');});
}}

if(document.readyState==='loading'){document.addEventListener('DOMContentLoaded',()=>new App().init());}else{new App().init();}