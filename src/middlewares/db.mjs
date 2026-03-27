// aqui se realiza la conexion
// libreria
import mysql from "mysql2/promise";
async function connect() {
try {
const connection = await mysql.createConnection({
host: "localhost",
user: "root",
password: "12345678",
database: "inventario_papeleria", //nombre de la basede datos a la cual te estas conectando
port:3307,
charset: "utf8mb4"
});
return connection;
} catch (error) {
console.error("Error al conectar a la base de datos:",
error.message);
throw error;
}
}
export default connect;