const nombre = "Sebastian Garcia Zapata";
const rol = "Ingeniero en Software";
const ciudad = "Medellin";
let Practica = 1;
let disponible = true;
const correo = "sebastiangz3108@gmail.com";
const github = "https://github.com/MrGarcia3108/";
const frase = "Aprender nuevas tecnologias.";

const sitioWeb = null;

console.table([
    { dato: "nombre", valor: nombre, tipo: typeof nombre },
    { dato: "rol", valor: rol, tipo: typeof rol },
    { dato: "ciudad", valor: ciudad, tipo: typeof ciudad },
    { dato: "Practica", valor: Practica, tipo: typeof Practica },
    { dato: "disponible", valor: disponible, tipo: typeof disponible },
    { dato: "correo", valor: correo, tipo: typeof correo },
    { dato: "github", valor: github, tipo: typeof github },
    { dato: "frase", valor: frase, tipo: typeof frase },
    { dato: "sitioWeb", valor: sitioWeb, tipo: typeof sitioWeb }
]);

const tarjeta = `
Nombre: ${nombre}
Rol: ${rol}
Ciudad: ${ciudad}
Años de practica: ${Practica}
Disponible: ${disponible}
Correo: ${correo}
GitHub: ${github}
Frase: ${frase}
Sitio web: ${sitioWeb}
`;

console.log(tarjeta);

function obtenerSaludo(hora = 6) {
    if (hora >= 6 && hora < 12) {
        return "Buenos dias";
    } else if (hora >= 12 && hora < 18) {
        return "Buenas tardes";
    } else {
        return "Buenas noches";
    }
}

function validarContacto(nombre, correo, mensaje) {
    let errores = "";
    let arrobas = 0;

    if (!nombre.trim()) {
        errores += "El nombre no puede estar vacio.\n";
    }
    if (!correo.includes("@") || !correo.includes(".")) {
        errores += "El correo debe contener @ y punto.\n";
    }
    if (mensaje.length < 20) {
        errores += "El mensaje debe tener al menos 20 caracteres.\n";
    }
    for (let i = 0; i < correo.length; i++) {
        if (correo[i] === "@") {
            arrobas++;
        }
    }
    if (arrobas !== 1) {
        errores += "El correo debe tener exactamente una @.\n";
    }
    return errores;
}

function capitalizar(texto) {
    if (texto === "") {
        return "";
    }
    let resultado = texto[0].toUpperCase();
    for (let i = 1; i < texto.length; i++) {
        resultado += texto[i];
    }
    return resultado;
}

function crearContadorDeVisitas() {
    let visitas = 0;
    return () => ++visitas;
}

let hora = 6;

console.log(obtenerSaludo(hora));
const estado = disponible ? "Disponible para nuevos proyectos" : "No disponible para nuevos proyectos";
console.log(estado);
const nombreContacto = "Sebastian";
const correoContacto = "sebastian@gmail.com";
const mensaje = "Estoy interesado en un proyecto.";
const errores = validarContacto(nombreContacto, correoContacto, mensaje);

if (errores) {
    console.error(errores);
} else {
    console.info("Mensaje de contacto valido.");
}


console.assert(obtenerSaludo(6) === "Buenos dias");
console.assert(obtenerSaludo(13) === "Buenas tardes");
console.assert(validarContacto(nombreContacto, correoContacto, mensaje) === "");
console.assert(validarContacto("", "correo@@gmail", "Hola") !== "");
console.assert(capitalizar("sebastian") === "Sebastian");
console.assert(capitalizar("portafolio") === "Portafolio");

const contadorPrueba = crearContadorDeVisitas();

console.assert(contadorPrueba() === 1);
console.assert(contadorPrueba() === 2);

const contador = crearContadorDeVisitas();

console.log(`Visita: ${contador()}`);
console.log(`Visita: ${contador()}`);
console.log(`Visita: ${contador()}`);