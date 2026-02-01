const products = [
  { id:1, name:"Smartphone", price:15000, rating:4.5, category:"Electronics", image:"images/smartphone.png" },
  { id:2, name:"Laptop", price:55000, rating:4.7, category:"Electronics", image:"images/laptop.png" },
  { id:3, name:"Headphones", price:2000, rating:4.2, category:"Electronics", image:"images/headphones.png" },
  { id:4, name:"Smart Watch", price:3500, rating:4.1, category:"Electronics", image:"images/smartwatch.png" },
  { id:5, name:"Bluetooth Speaker", price:1800, rating:4.6, category:"Electronics", image:"images/speaker.png" },
  { id:6, name:"T-Shirt", price:799, rating:4.0, category:"Fashion", image:"images/tshirt.png" },
  { id:7, name:"Jeans", price:1999, rating:4.3, category:"Fashion", image:"images/jeans.png" },
  { id:8, name:"Jacket", price:2999, rating:4.4, category:"Fashion", image:"images/jacket.png" },
  { id:9, name:"Sneakers", price:2499, rating:4.6, category:"Fashion", image:"images/sneakers.png" },
  { id:10, name:"Formal Shoes", price:2699, rating:4.2, category:"Fashion", image:"images/shoes.png" },
  { id:11, name:"Novel", price:499, rating:4.1, category:"Books", image:"images/novel.png" },
  { id:12, name:"Programming Book", price:899, rating:4.8, category:"Books", image:"images/programming-book.png" },
  { id:13, name:"Notebook", price:199, rating:3.9, category:"Books", image:"images/notebook.png" },
  { id:14, name:"Cookbook", price:599, rating:4.2, category:"Books", image:"images/cookbook.png" },
  { id:15, name:"Exam Guide", price:699, rating:4.4, category:"Books", image:"images/exam-guide.png" },
  { id:16, name:"Table Lamp", price:1299, rating:4.4, category:"Home", image:"images/lamp.png" },
  { id:17, name:"Wall Clock", price:699, rating:4.1, category:"Home", image:"images/clock.png" },
  { id:18, name:"Curtains", price:1599, rating:4.3, category:"Home", image:"images/curtains.png" },
  { id:19, name:"Mixer Grinder", price:3499, rating:4.5, category:"Home", image:"images/mixer.png" },
  { id:20, name:"Study Lamp", price:999, rating:4.4, category:"Home", image:"images/study-lamp.png" },
  { id:21, name:"Backpack", price:1499, rating:4.3, category:"Accessories", image:"images/backpack.png" },
  { id:22, name:"Sunglasses", price:999, rating:4.2, category:"Accessories", image:"images/sunglasses.png" },
  { id:23, name:"Wallet", price:799, rating:4.1, category:"Accessories", image:"images/wallet.png" },
  { id:24, name:"Belt", price:499, rating:4.0, category:"Accessories", image:"images/belt.png" },
  { id:25, name:"Wrist Band", price:299, rating:3.9, category:"Accessories", image:"images/wristband.png" }
];

const grid = document.getElementById("productGrid");
const modal = document.getElementById("modalOverlay");
let cart = 0;

function render(list) {
  grid.innerHTML = list.map(p => `
    <div class="product-card" onclick="openModal(${p.id})">
      <div class="image-box"><img src="${p.image}" onerror="this.src='https://via.placeholder.com/400?text=${p.name}'"></div>
      <span style="font-size:0.75rem; color:var(--primary); font-weight:800; text-transform:uppercase;">${p.category}</span>
      <h3 style="margin:5px 0;">${p.name}</h3>
      <div class="star-rating">
        <div class="stars-outer">
          <div class="stars-inner" style="width:${(p.rating / 5) * 100}%"></div>
        </div>
        <span class="rating-num">${p.rating}</span>
      </div>
      <div class="price-row">
        <span class="price">₹${p.price.toLocaleString('en-IN')}</span>
        <button class="add-btn" onclick="event.stopPropagation(); add();">Add</button>
      </div>
    </div>
  `).join('');
}

function openModal(id) {
  const p = products.find(i => i.id === id);
  if (!p) return;
  document.getElementById("modalImg").src = p.image;
  document.getElementById("modalTitle").innerText = p.name;
  document.getElementById("modalCat").innerText = p.category;
  document.getElementById("modalPrice").innerText = "₹" + p.price.toLocaleString('en-IN');
  document.getElementById("modalRatingNum").innerText = p.rating;
  document.getElementById("modalStarsInner").style.width = (p.rating / 5) * 100 + "%";
  modal.style.display = "flex";
}

function closeModal() { modal.style.display = "none"; }
function add() { cart++; document.getElementById("cartCount").innerText = cart; }

document.getElementById("closeBtn").onclick = closeModal;
window.onclick = (e) => { if(e.target == modal) closeModal(); };

function applyFilters() {
  const cat = document.getElementById("categoryFilter").value;
  const sort = document.getElementById("sortSelect").value;
  let filtered = [...products];
  if(cat !== 'all') filtered = filtered.filter(p => p.category === cat);
  if(sort === 'price-asc') filtered.sort((a,b) => a.price - b.price);
  else if(sort === 'price-desc') filtered.sort((a,b) => b.price - a.price);
  else if(sort === 'name-asc') filtered.sort((a,b) => a.name.localeCompare(b.name));
  else if(sort === 'name-desc') filtered.sort((a,b) => b.name.localeCompare(a.name));
  else if(sort === 'rating-asc') filtered.sort((a,b) => a.rating - b.rating);
  else if(sort === 'rating-desc') filtered.sort((a,b) => b.rating - a.rating);
  render(filtered);
}

document.querySelectorAll('select').forEach(s => s.addEventListener('change', applyFilters));
render(products);
