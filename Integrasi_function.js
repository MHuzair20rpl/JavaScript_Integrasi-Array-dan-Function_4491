const nilaiPraktik = [80, 70, 90, 65, 75, 85];
const batasTuntas = 75;

// Tahap 1 - Function menampilkan nilai
function tampilkanNilai(nilai) {
    console.log("=== NILAI PRAKTIK SISWA ===");

    for (let i = 0; i < nilai.length; i++) {
        console.log("Siswa " + (i + 1) + ": " + nilai[i]);
    }
}

// Tahap 2 - Function menghitung rata-rata
function hitungRataRata(nilai) {
    if (nilai.length === 0) {
        return 0;
    }

    let total = 0;

    for (let i = 0; i < nilai.length; i++) {
        total += nilai[i];
    }

    let rataRata = total / nilai.length;

    return rataRata;
}

// Tahap 3 - Function menghitung jumlah siswa tuntas
function hitungJumlahTuntas(nilai, batas) {
    let jumlahTuntas = 0;

    for (let i = 0; i < nilai.length; i++) {
        if (nilai[i] >= batas) {
            jumlahTuntas++;
        }
    }

    return jumlahTuntas;
}

// Tahap 4 - Menampilkan rekapitulasi
tampilkanNilai(nilaiPraktik);

let jumlahSiswa = nilaiPraktik.length;
let rataRata = hitungRataRata(nilaiPraktik);
let jumlahTuntas = hitungJumlahTuntas(nilaiPraktik, batasTuntas);
let jumlahBelumTuntas = jumlahSiswa - jumlahTuntas;

console.log("\n=== REKAPITULASI ===");
console.log("Jumlah Siswa: " + jumlahSiswa);
console.log("Nilai Rata-rata: " + rataRata);
console.log("Jumlah Tuntas: " + jumlahTuntas);
console.log("Jumlah Belum Tuntas: " + jumlahBelumTuntas);

// Tahap 5 - Pengujian Program
console.log("\n=== PENGUJIAN PROGRAM ===");

const nilaiPengujian = [60, 65, 70, 80, 90];

let jumlahSiswaUji = nilaiPengujian.length;
let rataRataUji = hitungRataRata(nilaiPengujian);
let tuntasUji = hitungJumlahTuntas(nilaiPengujian, batasTuntas);
let belumTuntasUji = jumlahSiswaUji - tuntasUji;

console.log("Jumlah Siswa: " + jumlahSiswaUji);
console.log("Nilai Rata-rata: " + rataRataUji);
console.log("Jumlah Siswa Tuntas: " + tuntasUji);
console.log("Jumlah Siswa Belum Tuntas: " + belumTuntasUji);
