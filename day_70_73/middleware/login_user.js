
function isAuthenticated(req, res, next) {
    if (!res.locals.isAuth) {
        return res.status(401).render("401");
    }
    next();
}

async function isAdmin (req, res, next) {
    if (!res.locals.isAdmin) {
        res.status(403).render("403");
    }

    next();
}

module.exports = {
    isAuthenticated, 
    isAdmin

}

