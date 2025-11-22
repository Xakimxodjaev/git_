const earth = document.getElementById('earth');
const btn = document.querySelector('.btn');

async function getEarth() {
  const res = await fetch('https://api.bootprint.space/all/earth');
  const data = await res.json();

  earth.innerHTML = `
    <div class="card">
      <img src="${data.image}" alt="Earth">
      <h2>${data.fact}</h2>
    </div>
  `;
}

getEarth();

btn.addEventListener('click', getEarth);
