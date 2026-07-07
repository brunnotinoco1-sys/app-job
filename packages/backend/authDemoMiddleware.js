// middleware demo: aceita header 'x-demo-pin' === '1234' ou query param demo_pin
module.exports = function demoAuth(req, res, next) {
  const pin = (req.headers['x-demo-pin'] || req.query.demo_pin || '').toString();
  if (pin === '1234') {
    req.user = { id: 'demo-user', role: 'demo' };
    return next();
  }
  return res.status(401).json({ error: 'Unauthorized (demo PIN required)' });
};
