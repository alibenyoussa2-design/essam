let clickCount = 0;
let currentPerfume = null;
let currentBottle = null;

// «·œŒÊ· «·”—Ì (5 ‰ﬁ—«  ⁄·Ï «·⁄‰Ê«‰)
document.getElementById('secret-trigger').addEventListener('click', () => {
    clickCount++;
    if (clickCount === 5) {
        document.getElementById('customer-page').classList.add('hidden');
        document.getElementById('admin-page').classList.remove('hidden');
        clickCount = 0;
    }
    setTimeout(() => { clickCount = 0; }, 3000);
});

function uploadItem() {
    const type = document.getElementById('uploadType').value;
    const name = document.getElementById('itemName').value;
    const file = document.getElementById('itemFile').files[0];

    if(!name || !file) return alert("√ﬂ„· «·»Ì«‰« ");

    const reader = new FileReader();
    reader.onload = (e) => {
        let storageKey = type === 'perfume' ? 'e_perfumes' : 'e_bottles';
        let data = JSON.parse(localStorage.getItem(storageKey) || "[]");
        data.push({ name, image: e.target.result });
        localStorage.setItem(storageKey, JSON.stringify(data));
        alert(" „ «·Õ›Ÿ »‰Ã«Õ!");
        location.reload();
    };
    reader.readAsDataURL(file);
}

function loadStore() {
    const perfumes = JSON.parse(localStorage.getItem('e_perfumes') || "[]");
    const bottles = JSON.parse(localStorage.getItem('e_bottles') || "[]");
    
    document.getElementById('perfumesDisplay').innerHTML = perfumes.map((p, i) => `
        <div class="card" onclick="selectItem('perfume', '${p.name}', this)">
            <img src="${p.image}"> <p>${p.name}</p>
        </div>
    `).join('') || "«·„ Ã— ›«—€.";

    document.getElementById('bottlesDisplay').innerHTML = bottles.map((b, i) => `
        <div class="card" onclick="selectItem('bottle', '${b.name}', this)">
            <img src="${b.image}"> <p>${b.name}</p>
        </div>
    `).join('');
}

function selectItem(type, name, element) {
    if(type === 'perfume') {
        currentPerfume = name;
        document.querySelectorAll('#perfumesDisplay .card').forEach(c => c.classList.remove('selected'));
        document.getElementById('bottle-section').classList.remove('hidden');
    } else {
        currentBottle = name;
        document.querySelectorAll('#bottlesDisplay .card').forEach(c => c.classList.remove('selected'));
        document.getElementById('user-info-section').classList.remove('hidden');
    }
    element.classList.add('selected');
}

function submitOrder() {
    const order = {
        name: document.getElementById('custName').value,
        phone: document.getElementById('custPhone').value,
        address: document.getElementById('custAddress').value,
        budget: document.getElementById('userBudget').value,
        perfume: currentPerfume, bottle: currentBottle,
        date: new Date().toLocaleString('ar-DZ')
    };
    let orders = JSON.parse(localStorage.getItem('e_orders') || "[]");
    orders.push(order);
    localStorage.setItem('e_orders', JSON.stringify(orders));
    alert(" „ ≈—”«· ÿ·»ﬂ »‰Ã«Õ!");
    location.reload();
}

function login() {
    if(document.getElementById('adminPass').value === "essam2025") {
        document.getElementById('login-section').classList.add('hidden');
        document.getElementById('admin-content').classList.remove('hidden');
        loadOrders();
    } else { alert("ﬂ·„… «·„—Ê— Œ«ÿ∆…"); }
}

function loadOrders() {
    const orders = JSON.parse(localStorage.getItem('e_orders') || "[]");
    document.getElementById('ordersList').innerHTML = orders.reverse().map(o => `
        <div class="order-item">
            <b>«·“»Ê‰:</b> ${o.name} (${o.phone}) <br>
            <b>«·ÿ·»:</b> ${o.perfume} + ${o.bottle} <br>
            <b>«·„Ì“«‰Ì…:</b> ${o.budget} œÃ
        </div>
    `).join('');
}

function clearSystem() {
    if(confirm("Õ–› ﬂ· ‘Ì¡ø")) { localStorage.clear(); location.reload(); }
}

loadStore();