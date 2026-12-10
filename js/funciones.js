/* =============================================================
   ATELIER · Academia de Baile
   Archivo: js/funciones.js  (JavaScript propio)
   -------------------------------------------------------------
   Este archivo le da comportamiento al sitio:
   1. Datos: usuario de prueba y listado de estudiantes.
   2. Funciones de ayuda: leer y guardar usuarios en el navegador.
   3. Inicio de sesión (ventana modal, en las 5 páginas).
   4. Panel con la tabla de estudiantes (solo en index.html).
   5. Registro de usuarios (solo en registro.html).
   6. Formulario de contacto (solo en contacto.html).
   7. Arranque: todo se activa cuando la página termina de cargar.
   ============================================================= */


/* ---------- 1. DATOS ---------- */

// Usuario de prueba para entrar sin registrarse.
const USUARIO_PRUEBA = { usuario: 'admin', clave: 'baile2026' };

// Listado de estudiantes que se muestra en la tabla después de iniciar sesión.
const ESTUDIANTES = [
  { nombre: 'Valentina Ríos', clase: 'Ballet clásico', nivel: 'Intermedio', horario: 'Lun y mié · 6:30 p. m.' },
  { nombre: 'Santiago Morales', clase: 'Tango de salón', nivel: 'Principiante', horario: 'Mar y jue · 7:00 p. m.' },
  { nombre: 'Isabella Cárdenas', clase: 'Ballet infantil', nivel: 'Inicial', horario: 'Mar y jue · 4:00 p. m.' },
  { nombre: 'Camila Restrepo', clase: 'Tango escenario', nivel: 'Avanzado', horario: 'Sábados · 10:00 a. m.' },
  { nombre: 'Mateo Gutiérrez', clase: 'Tango de salón', nivel: 'Intermedio', horario: 'Mar y jue · 7:00 p. m.' },
  { nombre: 'Mariana López', clase: 'Ballet clásico', nivel: 'Avanzado', horario: 'Lun y mié · 6:30 p. m.' },
  { nombre: 'Daniel Herrera', clase: 'Tango escenario', nivel: 'Avanzado', horario: 'Sábados · 10:00 a. m.' },
  { nombre: 'Sofía Martínez', clase: 'Ballet infantil', nivel: 'Inicial', horario: 'Mar y jue · 4:00 p. m.' },
  { nombre: 'Juliana Pérez', clase: 'Ballet clásico', nivel: 'Principiante', horario: 'Lun y mié · 6:30 p. m.' },
  { nombre: 'Andrés Castro', clase: 'Tango de salón', nivel: 'Principiante', horario: 'Mar y jue · 7:00 p. m.' }
];


/* ---------- 2. FUNCIONES DE AYUDA ---------- */

// Devuelve la lista de usuarios registrados, guardada en el navegador.
// localStorage solo guarda texto: JSON.parse convierte ese texto en una lista.
function obtenerUsuarios() {
  const texto = localStorage.getItem('usuarios');
  if (texto) {
    return JSON.parse(texto);
  }
  return [];  // todavía no hay nadie registrado
}

// Guarda la lista de usuarios. JSON.stringify convierte la lista en texto.
function guardarUsuarios(lista) {
  localStorage.setItem('usuarios', JSON.stringify(lista));
}

// Muestra un aviso de Bootstrap (alert) dentro de una caja de la página.
// tipo: 'success' para verde (todo bien) o 'danger' para rojo (error).
function mostrarMensaje(idCaja, texto, tipo) {
  const caja = document.getElementById(idCaja);
  caja.className = 'alert alert-' + tipo;
  caja.textContent = texto;
}


/* ---------- 3. INICIO DE SESIÓN (ventana modal) ---------- */

function iniciarLogin() {
  const formulario = document.getElementById('formLogin');
  const error = document.getElementById('loginError');

  formulario.addEventListener('submit', function (evento) {
    evento.preventDefault();              // evita que la página se recargue
    error.classList.add('d-none');        // oculta el error de un intento anterior
    if (!formulario.checkValidity()) {
      formulario.classList.add('was-validated');  // Bootstrap marca en rojo lo vacío
      return;                             // falta un campo: no seguimos
    }
    formulario.classList.remove('was-validated');

    const usuario = document.getElementById('loginUsuario').value.trim();
    const clave = document.getElementById('loginClave').value;

    // ¿Es el usuario de prueba o alguien que ya se registró?
    const esPrueba = usuario === USUARIO_PRUEBA.usuario && clave === USUARIO_PRUEBA.clave;
    const esRegistrado = obtenerUsuarios().some(function (u) {
      return u.usuario === usuario && u.clave === clave;
    });

    if (!esPrueba && !esRegistrado) {
      error.classList.remove('d-none');   // muestra "Usuario o contraseña incorrectos"
      return;
    }

    // Acceso correcto: se guarda quién inició sesión.
    localStorage.setItem('sesion', usuario);

    const panel = document.getElementById('panel');
    if (panel) {
      // Estamos en index.html: se cierra el modal y aparece el panel.
      bootstrap.Modal.getInstance(document.getElementById('modalLogin')).hide();
      mostrarPanel();
      panel.scrollIntoView();
    } else {
      // En las otras páginas: vamos a index.html, donde está el panel.
      window.location.href = 'index.html#panel';
    }
  });
}


/* ---------- 4. PANEL CON LA TABLA (index.html) ---------- */

function mostrarPanel() {
  const panel = document.getElementById('panel');
  const usuario = localStorage.getItem('sesion');
  if (!panel || !usuario) {
    return;  // esta página no tiene panel o nadie ha iniciado sesión
  }

  document.getElementById('nombreSesion').textContent = usuario;
  llenarTabla();
  panel.classList.remove('d-none');  // d-none es la clase de Bootstrap que lo ocultaba
}

// Crea una fila <tr> por cada estudiante del listado.
function llenarTabla() {
  const cuerpo = document.getElementById('cuerpoTabla');
  cuerpo.innerHTML = '';  // se vacía por si ya tenía filas

  ESTUDIANTES.forEach(function (estudiante, posicion) {
    const fila = cuerpo.insertRow();
    fila.insertCell().textContent = posicion + 1;
    fila.insertCell().textContent = estudiante.nombre;
    fila.insertCell().textContent = estudiante.clase;
    fila.insertCell().textContent = estudiante.nivel;
    fila.insertCell().textContent = estudiante.horario;
  });
}

function iniciarCerrarSesion() {
  const boton = document.getElementById('btnCerrarSesion');
  if (!boton) {
    return;
  }
  boton.addEventListener('click', function () {
    localStorage.removeItem('sesion');
    window.location.href = 'index.html';  // al recargar, el panel vuelve a ocultarse
  });
}


/* ---------- 5. REGISTRO DE USUARIOS (registro.html) ---------- */

function iniciarRegistro() {
  const formulario = document.getElementById('formRegistro');
  if (!formulario) {
    return;  // esta página no tiene formulario de registro
  }

  const clave = document.getElementById('regClave');
  const confirmar = document.getElementById('regConfirmar');

  // Regla propia: la confirmación debe ser igual a la contraseña.
  // setCustomValidity('texto') marca el campo como inválido; con '' queda válido.
  function revisarClaves() {
    if (confirmar.value !== clave.value) {
      confirmar.setCustomValidity('Las contraseñas no coinciden');
    } else {
      confirmar.setCustomValidity('');
    }
  }
  clave.addEventListener('input', revisarClaves);
  confirmar.addEventListener('input', revisarClaves);

  formulario.addEventListener('submit', function (evento) {
    evento.preventDefault();
    revisarClaves();
    formulario.classList.add('was-validated');
    if (!formulario.checkValidity()) {
      mostrarMensaje('mensajeRegistro', 'Revisa los campos marcados en rojo.', 'danger');
      return;
    }

    const nuevo = {
      nombre: document.getElementById('regNombre').value.trim(),
      documento: document.getElementById('regDocumento').value.trim(),
      correo: document.getElementById('regCorreo').value.trim(),
      usuario: document.getElementById('regUsuario').value.trim(),
      clave: clave.value
    };

    // El nombre de usuario no se puede repetir.
    const usuarios = obtenerUsuarios();
    const repetido = nuevo.usuario === USUARIO_PRUEBA.usuario || usuarios.some(function (u) {
      return u.usuario === nuevo.usuario;
    });
    if (repetido) {
      mostrarMensaje('mensajeRegistro', 'El usuario «' + nuevo.usuario + '» ya existe. Elige otro.', 'danger');
      return;
    }

    usuarios.push(nuevo);
    guardarUsuarios(usuarios);
    mostrarMensaje('mensajeRegistro', '¡Registro exitoso, ' + nuevo.nombre + '! Ya puedes iniciar sesión.', 'success');
    formulario.reset();
    formulario.classList.remove('was-validated');

    // Después de 2,5 segundos volvemos a la página de inicio.
    setTimeout(function () {
      window.location.href = 'index.html';
    }, 2500);
  });
}


/* ---------- 6. FORMULARIO DE CONTACTO (contacto.html) ---------- */

function iniciarContacto() {
  const formulario = document.getElementById('formContacto');
  if (!formulario) {
    return;  // esta página no tiene formulario de contacto
  }

  formulario.addEventListener('submit', function (evento) {
    evento.preventDefault();
    formulario.classList.add('was-validated');
    if (!formulario.checkValidity()) {
      return;
    }

    const nombre = document.getElementById('contactoNombre').value.trim();
    mostrarMensaje('mensajeContacto', 'Gracias, ' + nombre + '. Recibimos tu mensaje y te responderemos pronto.', 'success');
    formulario.reset();
    formulario.classList.remove('was-validated');
  });
}


/* ---------- 7. ARRANQUE ---------- */
// DOMContentLoaded ocurre cuando el navegador terminó de leer el HTML.
// Cada función revisa si su parte existe en la página; si no, no hace nada.
document.addEventListener('DOMContentLoaded', function () {
  iniciarLogin();
  mostrarPanel();
  iniciarCerrarSesion();
  iniciarRegistro();
  iniciarContacto();
});
