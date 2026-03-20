const express = require('express');
const path = require('path');
const sqlite3 = require('sqlite3').verbose();
const fs = require('fs');

const app = express();
const PORT = process.env.PORT || 3000;

// Configuración de EJS
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Middleware
app.use(express.static(path.join(__dirname, 'public')));
app.use(express.urlencoded({ extended: true }));

// Configurar base de datos SQLite
const dbDir = path.join(__dirname, 'data');
if (!fs.existsSync(dbDir)) {
    fs.mkdirSync(dbDir);
}

const db = new sqlite3.Database(path.join(dbDir, 'database.sqlite'), (err) => {
    if (err) {
        console.error('Error al conectar con SQLite', err);
    } else {
        console.log('Conectado a la base de datos SQLite');
        initDB();
    }
});

function initDB() {
    db.run(`CREATE TABLE IF NOT EXISTS posts (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        title TEXT,
        slug TEXT,
        image TEXT,
        content TEXT,
        category TEXT,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )`, () => {
        db.get("SELECT COUNT(*) as count FROM posts", (err, row) => {
            if (row && row.count === 0) {
                const initialPosts = [
                    {
                        title: 'El Secreto del Mejor Queso Manchego',
                        slug: 'secreto-queso-manchego',
                        image: 'https://images.unsplash.com/photo-1486297678162-eb2a19b0a32d?auto=format&fit=crop&w=800&q=80',
                        content: 'El auténtico queso manchego se elabora exclusivamente con leche de oveja de raza manchega. Descubre cómo su curación afecta su sabor y textura, pasando de los quesos semicurados más suaves a los añejos con carácter y toques picantes. Un viaje para el paladar que no te puedes perder.',
                        category: 'Productos Típicos'
                    },
                    {
                        title: 'Azafrán: El Oro Rojo de La Mancha',
                        slug: 'azafran-oro-rojo',
                        image: 'https://images.unsplash.com/photo-1596647416347-1f4a9b6910ce?auto=format&fit=crop&w=800&q=80',
                        content: 'Conocido como el oro rojo, el azafrán de La Mancha tiene denominación de origen protegida. Para conseguir un solo gramo se necesitan cientos de flores de Crocus sativus. Aprende a usarlo en tus guisos para aportar no solo un color inconfundible, sino un aroma profundo y espectacular.',
                        category: 'Productos Típicos'
                    },
                    {
                        title: 'Receta Tradicional: Pisto Manchego',
                        slug: 'receta-pisto-manchego',
                        image: 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=800&q=80',
                        content: 'El pisto manchego es la esencia de la huerta en un plato. Tomate, pimiento, calabacín y un buen aceite de oliva virgen extra. Te enseñamos paso a paso cómo preparar este manjar de forma tradicional, a fuego lento, y por qué acompañarlo de un huevo frito es casi una obligación.',
                        category: 'Recetas'
                    },
                    {
                        title: 'Ruta del Vino por Valdepeñas',
                        slug: 'ruta-vino-valdepenas',
                        image: 'https://images.unsplash.com/photo-1506377247377-2a5b3b417ebb?auto=format&fit=crop&w=800&q=80',
                        content: 'Adéntrate en la cuna de los vinos de Castilla-La Mancha. La ruta de Valdepeñas ofrece visitas a bodegas centenarias, catas maridadas con productos locales y paisajes de viñedos que se pierden en el horizonte. Una experiencia de turismo rural inolvidable.',
                        category: 'Eventos y Rutas'
                    },
                    {
                        title: 'Festival de la Gastronomía Manchega 2024',
                        slug: 'festival-gastronomia-2024',
                        image: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=800&q=80',
                        content: 'Este año, el Festival de la Gastronomía Manchega reúne a los mejores chefs y productores locales en un evento de tres días. Demostraciones en vivo, degustaciones de migas, gachas y vinos premiados. Revisa el programa y no te quedes sin tu entrada.',
                        category: 'Eventos y Rutas'
                    }
                ];
                
                const stmt = db.prepare("INSERT INTO posts (title, slug, image, content, category) VALUES (?, ?, ?, ?, ?)");
                initialPosts.forEach(post => {
                    stmt.run(post.title, post.slug, post.image, post.content, post.category);
                });
                stmt.finalize();
                console.log('Posts iniciales creados');
            }
        });
    });
}

// Rutas
app.get('/', (req, res) => {
    db.all("SELECT * FROM posts ORDER BY created_at DESC LIMIT 3", (err, posts) => {
        res.render('index', { title: 'Inicio', posts, isHome: true });
    });
});

app.get('/productos', (req, res) => {
    res.render('productos', { title: 'Productos Típicos' });
});

app.get('/recetas', (req, res) => {
    res.render('recetas', { title: 'Recetas' });
});

app.get('/eventos', (req, res) => {
    res.render('eventos', { title: 'Eventos y Rutas' });
});

app.get('/blog', (req, res) => {
    db.all("SELECT * FROM posts ORDER BY created_at DESC", (err, posts) => {
        res.render('blog', { title: 'Blog', posts });
    });
});

app.get('/blog/:slug', (req, res) => {
    db.get("SELECT * FROM posts WHERE slug = ?", [req.params.slug], (err, post) => {
        if (!post) return res.status(404).render('404', { title: 'Post no encontrado' });
        res.render('post', { title: post.title, post });
    });
});

app.get('/contacto', (req, res) => {
    res.render('contacto', { title: 'Contacto', success: false });
});

app.post('/contacto', (req, res) => {
    // Aquí se procesaría el formulario (enviar email, guardar en BD, etc.)
    res.render('contacto', { title: 'Contacto', success: true });
});

// Manejo de error 404
app.use((req, res) => {
    res.status(404).render('404', { title: 'Página no encontrada' });
});

app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
