const nama = "erren";
let usia = 35;

let biodata = document.getElementById("biodata");
console.log(biodata);

// if () {

// } else if () (

// ) else if () {

// } else {

// }

function generateBiodata() {
  //kalo sama dengan ada 2 (contoh usia == 20) berarti nanti yang matching di if dia akan melakukan sesuatu
  //kalo sama dengan ada 3 (contoh usia === 20)lebih ke sekalian data tipe nya apa semisal integer atau string dsb
  let generasi;

  if (usia > 15 && usia < 20) {
    generasi = "generasi remaja";
  } else if (usia >= 20 && usia <= 35) {
    generasi = "generasi dewasa";
  } else if (usia > 40) {
    generasi = "generasi tua";
  } else if (usia <= 15 && usia >= 2) {
    generasi = "generasi anak2";
  } else {
    //false
    // Kondisi tidak terpenuhi (salah) atau sama sekali yang gada di else if diatas semua (maka yang akan dijalankan yg else ini)
    generasi = "generasi bayi";
  }

  return (biodata.innerHTML = generasi);
}

console.log(nama);
console.log(usia);

generateBiodata();
