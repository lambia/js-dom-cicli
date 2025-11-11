const resultElem = document.getElementById("result");

const listaDellaSpesa = [
	"spaghetti",
	"aglio",
	"olio",
	"peperoncino"
];

let risultato = "";

for (let i = 0; i < listaDellaSpesa.length; i++) {
	risultato += `<li>${listaDellaSpesa[i]}</li>`;
}

console.log("Sto per scrivere: ", risultato);

resultElem.innerHTML = risultato;


/*************************************************** */


// const resultElem = document.getElementById("result");

// const listaDellaSpesa = [
// 	"spaghetti",
// 	"aglio",
// 	"olio",
// 	"peperoncino"
// ];

// let risultato = "";

// for (let i = 0; i < listaDellaSpesa.length; i++) {

// 	let classe = "green";

// 	if(i%2==0) {
// 		classe = "red";
// 	}

// 	risultato += `<li class="${classe}">${listaDellaSpesa[i]}</li>`;
// }

// console.log("Sto per scrivere: ", risultato);

// resultElem.innerHTML = risultato;