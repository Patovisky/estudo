export function validateUser(req, res, next) {
  
  const { name, email, password } = req.body;
  const errors = [];

  if (!name || !email || !password) {
    errors.push('1 ou mais campos não preenchidos');
  }

  if (password && password.trim().length < 8) {
    errors.push('A senha deve ter pelo menos 8 caracteres');
  }

  if (errors.length > 0) {
    return res.status(400).json({ errors });
  }

  next();
}