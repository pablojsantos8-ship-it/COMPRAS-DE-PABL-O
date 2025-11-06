const productList = document.getElementById("product-list");
const cartSection = document.getElementById("cart-section");
const cartCount = document.getElementById("cart-count");
const cartItems = document.getElementById("cart-items");
const total = document.getElementById("total");

let cart = [];

// ✅ Carregar produtos da API
async function loadProducts() {
  const res = await fetch("https://fakestoreapi.com/products");
  const products = await res.json();

  products.forEach(prod => {
    const div = document.createElement("div");
    div.classList.add("product");
    div.innerHTML = `
      <img src="${prod.image}" alt="${prod.title}">
      <h3>${prod.title}</h3>
      <p>R$ ${prod.price.toFixed(2)}</p>
      <button onclick="addToCart(${prod.id}, '${prod.title}', ${prod.price})">Adicionar ao carrinho</button>
    `;
    productList.appendChild(div);
  });
}

function addToCart(id, title, price) {
  const item = cart.find(i => i.id === id);
  if (item) {
    item.qtd++;
  } else {
    cart.push({ id, title, price, qtd: 1 });
  }
  updateCart();
}

function updateCart() {
  cartCount.textContent = cart.reduce((acc, i) => acc + i.qtd, 0);
  cartItems.innerHTML = "";
  let totalValue = 0;

  cart.forEach(item => {
    totalValue += item.price * item.qtd;
    const li = document.createElement("li");
    li.textContent = `${item.title} - R$ ${(item.price * item.qtd).toFixed(2)} (${item.qtd}x)`;
    cartItems.appendChild(li);
  });

  total.textContent = `Total: R$ ${totalValue.toFixed(2)}`;
}

// Alternar exibição do carrinho
document.getElementById("view-cart").addEventListener("click", () => {
  cartSection.classList.toggle("hidden");
});

// Buscar endereço via CEP
document.getElementById("buscar-cep").addEventListener("click", async () => {
  const cep = document.getElementById("cep").value.trim();
  if (cep.length < 8) {
    alert("Digite um CEP válido!");
    return;
  }
  const res = await fetch(`https://viacep.com.br/ws/${cep}/json/`);
  const data = await res.json();

  if (data.erro) {
    document.getElementById("endereco").textContent = "CEP não encontrado.";
  } else {
    document.getElementById("endereco").textContent = `${data.logradouro}, ${data.bairro} - ${data.localidade}/${data.uf}`;
  }
});

document.getElementById("finalizar").addEventListener("click", () => {
  alert("Compra finalizada com sucesso! 🚚");
  cart = [];
  updateCart();
});

loadProducts();
