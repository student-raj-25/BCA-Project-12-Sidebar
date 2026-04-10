const menuBtn = document.querySelector('.menu');
const sidebar = document.querySelector('.sidebar');

// adding event listener to menu btn
menuBtn.addEventListener('click', ()=>{
    sidebar.classList.add('showSidebar');
});

// adding event listener to document
document.addEventListener('mouseup', (e)=>{
    if(!sidebar.contains(e.target)){
    sidebar.classList.remove('showSidebar');
    }
});