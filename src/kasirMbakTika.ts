import * as readlinesync from "readline-sync";

interface Produk {
  id: string; //ID Produk
  nama: string; //Nama Produk
  jenis: string; //Jenis Produk
  harga: number; //Harga Dasar
  stok: number; //Jumlah Stok barang
  tersedia: boolean; //Status ketersediaan stok
}

//Keranjang belanja utk transaksi > 1 produk
interface ItemKeranjang {
  produk: Produk; 
  jumlahBeli: number; 
  hargaSatuan: number; 
  subtotalItem: number; 
}

let daftarProduk: Produk[] = [];

//Cari Produk ID
function cariProdukId(id: string): number {
  return daftarProduk.findIndex(
    (p: Produk) => p.id.toLowerCase() === id.toLowerCase(),
  );
}

//Agar sesuai dengan ID (tidak NaN & Negatif)
function validasiAngka(nilai: number): boolean {
  return !isNaN(nilai) && nilai >= 0;
}

//Pilih jenis produk
function pilihJenisProduk(): string {
  console.log("Pilih Jenis Produk:");
  console.log("1. Makanan | 2. Minuman | 3. Galon | 4. Gas");
  const pilihan: string = readlinesync.question("Pilih Jenis (1-4): ").trim();

  //Cek pilihan tombol jenis
  switch (pilihan) {
    case "1":
      return "makanan";
    case "2":
      return "minuman";
    case "3":
      return "galon";
    case "4":
      return "gas";
    default:
      return "";
  }
}

//Hitung harga satuan produk
function hitungHargaProduk(
  produk: Produk,
  tipeIsi: string,
  tipeGas: string,
): number {
  let hargaSatuan: number = produk.harga;

  //Jenis Produk
  switch (produk.jenis.toLowerCase()) {
    case "makanan":
    case "minuman":
      hargaSatuan = produk.harga;
      break;

    case "galon":
      if (tipeIsi === "beli_baru") {
        hargaSatuan += 23000;
      }
      break;

    case "gas":
      if (tipeGas === "3kg") {
        if (tipeIsi === "beli_baru") {
          hargaSatuan += 195000; //Harga Gas beli baru 3kg
        } else {
          hargaSatuan += 24000; //Harga isi ulang 3kg
        }
      } else if (tipeGas === "5kg") {
        if (tipeIsi === "beli_baru") {
          hargaSatuan += 430000; //Harga beli baru 5kg
        } else {
          hargaSatuan += 115000; //Harga isi Ulang 5kg
        }
      } else {
        console.log("Tidak tersedia");
      }
      break;

    default:
      hargaSatuan = produk.harga;
      break;
  }

  return hargaSatuan;
}

//Fitur CREATE
function tambahProduk(): void {
  console.log("\n------ TAMBAH PRODUK BARU (CREATE) ------");
  const id: string = readlinesync.question("Masukkan ID Produk: ").trim();

  //Cek validitas ID
  if (id === "") {
    console.log("ID Tidak Tersedia");
    return;
  }
  if (cariProdukId(id) !== -1) {
    console.log("ID Sudah Terdaftar");
    return;
  }

  const nama: string = readlinesync.question("Masukkan Nama Produk: ").trim();
  const jenis: string = pilihJenisProduk();
  const harga: number = parseFloat(
    readlinesync.question("Masukkan Harga Barang (Rp): "),
  );
  const stok: number = parseInt(
    readlinesync.question("Masukkan Jumlah Stok Barang: "),
  );

  //Validitas Data Produk
  if (
    nama === "" ||
    jenis === "" ||
    !validasiAngka(harga) ||
    !validasiAngka(stok)
  ) {
    console.log("Data Tidak Valid, Pastikan Nama dan Stok Barang Benar");
    return;
  }

  const produkBaru: Produk = {
    id: id,
    nama: nama,
    jenis: jenis,
    harga: harga,
    stok: stok,
    tersedia: stok > 0, //Otomatis tersedia apabila stok > 0
  };
  daftarProduk.push(produkBaru);
  console.log("Data Berhasil Ditambahkan!: ");
}

//Fitur READ 
function lihatProdukById(): void {
  console.log("\n------ LIHAT DETAIL PRODUK ID ------");
  if (daftarProduk.length === 0) {
    console.log("Data Produk Masih Kosong");
    return;
  }

  console.log("1. Tampilkan Seluruh Produk");
  console.log("2. Lihat Detail Produk Berdasarkan ID");
  const pilihRead: string = readlinesync.question("Pilih Opsi (1-2): ").trim();

  if (pilihRead === "1") {
    console.log("\n----- DAFTAR SELURUH PRODUK ------");
    daftarProduk.forEach((p: Produk, index: number) => {
      //ForEach berguna untuk menampilkan semua data
      console.log(
        index +
          1 +
          ". [" +
          p.id +
          "] " +
          p.nama +
          " (" +
          p.jenis +
          ") | Harga: Rp." +
          p.harga +
          " | Stok: " +
          p.stok,
      );
    });
  } else if (pilihRead === "2") {
    const id: string = readlinesync
      .question("Masukkan ID Produk yang Dicari: ")
      .trim();
    const indeks: number = cariProdukId(id);

    if (indeks !== -1) {
      const produk = daftarProduk[indeks]!;
      console.log("ID Produk      : " + produk.id);
      console.log("Nama Produk    : " + produk.nama);
      console.log("Jenis Produk   : " + produk.jenis);
      console.log("Harga Produk   : Rp. " + produk.harga);
      console.log("Stok           : " + produk.stok);
      console.log(
        "Ketersediaan   : " + (produk.tersedia ? "Tersedia" : "Kosong"),
      );
    } else {
      console.log("Data Tidak Ditemukan/Salah");
    }
  } else {
    console.log("Pilihan Tidak Valid.");
  }
}

//Fitur UPDATE
function ubahProduk(): void {
  console.log("\n------ UBAH DATA PRODUK (UPDATE) ------");
  const id: string = readlinesync
    .question("Masukkan ID Produk yang Akan Diubah: ")
    .trim();
  const indeks: number = cariProdukId(id);

  if (indeks === -1) {
    console.log("Data Tidak Ditemukan");
    return;
  }

  const produk = daftarProduk[indeks]!;
  console.log("(Tekan Enter Jika Tidak Ingin Mengubah Kolom Tertentu)");
  const inputNama: string = readlinesync
    .question("Nama Baru (" + produk.nama + "): ")
    .trim();

  console.log(
    "Jenis Saat Ini: " + produk.jenis + " (Tekan Enter untuk tetap)",
  );
  console.log("1. Makanan | 2. Minuman | 3. Galon | 4. Gas");
  const inputJenisTombol: string = readlinesync
    .question("Pilih Jenis Baru (1-4 / Enter): ")
    .trim();

  //Pilih jenis baru 
  let jenisBaru: string = produk.jenis;
  if (inputJenisTombol === "1") jenisBaru = "makanan";
  else if (inputJenisTombol === "2") jenisBaru = "minuman";
  else if (inputJenisTombol === "3") jenisBaru = "galon";
  else if (inputJenisTombol === "4") jenisBaru = "gas";

  const inputHarga: string = readlinesync
    .question("Harga Baru (" + produk.harga + "): ")
    .trim();
  const inputStok: string = readlinesync
    .question("Stok Baru (" + produk.stok + "): ")
    .trim();

  //Jika Input Kosong, Pakai Nilai Lama
  const namaBaru: string = inputNama !== "" ? inputNama : produk.nama;
  const hargaBaru: number =
    inputHarga !== "" ? parseFloat(inputHarga) : produk.harga;
  const stokBaru: number =
    inputStok !== "" ? parseInt(inputStok) : produk.stok;

  if (!validasiAngka(hargaBaru) || !validasiAngka(stokBaru)) {
    console.log("Input Harga atau Stok Tidak Valid");
    return;
  }

  //UPDATE Data Pada Array
  produk.nama = namaBaru;
  produk.jenis = jenisBaru;
  produk.harga = hargaBaru;
  produk.stok = stokBaru;
  produk.tersedia = stokBaru > 0; //sistem Status Otomatis

  console.log("Data Berhasil Dimasukkan!");
}

//Fitur DELETE
function hapusProduk(): void {
  console.log("\n------ HAPUS DATA PRODUK -----");
  if (daftarProduk.length === 0) {
    console.log("Data Produk Masih Kosong");
    return;
  }

  const id: string = readlinesync
    .question("Masukkan ID Produk yang Akan Dihapus: ")
    .trim();
  const indeks: number = cariProdukId(id);

  if (indeks === -1) {
    console.log("Data Tidak Ditemukan");
    return;
  }

  const produk = daftarProduk[indeks]!;
  console.log(
    "Produk ditemukan: " + produk.nama + " (Stok: " + produk.stok + ")",
  );
  const konfirmasi: string = readlinesync
    .question("Yakin ingin menghapus data ini? (1. Ya / 2. Tidak): ")
    .trim();

  if (konfirmasi === "1") {
    daftarProduk.splice(indeks, 1); //Utk Menghapus produk dari array
    console.log("Data berhasil dihapus!");
  } else {
    console.log("Penghapusan dibatalkan.");
  }
}

//Fitur SEARCH & FILTER Produk ID
function cariProduk(): void {
  console.log("\n----- CARI PRODUK -----");
  if (daftarProduk.length === 0) {
    console.log("Data Produk Masih Kosong");
    return;
  }

  console.log("1. Cari Berdasarkan Kata Kunci Nama");
  console.log("2. Filter Berdasarkan Jenis Produk");
  const pilihCari: string = readlinesync.question("Pilih Opsi (1-2): ").trim();

  if (pilihCari === "1") {
       const katakunci: string = readlinesync
      .question("Masukkan Nama Produk: ")
      .trim()
      .toLowerCase();

    //Validasi kata kunci
    if (katakunci === "") {
      console.log("Kata kunci tidak boleh kosong");
      return;
    }

    let jumlahKetemu: number = 0;
    //Looping array
    for (let i: number = 0; i < daftarProduk.length; i++) {
      const p = daftarProduk[i]!;
      if (p.nama.toLowerCase().includes(katakunci)) {
        console.log(
          "- [" +
            p.id +
            "] [" +
            p.nama +
            "] [" +
            p.jenis +
            "] | Harga: Rp." +
            p.harga +
            " | Stok: " +
            p.stok,
        );
        jumlahKetemu++;
      }
    }

    if (jumlahKetemu === 0) {
      console.log("Data Tidak Ditemukan");
    } else {
      console.log("Jumlah hasil Ditemukan: " + jumlahKetemu + " produk.");
    }
  } else if (pilihCari === "2") {
    const filterJenis: string = pilihJenisProduk();

    if (filterJenis === "") {
      console.log("Pilihan Jenis Tidak Valid");
      return;
    }

    //FILTER ARRAY
    const hasilFilter: Produk[] = daftarProduk.filter(
      (p: Produk) => p.jenis.toLowerCase() === filterJenis,
    );

    if (hasilFilter.length === 0) {
      console.log("Data Tidak Ditemukan");
    } else {
      //LOOP
      for (const p of hasilFilter) {
        console.log(
          "- [" +
            p.id +
            "] [" +
            p.nama +
            "] [" +
            p.jenis +
            "] | Harga: Rp." +
            p.harga +
            " | Stok: " +
            p.stok,
        );
      }
      console.log("Jumlah hasil ditemukan: " + hasilFilter.length + " produk.");
    }
  } else {
    console.log("Pilihan Tidak Valid");
  }
}

//Fitur Transaksi Kasir
function prosesTransaksi(): void {
  console.log("\n------TRANSAKSI KASIR------");
  if (daftarProduk.length === 0) {
    console.log("Data Produk Masih Kosong");
    return;
  }

  const keranjang: ItemKeranjang[] = [];
  let subtotalKeseluruhan: number = 0;
  let tambahLagi: string = "1";

  //Loop tambah barang > 1 jenis
  do {
    const id: string = readlinesync
      .question("\nMasukkan ID Produk yang dibeli: ")
      .trim();
    const indeks: number = cariProdukId(id);

    if (indeks === -1 || !daftarProduk[indeks]!.tersedia) {
      console.log("Produk Tidak Tersedia");
    } else {
      const produk = daftarProduk[indeks]!;

      //Cek barang yg sudah masuk keranjang
      let sudahDiKeranjang: number = 0;
      for (const item of keranjang) {
        if (item.produk.id === produk.id) {
          sudahDiKeranjang += item.jumlahBeli;
        }
      }
      const sisaStokTersedia: number = produk.stok - sudahDiKeranjang;

      const jumlahBeli: number = parseInt(
        readlinesync.question(
          "Masukkan Jumlah Beli (Sisa stok: " + sisaStokTersedia + "): ",
        ),
      );

      if (!validasiAngka(jumlahBeli) || jumlahBeli === 0) {
        console.log("Transaksi Gagal : Jumlah Beli Harus Lebih Dari 0");
      } else if (jumlahBeli > sisaStokTersedia) {
        console.log(
          "Transaksi Gagal : Stok Habis (Sisa stok: " + sisaStokTersedia + ").",
        );
      } else {
        //Input Tambahan Galon/Gas 
        let tipeIsi: string = "-";
        let tipeGas: string = "-";

        if (produk.jenis.toLowerCase() === "galon") {
          const pilihIsi: string = readlinesync
            .question("Tipe Isi (1. Isi Ulang / 2. Beli Baru): ")
            .trim();
          tipeIsi = pilihIsi === "2" ? "beli_baru" : "isi_ulang";
        } else if (produk.jenis.toLowerCase() === "gas") {
          const pilihGas: string = readlinesync
            .question("Tipe Gas (1. 3kg / 2. 5kg): ")
            .trim();
          tipeGas = pilihGas === "2" ? "5kg" : "3kg";

          const pilihIsi: string = readlinesync
            .question("Tipe Isi (1. Isi Ulang / 2. Beli Baru): ")
            .trim();
          tipeIsi = pilihIsi === "2" ? "beli_baru" : "isi_ulang";
        }

        const hargaSatuan: number = hitungHargaProduk(produk, tipeIsi, tipeGas);
        const subtotalItem: number = hargaSatuan * jumlahBeli;

        //Simpan barang ke keranjang
        keranjang.push({
          produk: produk,
          jumlahBeli: jumlahBeli,
          hargaSatuan: hargaSatuan,
          subtotalItem: subtotalItem,
        });

        subtotalKeseluruhan += subtotalItem;
        console.log(
          "Masuk keranjang: " +
            produk.nama +
            " (x" +
            jumlahBeli +
            ") = Rp." +
            subtotalItem,
        );
      }
    }

    tambahLagi = readlinesync
      .question("Tambah barang lain? (1. Ya / 2. Selesai): ")
      .trim();
  } while (tambahLagi === "1");

  if (keranjang.length === 0) {
    console.log("Transaksi dibatalkan.");
    return;
  }

  //Input DISKON & METODE BAYAR 
  const inputPelangganSetia: string = readlinesync
    .question("\nApakah Pelanggan Setia? (1. Ya / 2. Tidak): ")
    .trim();
  const pilihMetode: string = readlinesync
    .question("Metode Bayar (1. Tunai / 2. QRIS): ")
    .trim();

  if (pilihMetode !== "1" && pilihMetode !== "2") {
    console.log("Transaksi Gagal: Metode Bayar Tidak Valid");
    return;
  }

  const uangPembayaran: number = parseFloat(
    readlinesync.question("Nominal Uang Bayar (Rp): "),
  );

  if (!validasiAngka(uangPembayaran)) {
    console.log("Transaksi Gagal: Nominal Uang Tidak Valid");
    return;
  }

  let diskon: number = 0;
  //"1" Akan memberikan diskon
  if (inputPelangganSetia === "1") {
    diskon = subtotalKeseluruhan;
    diskon *= 0.1;
  }

  const biayaAdmin: number = pilihMetode === "2" ? 2500 : 0;
  const metodeLabel: string = pilihMetode === "2" ? "QRIS" : "Tunai";
  const bonusPoin: number = Math.floor(subtotalKeseluruhan / 10000);
  const sisaMenujuPoin: number = subtotalKeseluruhan % 10000;
  const totalAkhir: number = subtotalKeseluruhan - diskon + biayaAdmin;

  //TAMPILAN STRUK
  console.log("\n-------STRUK PEMBAYARAN--------");
  keranjang.forEach((item: ItemKeranjang, index: number) => {
    console.log(
      index +
        1 +
        ". " +
        item.produk.nama +
        " (x" +
        item.jumlahBeli +
        ") = Rp." +
        item.subtotalItem,
    );
  });
  console.log("-------------------------------");
  console.log("Metode Bayar   : " + metodeLabel);
  console.log("Subtotal       : Rp." + subtotalKeseluruhan);
  console.log("Diskon (10%)   : Rp." + diskon);
  console.log("Biaya Admin    : Rp." + biayaAdmin);
  console.log("Total Akhir    : Rp." + totalAkhir);
  console.log("Bonus Poin     : " + bonusPoin + "poin");
  console.log(
    "Sisa Belanja   : Rp." + sisaMenujuPoin + " menuju poin berikutnya",
  );

  //Validasi stok & kembalian
  if (uangPembayaran >= totalAkhir) {
    for (const item of keranjang) {
      item.produk.stok -= item.jumlahBeli; //Stok berkurang apabila ada yg beli
      item.produk.tersedia = item.produk.stok > 0;
    }
    const kembalian: number = uangPembayaran - totalAkhir;
    console.log("Transaksi Berhasil! Kembalian: Rp. " + kembalian);
  } else {
    const kekurangan: number = totalAkhir - uangPembayaran;
    console.log("Transaksi Gagal : Uang Anda Kurang Rp. " + kekurangan);
  }
}

//MENU UTAMA
let pilihanMenu: string = "";

do {
  console.log("\n=======================================");
  console.log("      SISTEM KASIR TOKO MBAK TIKA");
  console.log("=======================================");
  console.log("1. Create (Tambah Produk)");
  console.log("2. Read (Lihat ID Produk)");
  console.log("3. Update (Ubah Data Produk)");
  console.log("4. Delete (Hapus Produk)");
  console.log("5. Search (Cari Produk)");
  console.log("6. Transaksi Kasir");
  console.log("0. Keluar");

  pilihanMenu = readlinesync.question("Pilih Menu (0-6): ").trim();

  switch (pilihanMenu) {
    case "1":
      tambahProduk();
      break;
    case "2":
      lihatProdukById();
      break;
    case "3":
      ubahProduk();
      break;
    case "4":
      hapusProduk();
      break;
    case "5":
      cariProduk();
      break;
    case "6":
      prosesTransaksi();
      break;
    case "0":
      console.log("ANDA KELUAR DARI SISTEM KASIR");
      break;
    default:
      console.log("Pilihan Tidak Valid");
      break;
  }
} while (pilihanMenu !== "0");