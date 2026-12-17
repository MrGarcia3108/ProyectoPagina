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

let hora = 6;

if (hora >= 6 && hora < 12) {
    console.log("Buenos dias");
} else if (hora >= 12 && hora < 18) {
    console.log("Buenas tardes");
} else {
    console.log("Buenas noches");
}

const estado = disponible ? "Disponible para nuevos proyectos" : "No disponible para nuevos proyectos";

console.log(estado);

const nombreContacto = "Sebastian";
const correoContacto = "sebastian@gmail.com";
const mensaje = "Estoy interesado en un proyecto.";

let errores = "";
if (!nombreContacto.trim()) {
    errores += "El nombre no puede estar vacio.\n";
}

if (!correoContacto.includes("@") || !correoContacto.includes(".")) {
    errores += "El correo debe contener @ y punto.\n";
}

if (mensaje.length < 20) {
    errores += "El mensaje debe tener al menos 20 caracteres.\n";
}

let arrobas = 0;
for (let i = 0; i < correoContacto.length; i++) {
    if (correoContacto[i] === "@") {
        arrobas++;
    }
}

if (arrobas !== 1) {
    errores += "El correo debe tener exactamente una @.\n";
}

if (errores) {
    console.error(errores);
} else {
    console.info("Mensaje de contacto valido.");
}