//importamos los modelos del usiario
import {PedidoModel,crearPedido,actualizarPedido,eliminarPedido} from '../models/pedido.js';
import { usuarios } from './user.js';

//obtener todos los pedidos 
export const pedidos = async (req, res) => {
    const {data, error} = await PedidoModel.obtenerTodos();
    if(error){
        return res.status(500).json({error: 'Error al obtener los pedidos'});
    }
    return res.status(200).json(data);

};
//crear un nuevo pedido
export const crearPedi = async (req, res) => {
    const {id, nombre, descripcion, precio, fecha, id_usuario} = req.body;

    //validacion de datos
    if(!id || !nombre || !descripcion || !precio || !fecha || !id_usuario){
        return res.status(400).json({error: 'Faltan datos'});
    }
    //llamamos la funcion del modelo para crear el usuario
    const {data, error} = await crearPedido(id, nombre, descripcion, precio, fecha, id_usuario);
    if(error){
        return res.status(500).json({error: 'Error al crear el pedido'});
    }
    return res.status(201).json({ 
    message: 'pedido creado correctamente',
    usuarios: data[0]
    });
};


//actualizar pedidos
export const actualizarPedi = async (req, res) => {
    const {id} = req.params;
    const {nombre, descripcion, precio, fecha, id_usuario} = req.body;

    //validacion de datos
    if(!nombre || !descripcion || !precio || !fecha){
        return res.status(400).json({error: 'Faltan datos'});
    }
    try {
        const {data, error} = await actualizarPedido(id, nombre, descripcion, precio, fecha, id_usuario);
        if(error){
            return res.status(400).json({error: 'Error al actualizar el pedido', error:error.message});
        }
        return res.status(200).json({
            message: 'Pedido actualizado correctamente',
            usuarios: data
        });
    }catch (error) {
        return res.status(500).json({error: 'Error al actualizar el Pedido', error:error.message});
    }
};

//eliminar un pedido
export const eliminarPedi = async (req, res) => {
    const {id} = req.params;
    try {
        const {data, error} = await eliminarPedido(id);
        if(error){
            return res.status(400).json({error: 'Error al eliminar el pedido', error:error.message});
        }
        //si el dato no tiene datos vacios 
        if(!data || data.length === 0){
            return res.status(404).json({error: 'pedido no encontrado'});
        }
        return res.status(200).json({
            message: 'Pedido eliminado correctamente',
            usuario: data[0]
        });
    }catch (error) {
        return res.status(500).json({error: 'Error al eliminar el pedido', error:error.message});
    }
};

