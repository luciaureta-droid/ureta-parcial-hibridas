import { loginSchema, registerSchema } from "../schemas/usuarios.js";

// 1. Validar los datos del formulario de Login (Iniciar Sesión)
export function validateLogin(req, res, next){
    loginSchema.validate( req.body )
        .then( () => next() )
        .catch( (err) => res.status(400).json({message: err.errors}) )
}

// 2. Validar los datos del formulario de Registro (Crear Cuenta)
export function validateRegister(req, res, next){
    registerSchema.validate( req.body, { abortEarly:false, stripUnknown: true } )
        .then( () => next() )
        .catch( (err) => res.status(400).json({message: err.errors}) )
}