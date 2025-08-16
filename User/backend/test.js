import bcrypt from "bcrypt";

const plainTextPassword = "password";
const saltRounds = 10;

bcrypt.hash(plainTextPassword, saltRounds, (err, hash) => {
    if (err) throw err;
    console.log("New Hashed Password:", hash);
});
