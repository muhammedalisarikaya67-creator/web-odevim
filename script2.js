function vucutHesapla() {
    // 1. Kutulardaki değerleri al
    let kilo = document.getElementById('kilo').value;
    let boy = document.getElementById('boy').value;

    // 2. Kontrol (Boş bırakmasınlar)
    if (kilo === "" || boy === "") {
        Swal.fire("Hata!", "Lütfen kilo ve boy bilgilerinizi giriniz.", "warning");
        return;
    }

    // 3. Hesaplama (Boyu metreye çevirip karesini alıyoruz)
    let boyMetre = boy / 100;
    let sonuc = kilo / (boyMetre * boyMetre);
    sonuc = sonuc.toFixed(2); // Virgülden sonra sadece 2 basamak göster

    // 4. Duruma göre mesaj belirle (Refactoring mantığına uygun temiz yapı)
    let mesaj = "";
    let tip = "";

    if (sonuc < 18.5) {
        mesaj = "Zayıf";
        tip = "info";
    } else if (sonuc >= 18.5 && sonuc <= 24.9) {
        mesaj = "İdeal kilodasınız";
        tip = "success";
    } else {
        mesaj = "Kilolu";
        tip = "warning";
    }

    // 5. Sonucu göster
    Swal.fire({
        title: 'Sonuç: ' + sonuc,
        text: 'Durumunuz: ' + mesaj,
        icon: tip
    });
}