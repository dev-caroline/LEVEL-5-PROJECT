const storedVisitors = localStorage.getItem('visitors');
const visitorSet = new Set(storedVisitors ? JSON.parse(storedVisitors) : []);
const count = document.getElementById('count');
const list = document.getElementById('visitorList');


const update = () => {
    count.textContent = visitorSet.size;
    list.innerHTML = "";
    list.innerHTML = Array.from(visitorSet).map(visitor => `<li class="list-group-item fs-5 fw-bold">. ${visitor}</li>`).join('');
    localStorage.setItem('visitors', JSON.stringify([...visitorSet]));
}

function addVisitor() {
    const visitorInput = document.getElementById('visitorId');
    const visitorId = visitorInput.value.trim();
    if (visitorId) {
        visitorSet.add(visitorId);
        update();
        visitorInput.value = '';
    }
}

function clearVisitor() {
    visitorSet.clear();
    update();
}

update();