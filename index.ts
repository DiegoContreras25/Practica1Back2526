type Lugar = {
    id: number,
    nombre: string,
    tipo: string,
    peligro: number
}

type Personaje = {
    id: number,
    nombre: string,
    fuerza: number,
    aliado: boolean,
}

type Objeto = {
    id: number,
    nombre: string,
    poder: number,
    categoria: string
}

const lugares: Lugar[] = [
  { id: 1, nombre: "Bosque Misterioso", tipo: "bosque", peligro: 2 },
  { id: 2, nombre: "Cueva Oscura", tipo: "cueva", peligro: 5 },
  { id: 3, nombre: "Castillo Abandonado", tipo: "castillo", peligro: 4 }
];
 
const personajes: Personaje[] = [
  { id: 1, nombre: "Guardián", fuerza: 8, aliado: false },
  { id: 2, nombre: "Sabio", fuerza: 2, aliado: true },
  { id: 3, nombre: "Bandido", fuerza: 6, aliado: false }
];
 
const objetos: Objeto[] = [
  { id: 1, nombre: "Espada", poder: 5, categoria: "arma" },
  { id: 2, nombre: "Antorcha", poder: 1, categoria: "herramienta" },
  { id: 3, nombre: "Amuleto", poder: 3, categoria: "mágico" },
  { id: 4, nombre: "Escudo", poder: 4, categoria: "arma" }
];

const listarLugares = (): void => {
  lugares.forEach((element: Lugar) => {
    console.log(element.nombre + " " + element.peligro);
  });
};


const buscarPersonaje = (nombre: string): void => 
  console.log(personajes.find((element: Personaje) => element.nombre === nombre));

const inventarioConFrases = (): string[] => {
  return objetos.map((elem: Objeto) => elem.nombre+" (+"+elem.poder+" poder, categoría: "+elem.categoria+")");
};
type nuevoObjeto ={
    arma: number,
    herramienta: number,
    magico: number
}
const agruparObjetosPorCategoria = (): nuevoObjeto => {
  const initialValue: nuevoObjeto = {
    arma: 0,
    herramienta: 0,
    magico: 0,
  };
  return objetos.reduce<nuevoObjeto>((acc: nuevoObjeto, i: Objeto) => {
    if (i.categoria === "arma") {
      acc.arma += i.poder;
    } else if (i.categoria === "herramienta") {
      acc.herramienta += i.poder;
    } else {
      acc.magico += i.poder;
    }
    return acc;
  }, initialValue);
};

const poderTotalInventario = (): number => {
  return objetos.reduce<number>((acc: number, i: Objeto) => acc + i.poder, 0);
};


const main = (): void => {
  const opcion: number = 3; // Cambia este número para probar
 
  switch (opcion) {
    case 1:
      listarLugares();
      break;
    case 2:
      const nombreBuscado = "Sabio"; // Cambia el nombre para probar
      buscarPersonaje(nombreBuscado);
      break;
    case 3:
      console.log(inventarioConFrases());
      break;
    case 4:
      console.log(agruparObjetosPorCategoria());
      break;
    case 5:
      console.log("Poder total:", poderTotalInventario());
      break;
    default:
      console.log("Opción no válida.");
  }
};

main();