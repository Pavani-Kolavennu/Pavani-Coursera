// Simple client-only store using localStorage
const STORAGE_KEY = 'greenleaf_cart_v1'

const PRODUCTS = [
  {id:'p1', name:'Monstera Deliciosa', price:24.99, category:'Foliage'},
  {id:'p2', name:'Snake Plant', price:19.50, category:'Foliage'},
  {id:'p3', name:'String of Pearls', price:14.00, category:'Hanging'},
  {id:'p4', name:'Pothos Marble', price:16.25, category:'Trailing'},
  {id:'p5', name:'Aloe Vera', price:12.00, category:'Succulents'},
  {id:'p6', name:'ZZ Plant', price:22.00, category:'Foliage'}
]

function loadCart(){
  try{ return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {} }catch(e){return {}}
}
function saveCart(cart){ localStorage.setItem(STORAGE_KEY, JSON.stringify(cart)); renderCartCount(); }

function cartTotalItems(){
  const cart = loadCart();
  return Object.values(cart).reduce((s,q)=>s+q,0)
}

function renderCartCount(){
  const els = document.querySelectorAll('#cart-count')
  els.forEach(el => el.textContent = cartTotalItems())
}

function productThumbSvg(name){
  const short = name.split(' ').slice(0,2).map(s=>s[0]).join('')
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='120' height='120'><rect width='100%' height='100%' rx='12' fill='%23ecfdf3'/><text x='50%' y='55%' font-size='34' text-anchor='middle' fill='%232d8f4f' font-family='Arial,Helvetica,sans-serif'>${short}</text></svg>`
  return 'data:image/svg+xml;utf8,' + encodeURIComponent(svg)
}

function renderProductsPage(){
  const root = document.getElementById('products-root')
  if(!root) return
  // group by category
  const byCat = {}
  PRODUCTS.forEach(p=>{ (byCat[p.category] = byCat[p.category] || []).push(p) })
  root.innerHTML = ''
  Object.keys(byCat).forEach(cat=>{
    const section = document.createElement('section')
    section.className = 'product-category'
    const h = document.createElement('h3'); h.className='category-title'; h.textContent = cat
    section.appendChild(h)
    const grid = document.createElement('div'); grid.className='products-grid'
    byCat[cat].forEach(p=>{
      const card = document.createElement('div'); card.className='card'
      card.innerHTML = `
        <div class="thumb"><img src="${productThumbSvg(p.name)}" alt="${p.name}" width="64" height="64"></div>
        <div class="plant-info">
          <p class="plant-name">${p.name}</p>
          <p class="plant-price">$${p.price.toFixed(2)}</p>
        </div>
        <div>
          <button data-id="${p.id}" class="add-btn">Add to Cart</button>
        </div>`
      grid.appendChild(card)
    })
    section.appendChild(grid)
    root.appendChild(section)
  })

  // wire buttons
  document.querySelectorAll('.add-btn').forEach(b=>{
    const id = b.dataset.id
    const cart = loadCart()
    if(cart[id]) b.disabled = true
    b.addEventListener('click', ()=>{
      const cart = loadCart();
      cart[id] = (cart[id]||0) + 1
      saveCart(cart)
      b.disabled = true
    })
  })
}

function renderCartPage(){
  const root = document.getElementById('cart-root')
  if(!root) return
  const cart = loadCart()
  root.innerHTML = ''
  const items = Object.keys(cart).map(id=>{
    const p = PRODUCTS.find(x=>x.id===id)
    return {product:p, qty:cart[id]}
  })
  if(items.length===0){ root.innerHTML = '<p>Your cart is empty.</p>'; return }

  const list = document.createElement('div'); list.className='cart-list'
  items.forEach(it=>{
    const el = document.createElement('div'); el.className='cart-item'
    el.innerHTML = `
      <div class="thumb"><img src="${productThumbSvg(it.product.name)}" alt="${it.product.name}" width="64" height="64"></div>
      <div style="flex:1">
        <div style="display:flex;justify-content:space-between;align-items:center">
          <strong>${it.product.name}</strong>
          <span>$${it.product.price.toFixed(2)}</span>
        </div>
        <div style="margin-top:8px;display:flex;justify-content:space-between;align-items:center">
          <div class="qty-controls">
            <button class="dec" data-id="${it.product.id}">-</button>
            <span class="qty" data-id="${it.product.id}">${it.qty}</span>
            <button class="inc" data-id="${it.product.id}">+</button>
          </div>
          <div>
            <button class="delete" data-id="${it.product.id}">Delete</button>
          </div>
        </div>
      </div>`
    list.appendChild(el)
  })
  root.appendChild(list)

  // summary
  const totalItems = items.reduce((s,i)=>s+i.qty,0)
  const totalCost = items.reduce((s,i)=>s + i.qty * i.product.price,0)
  const summary = document.createElement('div'); summary.className='cart-summary'
  summary.innerHTML = `<div><strong>Total items:</strong> ${totalItems}</div><div style="margin-top:6px"><strong>Total cost:</strong> $${totalCost.toFixed(2)}</div>`
  root.appendChild(summary)

  // wire controls
  root.querySelectorAll('.inc').forEach(b=>b.addEventListener('click', ()=>{
    const id = b.dataset.id; const cart = loadCart(); cart[id] = (cart[id]||0)+1; saveCart(cart); renderCartPage()
  }))
  root.querySelectorAll('.dec').forEach(b=>b.addEventListener('click', ()=>{
    const id = b.dataset.id; const cart = loadCart(); if(!cart[id]) return; cart[id] = cart[id]-1; if(cart[id]<=0) delete cart[id]; saveCart(cart); renderCartPage()
  }))
  root.querySelectorAll('.delete').forEach(b=>b.addEventListener('click', ()=>{
    const id = b.dataset.id; const cart = loadCart(); delete cart[id]; saveCart(cart); renderCartPage()
  }))
}

document.addEventListener('DOMContentLoaded', ()=>{
  renderCartCount()
  const id = document.body.id
  if(id === 'products-page') renderProductsPage()
  if(id === 'cart-page'){
    renderCartPage()
    const checkout = document.getElementById('checkout-btn')
    if(checkout) checkout.addEventListener('click', ()=>alert('Checkout Coming Soon'))
  }
})
