const db = require('../data/database');

function validateSignUpInput(req, res, next) {
    const { email, ["confirm-email"]: confirmEmail, password } = req.body;
    let errorValidate = null;

    switch (true) {
        case !email:
            errorValidate = new Error("email can not be empty");
            break;

        case !confirmEmail:
            errorValidate = new Error("confirm email can not be empty");
            break;

        case !password:
            errorValidate = new Error("password can not be empty");
            break;

        case password.trim() < 6:
            errorValidate = new Error("password length must be greater than 5");
            break;

        case email !== confirmEmail:
            errorValidate = new Error("email and confirm email must match");
            break;

        case !email.includes("@"):
            errorValidate = new Error("email format not valid");
            break;

        default:
            req.error = null
    }

    if (errorValidate) {
        req.session.inputData = {
            hasError: true,
            message: errorValidate.message,
            email,
            confirmEmail,
            password
        }
        return res.redirect("/signup");
    }
    next();
}


async function validateSignUpExistingUser(req, res, next) {
    const { email, ["confirm-email"]: confirmEmail, password } = req.body;
    const existingUser = await db.getDb().collection("users").findOne({ email });

    if (existingUser) {
        console.log("user already exists!!!");
        req.session.inputData = {
            hasError: true,
            message: "user with this email already exists",
            email,
            confirmEmail,
            password
        }
        return res.redirect("/signup");
    }
    next();
}


module.exports = {
    validateSignUpInput, 
    validateSignUpExistingUser

}