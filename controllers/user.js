//importamos los modelos del usiario
import {UserModel,crearUser,actualizarUser,eliminarUser} from '../models/user.js';

//obtener tdos los usuarios
export const usuarios = async (req, res) => {
    const {data, error} = await UserModel.obtenerTodos();
    if(error){
        return res.status(500).json({error: 'Error al obtener los usuarios'});
    }
    return res.status(200).json(data);

};

//crear un nuevo usuario
export const crearUsuario = async (req, res) => {
    const {nombre, email, rol} = req.body;

    //validacion de datos
    if(!nombre || !email || !rol){
        return res.status(400).json({error: 'Faltan datos'});
    }
    //llamamos la funcion del modelo para crear el usuario
    const {data, error} = await crearUser(nombre, email, rol);
    if(error){
        return res.status(500).json({error: 'Error al crear el usuario'});
    }
    return res.status(201).json({ 
    message: 'Usuario creado correctamente',
    usuarios: data[0]
    });
};

// actualizar usuario
export const actualizrUsurio = async (req, res) => {
    const {id} = req.params;
    const {nombre, email, rol} = req.body;

    //validacion de datos
    if(!nombre || !email || !rol){
        return res.status(400).json({error: 'Faltan datos'});
    }
    try {
        const {data, error} = await actualizarUser(id, nombre, email, rol);
        if(error){
            return res.status(400).json({error: 'Error al actualizar el usuario', error:error.message});
        }
        return res.status(200).json({
            message: 'Usuario actualizado correctamente',
            usuario: data[0]
        });
    }catch (error) {
        return res.status(500).json({error: 'Error al actualizar el usuario', error:error.message});
    }
};

//eliminar un usuario
export const eliminarUsuario = async (req, res) => {
    const {id} = req.params;
    try {
        const {data, error} = await eliminarUser(id);
        if(error){
            return res.status(400).json({error: 'Error al eliminar el usuario', error:error.message});
        }
        //si el dato no tiene datos vacios 
        if(!data || data.length === 0){
            return res.status(404).json({error: 'Usuario no encontrado'});
        }
        return res.status(200).json({
            message: 'Usuario eliminado correctamente',
            usuario: data[0]
        });
    }catch (error) {
        return res.status(500).json({error: 'Error al eliminar el usuario', error:error.message});
    }
};
