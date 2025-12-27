const contacts = new Map(JSON.parse(localStorage.getItem('contacts')) || []);

function update() {
    const list = document.getElementById('contactList');
    list.innerHTML = '';
    contacts.forEach((value, key) => {
        const li = document.createElement('li');
        li.className = 'list-group-item d-flex justify-content-between align-items-center';
        const span = document.createElement('span');
        span.innerHTML = `<strong>${key}</strong>: ${value}`;
        const btnGroup = document.createElement('div');
        btnGroup.className = 'btn-group';
        const editBtn = document.createElement('button');
        editBtn.className = 'btn btn-sm btn-outline-primary';
        editBtn.innerHTML = '<i class="bi bi-pencil"></i>';
        editBtn.onclick = () => editContact(key);
        const deleteBtn = document.createElement('button');
        deleteBtn.className = 'btn btn-sm btn-outline-danger';
        deleteBtn.innerHTML = '<i class="bi bi-trash"></i>';
        deleteBtn.onclick = () => deleteContact(key);
        btnGroup.appendChild(editBtn);
        btnGroup.appendChild(deleteBtn);
        li.appendChild(span);
        li.appendChild(btnGroup);
        list.appendChild(li);
    });

    localStorage.setItem('contacts', JSON.stringify([...contacts]));
}
const editContact = (key) => {
    const value = contacts.get(key);
    document.getElementById('name').value = key;
    document.getElementById('contact').value = value;
}

const deleteContact = (key) => {
    if (confirm(`Delete contact ${key}?`)) {
        contacts.delete(key);
        update();
    }
}

const addContact = () => {
    const name = document.getElementById('name').value.trim();
    const contact = document.getElementById('contact').value.trim();
    if (name && contact) {
        contacts.set(name, contact);
        update();
    }
}

const deleteAll = () => {
    const name = document.getElementById('name').value.trim();
    contacts.delete(name);
    update();
}

const search = () => {
    const searchName = document.getElementById('searchName').value.trim();
    alert(contacts.get(searchName) || 'Contact not found');
}

update()