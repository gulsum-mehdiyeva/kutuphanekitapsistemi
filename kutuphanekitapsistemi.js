/*Senaryo: Bir kütüphane, kitapları basit bir programla takip ediyor.
Adımlar:
Kitaplar array içinde objelerle saklanır:
let library = [
  { title: "Sefiller", author: "Victor Hugo", isAvailable: true },
  { title: "Suç ve Ceza", author: "Dostoyevski", isAvailable: false }
];
Yeni kitap ekleme → push.
Bir kitabı ödünç alma → if (isAvailable === true) ise false yap.
Bir kitabı iade etme → isAvailable tekrar true olur.
Tüm kitapları for döngüsü ile listeleme.
includes veya indexOf kullanarak isme göre arama (örneğin "Sefiller" var mı?).
sort ile kitapları alfabetik sıraya koyma.
*/
// kitaplar array içinde objelerle saklanır
let library = [
  { title: "Sefiller", author: "Victor Hugo", isAvailable: true },
  { title: "Suç ve Ceza", author: "Dostoyevski", isAvailable: false }
];
let bookName = prompt("Hangi kitabı arıyorsunuz?");
bookName = bookName.charAt(0).toUpperCase() + bookName.slice(1).toLowerCase();
function kitapArama() {
    let foundBook=false
    for (let i = 0; i < library.length; i++) {
        if(library[i].title.toLowerCase().includes(bookName.toLowerCase()) && library[i].isAvailable ) {
        foundBook=true
            console.log(`Aradiginiz ${bookName} kitabi kutubhanemizde mevcut`)
        break;
        }
              } 
    if(!foundBook){
        console.log(`Aradiginiz ${bookName} kitabi kutubhanemizde mevcut degil`)   
        }
        return foundBook;
    }
function kitapOduncAl(bookName,callback) {
    let kitapAlindi=false
    let kitapBulundumu= callback(bookName)
    if (!kitapBulundumu) {
        console.log(`${bookName} kitabı kutubhanede yok, odunc alamazsin.`);
    return kitapAlindi;
}
    let response = prompt(`${bookName} kitabı kütüphanede mevcut. Almak ister misiniz? (evet/hayır)`).toLowerCase();
            if( response === "evet"){
           for(let j = 0; j<library.length; j++) {
  if(library[j].title.toLowerCase() === bookName.toLowerCase() && library[j].isAvailable) {
 library[j].isAvailable = false
  console.log(`${bookName} kitabı alındı.`)
  kitapAlindi= true;
    return kitapAlindi; 
}
}
}
else { console.log(`${bookName} kitabı alinamadi.`)}
}
function kitapIade(bookName,callback) {
     let iadeIslemi = false
    let kitapOduncAlinmismi = callback(bookName)
    if(!kitapOduncAlinmismi){console.log(`${bookName} kitabı odunc alinmamis, iade edemezsiniz.`)
           return;}
    let response = prompt(`${bookName} kitabı şu anda ödünç alınmış. İade etmek ister misiniz? (evet/hayır)`).toLowerCase();
        if (response === "evet") { 
    for(let k = 0; k<library.length; k++) {
        const titleIndex = library[k].title.indexOf(bookName);
        if(library[k].isAvailable === false && titleIndex !== -1) {
    library[k].isAvailable = true;
    iadeIslemi = true
   console.log(`${bookName} kitabı iade edildi.`);
   break;
            }
     }
     } else {
  console.log(`${bookName} kitabı iade edilmedi.`);
  }
  return iadeIslemi
}
function kitapEkle(bookName,kitapArama ){
    let foundBook=kitapArama(bookName)
     let eklemeYap = false;
     if (foundBook) {
        console.log(`${bookName} kitabı kütüphaneye zaten mevcut.`);
        return eklemeYap;
    }
           let response = prompt(`${bookName} kitabı kütüphanede yok. Eklemek ister misiniz? (evet/hayır)`).toLowerCase();
 if (response === "evet") {        
            let author = prompt("Yeni kitabın yazarını giriniz:");
            author = author.charAt(0).toUpperCase() + author.slice(1).toLowerCase();
            library.push(
              { title: bookName,
               author: author,
               isAvailable: true });
               console.log(`${bookName} kitabı kütüphaneye eklendi.`);
             eklemeYap = true  
        }
         else {
            console.log(`${bookName} kitabı eklenmedi.`);
        }
        return eklemeYap;
    }
function kitapListele() {
    for (let z = 0; z < library.length; z++) {//listeledim
    console.log(`${library[z].title} - ${library[z].author} - ${library[z].isAvailable ? "Mevcut" : "Ödünç"}`);
}
}

function kitapSirala(a,b) {
    return a.title.localeCompare(b.title);
}

library.sort(kitapSirala);
