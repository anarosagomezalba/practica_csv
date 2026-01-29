const fs = require('fs');
const csvFilePath = "./fictional_characters_db_v2.csv";
const csvData = fs.readFileSync(csvFilePath, 'utf-8');

console.log(csvData);

const filas = csvData.split('\n');
const columnas = filas[0].split(';');

console.log('Columnas:', columnas);
console.log('Primera fila de datos:', filas[1]);


const datos = filas.slice(1).map(fila => {
  const valores = fila.split(";"); 
  const obj = {};
  columnas.forEach((col, i) => {
    obj[col] = valores[i]; 
  });
  return obj;
});


console.log("Array de objetos:", datos);


fs.writeFileSync("datos.json", JSON.stringify(datos, null, 2), "utf-8");

console.log("Archivo JSON creado correctamente!");


