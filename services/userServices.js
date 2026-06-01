import jwt from 'jsonwebtoken';

let users = [];

//get users//
export function listUsers() {
    return users;
}
//post user//
export function createUser(name, email, password) {
    const user = {
        id: users.length + 1,
        name,
        email,
        password
    }
    users.push(user);
    return user;
}
export function loginUser(req, res) {
    const { email, password } = req.body;

    const user = users.find(u => u.email === email);

    if (!user || user.password != password) {
        return res.status(401).json({ error: 'credenciais inválidas' });
    }
    const token = jwt.sign(
        {
            id: user.id,
            name: user.name,
            email: user.email
        },
        process.env.SECRET,
        {
            expiresIn: '1h'
        }
    );

    res.json({ message: 'Login bem sucedido', token });
}