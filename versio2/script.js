let kaverit = [];
let nimisyote = document.getElementById("nimikentta");
let niminappi = document.getElementById("lisaaNappi");
let lajitteleNappi = document.getElementById("lajitteleNappi");
let lista = document.getElementById("kaverit");

niminappi.addEventListener("click", lisaaKaveri);
lajitteleNappi.addEventListener("click", lajittele);

function lisaaKaveri() {
  let nimi = nimisyote.value.trim();
  if (nimi === "") {
    return;
  }
  kaverit.push(nimi);
  nimisyote.value = "";
  piirralista();
}

function lajittele() {
  kaverit.sort(function (a, b) {
    return a.localeCompare(b, "fi");
  });
  piirralista();
}

function piirralista() {
  lista.innerHTML = "";
  for (let i = 0; i < kaverit.length; i++) {
    let rivi = document.createElement("li");
    rivi.textContent = kaverit[i];

    let poistaNappi = document.createElement("button");
    poistaNappi.textContent = "Poista";
    poistaNappi.addEventListener("click", function () {
      kaverit.splice(i, 1);
      piirralista();
    });

    rivi.appendChild(poistaNappi);
    lista.appendChild(rivi);
  }
}