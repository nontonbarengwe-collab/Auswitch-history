document.getElementById("daftar").innerHTML = PRODUK.map(([nama, harga, foto]) => {
  const rp = "Rp" + harga.toLocaleString("id-ID");
  return `<article>
    <div class="gambar" ${foto ? `style="background-image:url('${foto}')"` : ""}>${foto ? "" : nama[0]}</div>
    <h3>${nama}</h3><p>${rp}</p>
    <a class="tombol" href="#produk" data-beli="${nama}">+ Keranjang</a>
  </article>`;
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
