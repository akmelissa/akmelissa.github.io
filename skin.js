const root=document.documentElement;
let on=false;
try{on=localStorage.getItem('arcade')==='1'}catch(e){}
root.classList.toggle('arcade',on);
addEventListener('DOMContentLoaded',()=>{
  const box=document.getElementById('skin');
  box.checked=root.classList.contains('arcade');
  box.onchange=()=>{
    root.classList.toggle('arcade',box.checked);
    try{localStorage.setItem('arcade',box.checked?'1':'0')}catch(e){}
  };
});
