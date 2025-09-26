const Pool = require("pg").Pool;

const pool = new Pool({
    user: "postgres",
    password: "&7lamdan7&",
    host: "localhost",
    port: 5432,
    database: "testingtodo"
})

module.exports = pool;