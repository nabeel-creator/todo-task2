console.log('Assalam o Alikum!');

function displayStoredValues() {
    let pushs = document.querySelector('.sidbar');
    for (let i = 0; i < localStorage.length; i++) {
        let key = localStorage.key(i);
        if (key.endsWith("1")) {
            let value = localStorage.getItem(key);
            pushs.innerHTML += `<div class="push">
                ${value}
                <button class="del">Delete</button>
            </div>`;
        }
    }
}

window.onload = displayStoredValues;

document.querySelector('#add').addEventListener('click', function() {
    let inputElement = document.getElementById('username');
    let value = inputElement.value;
    let pushs = document.querySelector('.sidbar');
    if (value === '') {
        return;
    } else {
        pushs.innerHTML += `<div class="push">
            ${value}
            <button class="del">Delete</button>
        </div>`;
        localStorage.setItem(value + "1", value);
        inputElement.value = '';
    }
});

document.addEventListener('DOMContentLoaded', function() {
    document.querySelector('.sidbar').addEventListener('click', function(event) {
        if (event.target.classList.contains('del')) {
            let del = event.target.closest('.push');
            let value = del.textContent.trim().replace('Delete', '').trim();
            del.remove();
            localStorage.removeItem(value + "1");
        }
    });
});

document.querySelector('#forget').addEventListener('click', function() {
    localStorage.clear();
    document.querySelector('.sidbar').innerHTML = '';
});

document.addEventListener('DOMContentLoaded', function() {
    document.querySelector('.sidbar').addEventListener('click', function(event) {
        if (event.target.classList.contains('push')) {
            if (event.target.style.backgroundColor !== 'green') {
                event.target.style.backgroundColor = 'green';
            }
            else if (event.target.style.backgroundColor === 'green') {
                event.target.style.backgroundColor = '';}
        }
    });
});

