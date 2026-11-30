const daftarBarang = [
    "Keyboard",
    "Mouse",
    "Monitor",
    "Kabel HDMI"
];
// TAHAP 1 - Function Menampilkan Barang
function tampilkanBarang(daftar) {
    if (daftar.length === 0) {
        console.log("Daftar barang kosong");
    } else {
        for (let i = 0; i < daftar.length; i++) {
            console.log((i + 1) + ". " + daftar[i]);
        }
    }

    console.log("Jumlah Barang: " + daftar.length);
}


console.log("\n[Uji Hapus Scanner]");
console.log(hapusBarang(dataUji, "Scanner") ? "Penghapusan berhasil." : "Penghapusan gagal.");

console.log("\n[Uji Array Kosong]");
tampilkanBarang([]);

// TAHAP 2 - Function Menambahkan Barang
function tambahBarang(daftar, namaBarang) {
    if (typeof namaBarang !== "string" || namaBarang.trim() === "") {
        return false;
    }

    if (daftar.includes(namaBarang)) {
        return false;
    }

    daftar.push(namaBarang);
    return true;
}
// TAHAP 3 - Function Mencari Barang
function cariBarang(daftar, namaBarang) {
    return daftar.indexOf(namaBarang);
}

// TAHAP 4 - Function Menghapus Barang
function hapusBarang(daftar, namaBarang) {
    let indeks = daftar.indexOf(namaBarang);

    if (indeks !== -1) {
        daftar.splice(indeks, 1);
        return true;
    }

    return false;
}
