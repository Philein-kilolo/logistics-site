const modal = document.getElementById('modal');

const openBtn = document.getElementById('openModal');

const closeBtn = document.querySelector('.close');

openBtn.addEventListener('click', () => {

    modal.style.display = 'block';

});

closeBtn.addEventListener('click', () => {

    modal.style.display = 'none';

});

window.addEventListener('click', (e) => {

    if(e.target === modal){

        modal.style.display = 'none';

    }

});