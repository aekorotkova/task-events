export function createButton() {
    const button = document.createElement('button');
    button.textContent = 'Удали меня';
    button.addEventListener('click', () => {
        button.remove();
    });
    document.body.appendChild(button);
}

export function createArrList(arr) {
    const ul = document.createElement('ul');
    arr.forEach(item => {
        const li = document.createElement('li');
        li.textContent = item;
        li.addEventListener('mouseover', () => {
            li.setAttribute('title', item);
        });
        ul.appendChild(li);
    });
    document.body.appendChild(ul);
}

export function createLink() {
    const link = document.createElement('a');
    link.href = 'https://tensor.ru/';
    link.textContent = 'tensor';
    let firstClick = true;
    link.addEventListener('click', (e) => {
        if (firstClick) {
            e.preventDefault();
            link.textContent += ' ' + link.href;
            firstClick = false;
        }
    });
    document.body.appendChild(link);
}

export function createList() {
    const ul = document.createElement('ul');
    const firstLi = document.createElement('li');
    firstLi.textContent = 'Пункт';
    firstLi.addEventListener('click', addExclamation);
    ul.appendChild(firstLi);
    const button = document.createElement('button');
    button.textContent = 'Добавить пункт';
    button.addEventListener('click', () => {
        const newLi = document.createElement('li');
        newLi.textContent = 'Пункт';
        newLi.addEventListener('click', addExclamation);
        ul.appendChild(newLi);
    });
    document.body.appendChild(ul);
    document.body.appendChild(button);
}

function addExclamation(e) {
    e.target.textContent += '!';
}