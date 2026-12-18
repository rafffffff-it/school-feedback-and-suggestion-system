const crypto = require('crypto');

function createToken(req) {
    if (!req.session.csrfToken) {
        req.session.csrfToken = crypto.randomBytes(32).toString('hex');
    }
    return req.session.csrfToken;
}

function validateToken(req, res, next) {
    const submittedToken = req.body && req.body._csrf;
    const sessionToken = req.session && req.session.csrfToken;

    if (!submittedToken || !sessionToken ||
        submittedToken.length !== sessionToken.length ||
        !crypto.timingSafeEqual(Buffer.from(submittedToken), Buffer.from(sessionToken))) {
        return res.status(403).send('Invalid CSRF token.');
    }
    return next();
}

function csrf(req, res, next) {
    res.locals.csrfToken = createToken(req);

    if (['POST', 'PUT', 'PATCH', 'DELETE'].includes(req.method)) {
        if (req.path === '/feedback/new') {
            return next();
        }
        return validateToken(req, res, next);
    }
    return next();
}

module.exports = csrf;
module.exports.validateToken = validateToken;
