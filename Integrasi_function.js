function tampilkanNama() {
    console.log("Nama saya adalah Huzair");
}
tampilkanNama();
tampilkanNama();
tampilkanNama();

function tampilkanInformasi() {
    console.log("Umur saya adalah 17 tahun");
    console.log("Saya tinggal di rumah");
}
tampilkanInformasi();

function tampilkanGaris() {
    console.log("===================================");
}
tampilkanGaris();
console.log("Tanggal 30 PAS");
tampilkanGaris();

function tampilkanSalam(nama) {
    console.log(`Selamat datang, ${nama}`);
}
tampilkanSalam("Huzair");
tampilkanSalam("Fahmi");

function tampilkanSalam(nama1, umur) {
    console.log(`Nama saya adalah ${nama1}`);
    console.log(`Umur saya adalah ${umur} tahun`);
}
tampilkanSalam("Huzair", "17");

function hitungLuasPersegi(sisi) {
    return sisi * sisi;
}
const luas = hitungLuasPersegi(5);
console.log(luas);

function periksaNilai(nilai) {
    if (nilai < 0 || nilai > 100) {
        return "Nilai tidak valid";
    }
    return "Nilai valid";
}
console.log(periksaNilai(50));
console.log(periksaNilai(149));

const hitungLuasSegitiga = (alas, tinggi) => {
    return (alas * tinggi) / 2;
};
const luasSegitiga = hitungLuasSegitiga(10, 5);
console.log(luasSegitiga);

function hitungNilaiAkhir(nilaiTugas, nilaiUjian) {
    return (nilaiTugas * 0.4) + (nilaiUjian * 0.6);
}

function tentukanStatus(nilaiAkhir) {
    if (nilaiAkhir >= 75) {
        return "Tuntas";
    } else {
        return "Tidak Tuntas";
    }
}

function buatLaporanNilai(nama, nilaiTugas, nilaiUjian) {
    let nilaiAkhir = hitungNilaiAkhir(nilaiTugas, nilaiUjian);
    let status = tentukanStatus(nilaiAkhir);

    return `Nama: ${nama}, Nilai Tugas: ${nilaiTugas}, Nilai Ujian: ${nilaiUjian}, Nilai Akhir: ${nilaiAkhir}, Status: ${status}`;
}

let laporan = buatLaporanNilai("Budi", 80, 90);
console.log(laporan);
