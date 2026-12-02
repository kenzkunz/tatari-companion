import './image-cache-register.mjs';
const floatingNavbar=document.querySelector('.navbar');
if(floatingNavbar&&floatingNavbar.dataset.fixedNavigationReady!=='true'){
  floatingNavbar.dataset.fixedNavigationReady='true';
  const spacer=document.createElement('div');
  spacer.className='navbar-spacer';
  spacer.setAttribute('aria-hidden','true');
  floatingNavbar.before(spacer);
  const syncNavbarHeight=()=>document.documentElement.style.setProperty('--public-navbar-height',`${floatingNavbar.offsetHeight}px`);
  syncNavbarHeight();
  new ResizeObserver(syncNavbarHeight).observe(floatingNavbar);
}
void import('./site-announcement.mjs?v=hidden1');
const nav=document.getElementById('navigation'),menu=document.querySelector('.menu-toggle');
if(nav&&menu&&nav.dataset.navigationReady!=='true'){
nav.dataset.navigationReady='true';
menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));});
const dropdowns=[...nav.querySelectorAll('details')];dropdowns.forEach(d=>d.addEventListener('toggle',()=>{if(d.open)dropdowns.forEach(other=>{if(other!==d)other.open=false;});}));
function closeMenus(){dropdowns.forEach(d=>d.open=false);nav.classList.remove('open');menu.setAttribute('aria-expanded','false');}
document.addEventListener('click',event=>{if(!event.target.closest('.navbar'))closeMenus();});document.addEventListener('keydown',event=>{if(event.key==='Escape')closeMenus();});
document.getElementById('support')?.addEventListener('click',()=>location.assign('https://ko-fi.com/kenzkunz'));
}

void import('./account-nav.mjs?v=discord-modal1');

void import('./site-content.mjs?v=schedule7');

void import('./site-footer.mjs?v=footer2');

// Community publishing is reviewed locally without touching hosted entries.
if(['localhost','127.0.0.1','[::1]'].includes(location.hostname))for(const a of document.querySelectorAll('a[href*="/information/"]'))if(/\/(redeem-codes|patch-notes|creators)\.html$/.test(a.pathname))a.search='?preview=1';

if(document.querySelector('.guide-shell'))void import('./guide-top.mjs');
