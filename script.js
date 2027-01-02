const KATEGORI = ["jackets", "sweatshirts", "t-shirts", "pants", "hats", "bags", "accessories", "all"];

// UKURAN per kategori
const UKURAN = {
  pats: ["28", "30", "32", "34"],
  hats: ["All Size"],
  bags: ["All Size"],
  accessories: ["All Size"]
};
const UKURAN_BAJU = ["S", "M", "L", "XL", "XXL"];

const rupiah = n => "Rp" + n.toLocaleString("id-ID");

function kartu([nama, harga, foto, kategori, belakang]) {
  const pilihan = (UKURAN[kategori] || UKURAN_BAJU).map(u => `<option>${u}</option>`).join("");
  const sisi = (f, teks) => `<div class="gambar" ${f ? `style="background-image:url('${f}')"` : ""}>${f ? "" : teks}</div>`;
  return `<article>
    <div class="geser">${sisi(foto, "Depan")}${belakang ? sisi(belakang, "Belakang") : ""}</div>
    <h3>${nama}</h3><p>${rupiah(harga)}</p>
    <select aria-label="Ukuran">${pilihan}</select>
    <a class="tombol" href="#keranjang" data-beli="${nama}">+ Keranjang</a>
  </article>`;
}

document.getElementById("daftar").innerHTML = KATEGORI.map(k => {
  const isi = PRODUK.filter(p => k === "all" || p[3] === k);
  return `<details class="kategori" name="kategori">
    <summary>${k}</summary>
    <div class="grid">${isi.map(kartu).join("")}</div>
  </details>`;
}).join("");

const keranjang = {};
function tampil() {
  let total = 0, banyak = 0, baris = "", teks = "Halo, saya mau pesan:";
  for (const [kunci, item] of Object.entries(keranjang)) {
    total += item.harga * item.n;
    banyak += item.n;
    baris += `<p>${kunci} × ${item.n} <a href="#keranjang" data-hapus="${kunci}">[kurangi]</a></p>`;
    teks += `\n- ${kunci} x${item.n}`;
  }
  teks += `\nTotal: ${rupiah(total)}`;
  document.getElementById("jumlah").textContent = banyak;
  document.getElementById("isi").innerHTML = banyak
    ? `${baris}<p><b>Total: ${rupiah(total)}</b></p><a class="tombol" target="_blank" rel="noopener" href="https://wa.me/${NOMOR_WA}?text=${encodeURIComponent(teks)}">Pesan via WhatsApp</a>`
    : "<p>Keranjang masih kosong.</p>";
}

document.addEventListener("click", e => {
  const { beli, hapus } = e.target.dataset;
  if (beli) {
    e.preventDefault();
    const ukuran = e.target.closest("article").querySelector("select").value;
    const kunci = `${beli} (${ukuran})`;
    keranjang[kunci] ||= { harga: PRODUK.find(p => p[0] === beli)[1], n: 0 };
    keranjang[kunci].n++;
  } else if (hapus) {
    e.preventDefault();
    if (--keranjang[hapus].n < 1) delete keranjang[hapus];
  } else return;
  tampil();
});
tampil();
