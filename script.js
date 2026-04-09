const url = "https://opensheet.elk.sh/1ziUo0CuCZdQh5TGyWAe2noC8o6YqoB54eUEUHSjemi8/Sheet1";

const list = document.getElementById("cardList");
const search = document.getElementById("search");

let cards = [];

fetch(url)
  .then(res => res.json())
  .then(data => {
    cards = data;
    displayCards(cards);
  });

function displayCards(data) {
  list.innerHTML = "";
  data.forEach(card => {
    const isHigh = Number(card.price) >= 10000;
    list.innerHTML += `
      <div class="card">
        ${isHigh ? '<div class="badge">高価買取</div>' : ''}
        <img src="${card.image}">
        <div class="card-content">
          <div class="name">${card.name}</div>
          <div class="price">¥${Number(card.price).toLocaleString()}</div>
        </div>
      </div>
    `;
  });
}

search.addEventListener("input", () => {
  const keyword = search.value;
  const filtered = cards.filter(c => c.name.includes(keyword));
  displayCards(filtered);
});