let stok = JSON.parse(localStorage.getItem("stok")) || {
    kahve: 50,
    cay: 40,
    pasta: 20,
    hamburger: 30,
    kızartma: 10
};

let fiyatlar = {
    kahve: 50,
    cay: 45,
    pasta: 235,
    hamburger: 250,
     kızartma : 150
};

let siparisler = JSON.parse(localStorage.getItem("siparisler")) || [];

function kaydet() {
    localStorage.setItem("stok", JSON.stringify(stok));
    localStorage.setItem("siparisler", JSON.stringify(siparisler));
}

function siparisEkle() {
    let musteri = document.getElementById("musteri").value;
    let urun = document.getElementById("urun").value;
    let adet = parseInt(document.getElementById("adet").value);

    if (!stok[urun]) {
        sonuc("❌ Ürün yok");
        return;
    }

    if (stok[urun] < adet) {
        sonuc("❌ Yetersiz stok");
        return;
    }

    let toplam = fiyatlar[urun] * adet;
    stok[urun] -= adet;

    siparisler.push({
        musteri,
        urun,
        adet,
        toplam
    });

    kaydet();
    sonuc("✅ Sipariş eklendi");
}

function gelirHesapla() {
    let toplam = siparisler.reduce((sum, s) => sum + s.toplam, 0);
    sonuc("💰 Günlük gelir: " + toplam + " TL");
}

function stokKontrol() {
    let mesaj = "📦 Stok:\n";
    for (let urun in stok) {
        mesaj += urun + ": " + stok[urun] + "\n";
    }
    sonuc(mesaj);
}

function enCokSatilan() {
    let sayac = {};

    siparisler.forEach(s => {
        sayac[s.urun] = (sayac[s.urun] || 0) + s.adet;
    });

    let enCok = Object.keys(sayac).reduce((a, b) =>
        sayac[a] > sayac[b] ? a : b
    );

    sonuc("🔥 En çok satılan: " + enCok);
}

function sonuc(mesaj) {
    document.getElementById("sonuc").innerText = mesaj;
}

window.onload = function() {
    localStorage.clear();  // 🔥 tüm veriyi siler
}