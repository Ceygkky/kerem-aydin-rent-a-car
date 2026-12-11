const araclar = [
  { ad: "Fiat Egea", yil: 2022, yakit: "Dizel", vites: "Manuel", fiyat: 1500, gorsel: "gorseller/fiat-egea.jpg" },
  { ad: "Renault Clio", yil: 2021, yakit: "Benzin", vites: "Manuel", fiyat: 1400, gorsel: "gorseller/renault-clio.jpg" },
  { ad: "Renault Megane", yil: 2022, yakit: "Dizel", vites: "Otomatik", fiyat: 1600, gorsel: "gorseller/renault-megane.jpg" },
  { ad: "Hyundai i20", yil: 2023, yakit: "Benzin", vites: "Otomatik", fiyat: 1300, gorsel: "gorseller/hyundai-i20.jpg" },
  { ad: "Hyundai Elantra", yil: 2022, yakit: "Benzin", vites: "Otomatik", fiyat: 1700, gorsel: "gorseller/hyundai-elantra.jpg" },
  { ad: "Volkswagen Polo", yil: 2022, yakit: "Benzin", vites: "Manuel", fiyat: 1450, gorsel: "gorseller/volkswagen-polo.jpg" },
  { ad: "Volkswagen Passat", yil: 2021, yakit: "Dizel", vites: "Otomatik", fiyat: 2200, gorsel: "gorseller/volkswagen-passat.jpg" },
  { ad: "Toyota Corolla", yil: 2023, yakit: "Hibrit", vites: "Otomatik", fiyat: 1700, gorsel: "gorseller/toyota-corolla.jpg" },
  { ad: "Dacia Duster", yil: 2022, yakit: "Dizel", vites: "Manuel", fiyat: 1600, gorsel: "gorseller/dacia-duster.jpg" },
  { ad: "Ford Focus", yil: 2021, yakit: "Dizel", vites: "Manuel", fiyat: 1500, gorsel: "gorseller/ford-focus.jpg" },
  { ad: "Opel Astra", yil: 2022, yakit: "Benzin", vites: "Otomatik", fiyat: 1550, gorsel: "gorseller/opel-astra.jpg" },
  { ad: "Peugeot 3008", yil: 2022, yakit: "Dizel", vites: "Otomatik", fiyat: 2000, gorsel: "gorseller/peugeot-3008.jpg" }
];

const liste = document.getElementById("arac-listesi");

let kartlar = "";

for (const arac of araclar) {
  kartlar += '<div class="kart">';
  kartlar += '<img src="' + arac.gorsel + '" alt="' + arac.ad + '">';
  kartlar += '<h3>' + arac.ad + '</h3>';
  kartlar += '<p>' + arac.yil + ' · ' + arac.yakit + ' · ' + arac.vites + '</p>';
  kartlar += '<p>Günlük ' + arac.fiyat + ' TL <small>KDV dahil</small></p>';
  kartlar += '<a class="bilgi-al" href="https://wa.me/905000000000?text=' + encodeURIComponent(arac.ad + ' hakkında bilgi almak istiyorum.') + '" target="_blank">Bilgi Al</a>';
  kartlar += '</div>';
}

liste.innerHTML = kartlar;