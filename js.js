function changeColor(color)
{
        element = document.querySelectorAll('.parag')
        for (let i = 0; i < element.length; i++)
        {
            element[i].classList.remove('red', 'blue', 'green');
            element[i].classList.add(color);
        }
}
    
function toggleTheme() {
    let task2 = document.querySelector('.light-theme, .dark-theme');
    
    if (task2.classList.contains('light-theme')) {
        task2.classList.replace('light-theme', 'dark-theme');  // ✅
    } else {
        task2.classList.replace('dark-theme', 'light-theme');  // ✅
    }
}

function toggleVisibility()
{
    let show = document.querySelector('.show');
    show.classList.toggle('hide');
}

function showTab(index)
{
   let tabText = ['hi!', 'bye!', 'welcome!'];
   let content = document.querySelector('.tab-content');
   content.textContent = tabText[index];
}

function changeListStyle(index)
{
    let row = document.querySelectorAll('.row');
    row[index].classList.toggle('red');
}