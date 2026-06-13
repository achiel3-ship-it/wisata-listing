const container = document.getElementById("wisata-container");

fetch("wisata.json")
  .then(response => response.json())
  .then(wisata => {

   wisata.forEach(item => {
    container.innerHTML += `
        <div class="card">
            <img src="${item.gambar}" alt="${item.nama}">
            <div class="card-content">
                <h3>${item.nama}</h3>

                <p class="location">${item.lokasi}</p>

                <p class="price">
                     ${item.harga}
                </p>

                <p class="desc">${item.deskripsi}</p>
            </div>
        </div>
    `;
});
  })
  .catch(error => {
    console.error("Gagal mengambil data:", error);
  });