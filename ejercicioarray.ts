export {};

// --- Simulación de cajero automático con ARRAYS en TypeScript ---

// Tipo para cada cliente dentro del array interno
type ClienteArray = [string, string, number];

// Arreglo de clientes tipado correctamente
let clientes: ClienteArray[] = [
  ["123", "1111", 500000],
  ["456", "2222", 800000]
];

// Función para manejar prompt evitando null
function pedir(mensaje: string): string {
  const respuesta = prompt(mensaje);
  return respuesta !== null ? respuesta : "";
}

let intentos: number = 0;
let usuario: number | null = null;

// --- LOGIN ---
while (usuario === null && intentos < 3) {
  let doc = pedir("Ingrese su documento:");
  let pin = pedir("Ingrese su pin:");

  for (let i = 0; i < clientes.length; i++) {
    if (clientes[i][0] === doc && clientes[i][1] === pin) {
      usuario = i;
      break;
    }
  }

  if (usuario === null) {
    console.log("Datos incorrectos, intente de nuevo");
    intentos++;
  }
}

// --- OPERACIONES ---
if (usuario !== null) {
  let opcion = "";

  while (opcion !== "5") {
    opcion = pedir("1. Retiro\n2. Depósito\n3. Transferencia\n4. Consultar saldo\n5. Salir");

    // --- RETIRO ---
    if (opcion === "1") {
      const retiro = Number(pedir("Monto a retirar (múltiplo de 50000):"));

      if (retiro % 50000 === 0 && retiro <= clientes[usuario][2]) {
        clientes[usuario][2] -= retiro;
        console.log("Retiro exitoso. Nuevo saldo: " + clientes[usuario][2]);
      } else {
        console.log("Monto inválido o saldo insuficiente.");
      }
    }

    // --- DEPÓSITO ---
    if (opcion === "2") {
      const deposito = Number(pedir("Monto a depositar:"));
      clientes[usuario][2] += deposito;
      console.log("Depósito exitoso. Nuevo saldo: " + clientes[usuario][2]);
    }

    // --- TRANSFERENCIA ---
    if (opcion === "3") {
      let destino = pedir("Documento de la cuenta destino:");
      let monto = Number(pedir("Monto a transferir:"));
      let encontrado = false;

      for (let i = 0; i < clientes.length; i++) {
        if (clientes[i][0] === destino) {
          encontrado = true;

          if (clientes[usuario][2] >= monto) { 
            clientes[usuario][2] -= monto;
            clientes[i][2] += monto;
            console.log("Transferencia exitosa. Nuevo saldo: " + clientes[usuario][2]);
          } else {
            console.log("Saldo insuficiente.");
          }

          break;
        }
      }

      if (!encontrado) {
        console.log("Cuenta destino no encontrada.");
      }
    }

    // --- CONSULTAR SALDO ---
    if (opcion === "4") {
      console.log("Su saldo actual es: " + clientes[usuario][2]);
    }
  }

} else {
  console.log("Demasiados intentos. Adiós.");
}
