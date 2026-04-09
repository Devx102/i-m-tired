const input =document.getElementById('taskInput');
const button = document.getElementById('addBtn');
const takList= document.getElementById('taskList');

button.addEventListener('click',() => {
const taskText = input.value; // Get what user input

if(taskText ==='') return;//ignore empty input

const li =document.createElement('li')//create new list item
li.classList.add('border-white','border-2','bg-gray-500','rounded-[14px]','w-full','px-3')
li.textContent=taskText;//see text in list
takList.append(li);//add tp list

input.value = ''; //clear input


} )

input.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') {
    button.click();
  }
});

