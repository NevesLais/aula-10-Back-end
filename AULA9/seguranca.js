const bcrypt = require("bcrypt");

const senha = "123456";
const hash = bcrypt.hashSync(senha, 10);

console.log("Senha:", senha);
console.log("Hash:", hash);

console.log("Senha correta?", bcrypt.compareSync("123456", hash));
console.log("Senha incorreta?", bcrypt.compareSync("senhaErrada", hash));
