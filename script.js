const bar = document.getElementById('bar');
const center = document.getElementById('center');
const close = document.getElementById('close');

if(bar){
    bar.addEventListener('click',()=>{
        center.classList.add('active');
    })
}
if(close){
    close.addEventListener('click',()=>{
        center.classList.remove('active');
    })
}