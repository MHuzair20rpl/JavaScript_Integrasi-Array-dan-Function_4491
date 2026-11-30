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

// TAHAP 5 - Mengintegrasikan Seluruh Function
console.log("=== INVENTARIS LABORATORIUM ===");

console.log("\nDaftar Barang Awal:");
tampilkanBarang(daftarBarang);

console.log("\n[Tambah Barang]");
if (tambahBarang(daftarBarang, "Webcam")) {
    console.log("Webcam berhasil ditambahkan.");
} else {
    console.log("Penambahan barang ditolak.");
}

console.log("\n[Cari Barang]");
let hasilCari = cariBarang(daftarBarang, "Monitor");

if (hasilCari !== -1) {
    console.log("Monitor ditemukan pada indeks " + hasilCari + ".");
} else {
    console.log("Monitor tidak ditemukan.");
}

console.log("\n[Hapus Barang]");
if (hapusBarang(daftarBarang, "Mouse")) {
    console.log("Mouse berhasil dihapus.");
} else {
    console.log("Penghapusan barang gagal.");
}

console.log("\nDaftar Barang Terbaru:");
tampilkanBarang(daftarBarang);

// TAHAP 6 - Pengujian Program
console.log("\n=== PENGUJIAN PROGRAM ===");

let dataUji = [...daftarBarang];

console.log("\n[Uji Tambah Printer]");
console.log(tambahBarang(dataUji, "Printer") ? "Barang berhasil ditambahkan." : "Penambahan ditolak.");

console.log("\n[Uji Tambah Monitor]");
console.log(tambahBarang(dataUji, "Monitor") ? "Barang berhasil ditambahkan." : "Penambahan ditolak.");

console.log("\n[Uji Tambah Kosong]");
console.log(tambahBarang(dataUji, "") ? "Barang berhasil ditambahkan." : "Penambahan ditolak.");

console.log("\n[Uji Cari Scanner]");
console.log("Indeks Scanner: " + cariBarang(dataUji, "Scanner"));

console.log("\n[Uji Hapus Scanner]");
console.log(hapusBarang(dataUji, "Scanner") ? "Penghapusan berhasil." : "Penghapusan gagal.");

console.log("\n[Uji Array Kosong]");
tampilkanBarang([]);

