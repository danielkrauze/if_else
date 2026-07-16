/*
  Ejercicio 4 - If / Else: Descuento por monto de compra

  Una tienda aplica descuentos segun el monto total de la compra:
  - Si el monto es mayor o igual a $500.000: descuento del 20%
  - Si el monto es mayor o igual a $200.000: descuento del 10%
  - Si el monto es mayor o igual a $100.000: descuento del 5%
  - Si el monto es menor a $100.000:         sin descuento

  Declara una variable "monto" con el valor de la compra.
  Calcula e imprime el valor del descuento y el precio final a pagar.
*/

let monto = 2500000;

if (monto >= 500000){
  console.log("El valor a pagar con un 20% de descuento es de: $" + monto*0.80)
} else if ((monto >= 200000)&&(monto<500000)){
  console.log("El valor a pagar con un 10% de descuento es de: $" + monto*0.90)
} else if((monto>=100000)&&(monto<200000))
  console.log("El valor a pagar con un 5% de descuento es de: $" + monto*0.95)
else {
  console.log("El valor a pagar es de: $" + monto)
}


