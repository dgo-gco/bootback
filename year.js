titles.year='▦ Year';
const selectedYear=document.body.dataset.year||'1998';
document.querySelector('.year-options [data-year="'+selectedYear+'"]').setAttribute('aria-current','page');
document.querySelector('#year-current').textContent='You are in '+selectedYear+'.';

// Small-screen guidance is shared by every year and dismissible for this tab.
const mobileNotice=document.createElement('aside');mobileNotice.className='mobile-notice';mobileNotice.setAttribute('aria-label','Mobile browsing tip');
mobileNotice.innerHTML='<span><b>Best experienced on a desktop.</b> '+(selectedYear==='2010'?"It’s a desktop time machine, after all.":'It’s '+selectedYear+', after all.')+'</span><button aria-label="Dismiss mobile tip">Got it</button>';
document.body.prepend(mobileNotice);
let noticeDismissed=false;try{noticeDismissed=sessionStorage.getItem('bootback-mobile-tip')==='dismissed'}catch{}
const mobileQuery=matchMedia('(max-width: 800px)');
function updateMobileNotice(){const show=mobileQuery.matches&&!noticeDismissed;mobileNotice.hidden=!show;document.body.classList.toggle('mobile-notice-visible',show)}
mobileNotice.querySelector('button').onclick=()=>{noticeDismissed=true;try{sessionStorage.setItem('bootback-mobile-tip','dismissed')}catch{}updateMobileNotice()};mobileQuery.addEventListener('change',updateMobileNotice);updateMobileNotice();
