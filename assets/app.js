// Validador de Formulario Básico (E1-M3)

// 1) Captura de datos
let nombre = prompt("Ingresa tu nombre completo:");
let email = prompt("Ingresa tu correo electrónico:");
let password = prompt("Ingresa tu contraseña:");

// 2) Validación (campos obligatorios + mínimo 8 caracteres)
if (nombre === null || nombre === "") {
  console.log("Error: El campo 'nombre' no puede estar vacío");
} else if (email === null || email === "") {
  console.log("Error: El campo 'email' no puede estar vacío");
} else if (password === null || password === "") {
  console.log("Error: El campo 'contraseña' no puede estar vacío");
} else if (password.length < 8) {
  console.log("Error: La contraseña debe tener al menos 8 caracteres");
} else {
  // 3) Éxito
  console.log(`✅ Registro exitoso. ¡Bienvenido, ${nombre}!`);
}