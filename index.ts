import express from 'express';
import type { Request, Response, NextFunction } from 'express';

const app = express();
const PORT = 3000;

interface Usuario {
  id: number;
  nombre: string;
  email: string;
  password: string;
  fechaNacimiento: string;
}

const usuarios: Usuario[] = [];

app.use(express.json());

app.use((req: Request, res: Response, next: NextFunction) => {
  const authHeader = req.headers.authorization;

  if (authHeader !== 'fha5HpDXSXSjKU0QCbdXiz1a') {
    res.status(403).json({ message: 'No autorizado' });
    return;
  }

  next();
});

app.use((req: Request, res: Response, next: NextFunction) => {
  if (req.method !== 'GET') {
    const tokenHeader = req.headers.token;

    if (tokenHeader !== 'HIZe4D32twWOUP9h0I1IVTlr') {
      res.status(403).json({ message: 'Token inválido' });
      return;
    }
  }

  next();
});

// GET
app.get('/usuarios', (req: Request, res: Response) => {
  res.json(usuarios);
});

// POST
app.post('/usuarios', (req: Request, res: Response) => {
  const nuevoUsuario: Usuario = {
    id: usuarios.length + 1,
    nombre: req.body.nombre,
    email: req.body.email,
    password: req.body.password,
    fechaNacimiento: req.body.fechaNacimiento,
  };
  usuarios.push(nuevoUsuario);
  res.status(201).json(nuevoUsuario);
});

// PUT
app.put('/usuarios/:id', (req: Request, res: Response) => {
  const id = parseInt(req.params.id as string);
  const usuario = usuarios.find((u) => u.id === id);

  if (!usuario) {
    res.status(404).json({ message: 'Usuario no encontrado' });
    return;
  }

  usuario.nombre = req.body.nombre || usuario.nombre;
  usuario.email = req.body.email || usuario.email;
  usuario.password = req.body.password || usuario.password;
  usuario.fechaNacimiento = req.body.fechaNacimiento || usuario.fechaNacimiento;

  res.json(usuario);
});

// DELETE
app.delete('/usuarios/:id', (req: Request, res: Response) => {
  const id = parseInt(req.params.id as string);
  const index = usuarios.findIndex((u) => u.id === id);

  if (index === -1) {
    res.status(404).json({ message: 'Usuario no encontrado' });
    return;
  }

  usuarios.splice(index, 1);
  res.json({ message: 'Usuario eliminado' });
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});