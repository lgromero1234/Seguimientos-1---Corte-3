export {};

// --- Simulación de cajero automático en TypeScript ---

// Interfaz para los clientes
interface Cliente {
  documento: string;
  pin: string;
  saldo: number;
}

// Arreglo tipado correctamente
let clientes: Cliente[] = [
  { documento: "123", pin: "1111", saldo: 500000 },
  { documento: "456", pin: "2222", saldo: 800000 }
];

// Función para evitar que prompt devuelva null
function pedir(mensaje: string): string {
  const respuesta = prompt(mensaje);
  return respuesta !== null ? respuesta : "";
}

let intentos: number = 0;
let usuario: Cliente | null = null;

// LOGIN DEL USUARIO
while (usuario === null && intentos < 3) {
  let doc: string = pedir("Ingrese su documento:");
  let pin: string = pedir("Ingrese su pin:");

  for (let i = 0; i < clientes.length; i++) {
    if (clientes[i].documento === doc && clientes[i].pin === pin) {
      usuario = clientes[i];
      break;
    }
  }

  if (usuario === null) {
    console.log("Datos incorrectos, intente de nuevo");
    intentos++;
  }
}

// OPERACIONES DEL CAJERO
if (usuario !== null) {
  let opcion: string = "";

  while (opcion !== "5") {
    opcion = pedir("1. Retiro\n2. Depósito\n3. Transferencia\n4. Consultar saldo\n5. Salir");

    // --- RETIRO ---
    if (opcion === "1") {
      let retiro = Number(pedir("Monto a retirar (múltiplo de 50000):"));

      if (retiro % 50000 === 0 && retiro <= usuario.saldo) {
        usuario.saldo -= retiro;
        console.log("Retiro exitoso. Nuevo saldo: " + usuario.saldo);
      } else {
        console.log("Monto inválido o saldo insuficiente.");
      }
    }

    // --- DEPÓSITO ---
    if (opcion === "2") {
      let deposito = Number(pedir("Monto a depositar:"));
      usuario.saldo += deposito;
      console.log("Depósito exitoso. Nuevo saldo: " + usuario.saldo);
    }

    // --- TRANSFERENCIA ---
    if (opcion === "3") {
      let destino = pedir("Documento de la cuenta destino:");
      let monto = Number(pedir("Monto a transferir:"));
      let encontrado = false;

      for (let i = 0; i < clientes.length; i++) {
        if (clientes[i].documento === destino) {
          encontrado = true;

          if (usuario.saldo >= monto) {
            usuario.saldo -= monto;
            clientes[i].saldo += monto;
            console.log("Transferencia exitosa. Nuevo saldo: " + usuario.saldo);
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
      console.log("Su saldo actual es: " + usuario.saldo);
    }
  }

} else {
  console.log("Demasiados intentos. Adiós.");
}
