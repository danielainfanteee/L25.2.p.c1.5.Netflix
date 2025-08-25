/* Una agencia vende planes Netflix (A: Para 1 TV, B: para 2 TVs, C: Para 5 TVs), así: 
A= Suscripción $3, B= Suscripción $5, C= Suscripción $10; Además el suscriptor debe pagar un 10%
adicional del valor de la suscripción por servicio de conexión (Menos el plan C, que ya lo inclute).
En este sentido, se desea conocer:

a) Precio a pagar por cada suscriptor.
b) Porcentaje de suscriptores que no pagaron servicio de conexión.
c) Cuál es el plan favorito.

La salida corresponde a los siguientes datos del suscriptor (Cédula, tipo plan):
(15.457.858, A) (15.457.859, B) (15.457.667, C). */

// Importaciones
import Cl_Plan from "./Cl_Plan";
import Cl_Agencia from "./Cl_Agencia";

// Creación de objetos
let plan1: Cl_Plan = new Cl_Plan("15.457.858", "A", 3);
let plan2: Cl_Plan = new Cl_Plan("15.457.859", "B", 5);
let plan3: Cl_Plan = new Cl_Plan("15.457.667", "C", 10);
let agencia: Cl_Agencia = new Cl_Agencia();

// Procesamiendo de datos
agencia.procesarPlan(plan1);
agencia.procesarPlan(plan2);
agencia.procesarPlan(plan3);

// Salida de resultados

let salida: HTMLElement | null = document.getElementById("salida");
if (salida) {
    salida.innerHTML += `<h1> PLANES DE NETFLIX </h1>`;
    salida.innerHTML += `<p> El suscriptor con cédula ${plan1.cedula} paga $${plan1.precioTotal()} </p>`;
    salida.innerHTML += `<p> El suscriptor con cédula ${plan2.cedula} paga $${plan2.precioTotal()} </p>`;
    salida.innerHTML += `<p> El suscriptor con cédula ${plan3.cedula} paga $${plan3.precioTotal()} </p>`;
    salida.innerHTML += `<p> Porcentaje de suscriptores que no pagaron servicio de conexión: ${agencia.porcentajeNoPagoConexion().toFixed(2)}% </p>`;
    salida.innerHTML += `<p> Cuál es el plan favorito: ${agencia.planFavorito()}</p>`;
} else {
    console.log("Elemento no encontrado");
}