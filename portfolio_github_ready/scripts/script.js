const c=document.querySelector('.cursor');
window.addEventListener('mousemove',e=>{
c.style.left=e.clientX+'px';
c.style.top=e.clientY+'px';
});

const r=document.querySelectorAll('.reveal');
const io=new IntersectionObserver(e=>{
e.forEach(i=>i.isIntersecting&&i.target.classList.add('active'));
},{threshold:.15});
r.forEach(el=>io.observe(el));

document.querySelectorAll('.theme-toggle').forEach(btn=>{
btn.onclick=()=>document.body.classList.toggle('light');
});
