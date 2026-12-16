let kaverit = [];
console.log(kaverit);

for (let i = 0; i < 10; i++) {
  let nimi = prompt("Anna kaverin nimi");
  kaverit.push(nimi);
}

console.log(kaverit);



let lista = document.getElementById("kaverit");

for (let i = 0; i < kaverit.length; i++) {
  let rivi = document.createElement("li");
  rivi.textContent = kaverit[i];
  lista.appendChild(rivi);}