/*
  Ejercicio 8 - If / Else: Indice de Masa Corporal (IMC)

  El IMC se calcula con la formula: IMC = peso (kg) / (altura (m) * altura (m))
  La clasificacion segun la OMS es:
  - IMC menor a 18.5:          "Bajo peso"
  - IMC entre 18.5 y 24.9:    "Peso normal"
  - IMC entre 25.0 y 29.9:    "Sobrepeso"
  - IMC mayor o igual a 30.0: "Obesidad"

  Declara las variables "peso" (en kilogramos) y "altura" (en metros).
  Calcula el IMC, redondea el resultado a dos decimales
  e imprime la clasificacion correspondiente.
*/

let peso = 82.56;
let altura = 1.60;

function calculadoraIMC (peso, altura){

  let IMC = peso/(altura**2);

  if (IMC < 18.5){
    console.log(" Su IMC es " + IMC.toFixed(2) + ": tiene peso bajo.");
  } else if ((IMC >= 18.5) && (IMC < 25)){
    console.log(" Su IMC es " + IMC.toFixed(2) + ": tiene peso normal.");
  } else if ((IMC >= 25) && (IMC < 30)){
    console.log(" Su IMC es " + IMC.toFixed(2) + ": tiene sobrepeso.");
  } else {
    console.log(" Su IMC es " + IMC.toFixed(2) + ": tiene obesidad!.");
  }

}

calculadoraIMC(peso, altura);


