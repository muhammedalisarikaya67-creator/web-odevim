// Bu bir fonksiyondur, butona basınca çalışır.
function hesapla() {
    // 1. Kutulardaki sayıları alalım
    let vize = document.getElementById('vize').value;
    let final = document.getElementById('final').value;

    // 2. Boş kutu var mı kontrol edelim
    if (vize === "" || final === "") {
        Swal.fire("Hata!", "Lütfen tüm notları giriniz.", "error");
        return;
    }

    // 3. Notları sayıya çevirelim ve hesaplayalım
    // Vize %40, Final %60 etkilesin dedik.
    let ortalama = (vize * 0.4) + (final * 0.6);

    // 4. Sonucu ekrana şık bir kutuyla (SweetAlert) yazdıralım
    if (ortalama >= 50) {
        Swal.fire("Tebrikler!", "Ortalamanız: " + ortalama + " - Geçtiniz!", "success");
    } else {
        Swal.fire("Maalesef!", "Ortalamanız: " + ortalama + " - Kaldınız.", "error");
    }
}