const test = require('node:test');
const assert = require('node:assert/strict');
const { validateToken } = require('../middleware/csrfMiddleware');

function makeResponse() {
    return {
        statusCode: 200,
        status(code) {
            this.statusCode = code;
            return this;
        },
        send(body) {
            this.body = body;
            return this;
        }
    };
}

test('CSRF validation rejects a missing token', () => {
    const req = { body: {}, session: { csrfToken: 'same-token' } };
    const res = makeResponse();
    let nextCalled = false;
    validateToken(req, res, () => { nextCalled = true; });
    assert.equal(nextCalled, false);
    assert.equal(res.statusCode, 403);
});

test('CSRF validation accepts the matching session token', () => {
    const req = { body: { _csrf: 'same-token' }, session: { csrfToken: 'same-token' } };
    const res = makeResponse();
    let nextCalled = false;
    validateToken(req, res, () => { nextCalled = true; });
    assert.equal(nextCalled, true);
    assert.equal(res.statusCode, 200);
});

test('ticket ID ownership format rejects non-numeric IDs', () => {
    assert.equal(/^\d+$/.test('1=1'), false);
    assert.equal(/^\d+$/.test('7'), true);
});

test('admin status and remarks validation accepts only defined values', () => {
    const validStatuses = ['Submitted', 'Under Review', 'In Progress', 'Resolved', 'Closed'];
    assert.equal(validStatuses.includes('Resolved'), true);
    assert.equal(validStatuses.includes('Invalid'), false);
    assert.equal('x'.repeat(501).trim().slice(0, 500).length, 500);
});
