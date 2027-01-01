const KATEGORI = ["jaket", "kaos", "hoodie", "celana", "topi", "tas", "semua"];

function kartu([nama, harga, foto]) {
  return `<article>
    <div class="gambar" ${foto ? `style="background-image:url('${foto}')"` : ""}>${foto ? "" : nama[0]}</div>
    <h3>${nama}</h3><p>Rp${harga.toLocaleString("id-ID")}</p>
    <a class="tombol" href="#keranjang" data-beli="${nama}">+ Keranjang</a>
  </article>`;
}

document.getElementById("daftar").innerHTML = KATEGORI.map(k => {
  const isi = PRODUK.filter(p => k === "semua" || p[3] === k);
  return `<details class="kategori" name="kategori">
    <summary>${k}</summary>
    <div class="grid">${isi.map(kartu).join("")}</div>
  </details>`;
}).join("");

const keranjang = {};
function tampil() {
  let total = 0, banyak = 0, baris = "", teks = "Halo, saya mau pesan:";
  for (const [nama, n] of Object.entries(keranjang)) {
    const harga = PRODUK.find(p => p[0] === nama)[1];
    total += harga * n; banyak += n;
    baris += `<p>${nama} × ${n} <a href="#keranjang" data-hapus="${nama}">[kurangi]</a></p>`;
    teks += `\n- ${nama} x${n}`;
  }
  const rp = "Rp" + total.toLocaleString("id-ID");
  teks += `\nTotal: ${rp}`;
  document.getElementById("jumlah").textContent = banyak;
  document.getElementById("isi").innerHTML = banyak
    ? `${baris}<p><b>Total: ${rp}</b></p><a class="tombol" target="_blank" rel="noopener" href="https://wa.me/${NOMOR_WA}?text=${encodeURIComponent(teks)}">Pesan via WhatsApp</a>`
    : "<p>Keranjang masih kosong.</p>";
}
document.addEventListener("click", e => {
  const { beli, hapus } = e.target.dataset;
  if (beli) { e.preventDefault(); keranjang[beli] = (keranjang[beli] || 0) + 1; }
  else if (hapus) { e.preventDefault(); if (--keranjang[hapus] < 1) delete keranjang[hapus]; }
  else return;
  tampil();
});
tampil();
