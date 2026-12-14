// Datos del perfil profesional
const nombre = "Sebastian Garcia Zapata";
const rol = "Ingeniero en Software";
const ciudad = "Medellín";
let Practica = 1;
let disponible = true;
const correo = "sebastiangz3108@gmail.com";
const github = "https://github.com/MrGarcia3108/";
const frase = "Aprender nuevas tecnologías.";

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
Años de práctica: ${Practica}
Disponible: ${disponible}
Correo: ${correo}
GitHub: ${github}
Frase: ${frase}
Sitio web: ${sitioWeb}
`;

console.log(tarjeta);