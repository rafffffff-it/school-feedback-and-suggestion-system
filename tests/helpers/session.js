const request = require('supertest');

function extractCsrfToken(html = '', cookies = []) {
  const inputMatch =
    html.match(/name=["'](_csrf|csrfToken|csrf_token)["'][^>]*value=["']([^"']+)["']/i) ||
    html.match(/value=["']([^"']+)["'][^>]*name=["'](_csrf|csrfToken|csrf_token)["']/i);
  if (inputMatch) return inputMatch[2];

  const metaMatch = html.match(/name=["']csrf-token["'][^>]*content=["']([^"']+)["']/i);
  if (metaMatch) return metaMatch[1];

  const cookieMatch = cookies
    .join('; ')
    .match(/(?:XSRF-TOKEN|csrfToken|csrf_token|_csrf)=([^;]+)/i);
  return cookieMatch ? decodeURIComponent(cookieMatch[1]) : '';
}

function createSessionClient(app) {
  const agent = request.agent(app);
  let csrfToken = '';

  async function refreshCsrf(path = '/auth/login') {
    const res = await agent.get(path);
    const setCookie = res.headers['set-cookie'] || [];
    csrfToken = extractCsrfToken(res.text || '', setCookie);

    if (process.env.DEBUG_TEST_CSRF === '1') {
      console.log(`[csrf] GET ${path} -> status=${res.status} token=${csrfToken || '<empty>'}`);
    }

    return { res, csrfToken };
  }

  function applyCsrfToRequest(req, body = {}, mode = 'form') {
    const payload = { ...body };
    const fieldName = process.env.CSRF_FIELD_NAME || '_csrf';
    const headerName = process.env.CSRF_HEADER_NAME || 'X-CSRF-Token';

    if (csrfToken) {
      if (mode === 'form' && payload[fieldName] === undefined && payload._csrf === undefined) {
        payload[fieldName] = csrfToken;
      }
      if (headerName.toLowerCase() !== 'none') {
        req.set(headerName, csrfToken);
      }
    }
    return payload;
  }

  async function login(email, password, options = {}) {
    const loginPath = options.loginPath || '/auth/login';
    const emailField = options.emailField || 'email';
    const passwordField = options.passwordField || 'password';

    await refreshCsrf(loginPath);

    const req = agent.post(loginPath).type('form');
    const payload = applyCsrfToRequest(
      req,
      {
        [emailField]: email,
        [passwordField]: password,
      },
      'form'
    );

    const res = await req.send(payload);

    if (process.env.DEBUG_TEST_CSRF === '1' && res.status === 403) {
      console.log(`[csrf] POST ${loginPath} -> 403 body=${res.text?.slice(0, 300)}`);
    }

    if (options.refreshAfterLoginPath) {
      await refreshCsrf(options.refreshAfterLoginPath);
    }

    return res;
  }

  function postForm(path, data = {}) {
    const req = agent.post(path).type('form');
    const payload = applyCsrfToRequest(req, data, 'form');
    return req.send(payload);
  }

  function patch(path, data = {}) {
    const req = agent.patch(path);
    const payload = applyCsrfToRequest(req, data, 'json');
    return req.send(payload);
  }

  function del(path) {
    const req = agent.delete(path);
    const payload = applyCsrfToRequest(req, {}, 'json');
    return req.send(Object.keys(payload).length ? payload : {});
  }

  return {
    agent,
    getCsrfToken: () => csrfToken,
    refreshCsrf,
    login,
    get: (path) => agent.get(path),
    postForm,
    patch,
    delete: del,
  };
}

module.exports = {
  createSessionClient,
  extractCsrfToken,
};