//importamos express para poder crear el servidor web//
const express = require ('express');
//creamos una aplicacion de express//
const app = express ();

//Definicion del puerto por donde funcionara la api//
const PORT = 3000;

//pertimos que la api reciba informacion en formato JSON//
app.use(express.json());

//ruta principal para verificar que la api està funcionando//
app.get('/',(req,res)=>{
    res.json({
        mensaje: 'La API està funcionando correctamente'
    });
})

//Arreglo temporal para guardar usuarios registrados//
//En este caso no se usa una base de datos//

app.post('/registro', (req, res)=>{
    //Extraer usuario y contraseña del cuerpo de la solicitud//
    const {usuario,contraseña} = req.body;
    //validacion que ambos esten enviados usuario y contraseña//
    if(!usuario || !contraseña)
    {
        return res.status(400).json({
            error: 'El usuario y la contraseña son obligatorios'
            
        });
    }

    const usuarioExistente = usuarios.find(
        item => item.usuario === usuario
    );
    // si ya existe//
    if (usuarioExistente){
        return res.status(409).json({
            error: 'El usuario ya se encuentra registrado'

            })
    }
    // Guardar usuario y contraseña registrada//
    usuario.push({
        usuario: usuario,
        contraseña: contraseña
    });
    //metodo de respuesta del usuario agrgado de manera satisfactoria//
    res.status(201).json({
        mensaje: 'usuario registrado correctamente'

    })
})

app.post('login',(req,resq)=>{
    //Extraemos usuario y contraseña enviada por el cliente//
    const{usuario,contraseña} =req.body;
        //Validamos que los campos no esten vacios//
        if(!usuario || contraseña)
            return res.status(400).json({
        error: 'El usuario  y la contraseña son obligatorios'
        });

        //Buscamos si existe un usuario con esos datos//
        const usuarioValido = usuarios.find(
            item => item.usuario === usuario && item.contraseña === contraseña
        );
        if (!usuarioValido)
        {
            return res.status(401).json({
                error: 'error en la autenticacion'
            });
        }
        res.status(200).json({
            mensaje: 'autenticacion satisfactoria'
        });   
});
// Iniciamos el servidor     
app.listen(PORT, () => {0
    console.log(`servidor ejecutandose en http://localhost:${PORT}`);
});
