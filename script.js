const inp = document.querySelector('input');
const add = document.querySelector('#add')
const todoBox = document.querySelector('.todo-box')
const edit = document.querySelector('#edit')
const del = document.querySelector('#del')

add.addEventListener('click', () => {
    const val = inp.value
    if(val.trim() === "") return;
   todoBox.innerHTML += `  <div class="todo">
                    <h4>${val}</h4>
                    <div class="crud">
                        <button id="edit"><i class="ri-edit-circle-line"></i></button>
                        <button id="del"><i class="ri-delete-bin-2-line"></i></button>
                    </div>
                </div>`
                ;

    inp.value = "";
})

edit.addEventListener('click', () => {
    
})