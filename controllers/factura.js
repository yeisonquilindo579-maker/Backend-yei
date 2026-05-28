import {facturaModel,crearFactura,actualizarFactura,eliminarFactura,} from '../models/factura.js';
import { usuarios } from './user.js';

//obtener todos las facturas
export const factura = async (req, res) => {
    const {data, error} = await facturaModel.obtenerTodos();
    if(error){
        return res.status(500).json({error: 'Error al obtener las factura'});
    }
    return res.status(200).json(data);

};
//crear una nueva factura
export const crearFact = async (req, res) => {
    const {id_factura, usuario, descripcion_pedido, fecha, tota, id_pedido} = req.body;

    //validacion de datos
    if(!id_factura || !usuario || !descripcion_pedido || !tota || !fecha || !id_pedido){
        return res.status(400).json({error: 'Faltan datos'});
    }
    //llamamos la funcion del modelo para crear el usuario
    const {data, error} = await crearFactura(id_factura, usuario, descripcion_pedido, fecha, tota, id_pedido);
    if(error){
        return res.status(500).json({error: 'Error al crear la factura'});
    }
    return res.status(201).json({ 
    message: 'factura creado correctamente',
    usuarios: data[0]
    });
};

//actualizar factura
export const actualizarFact = async (req, res) => {
    const {id} = req.params;
    const {id_factura, usuario, descripcion_pedido, fecha, tota, id_pedido} = req.body;

    //validacion de datos
    if(!id_factura || !usuario || !descripcion_pedido || !fecha || !tota || !id_pedido){
        return res.status(400).json({error: 'Faltan datos'});
    }
    try {
        const {data, error} = await actualizarFactura(id_factura, usuario, descripcion_pedido, fecha, tota, id_pedido);
        if(error){
            return res.status(400).json({error: 'Error al actualizar el pedido', error:error.message});
        }
        return res.status(200).json({
            message: 'Factura actualizado correctamente',
            usuarios: data
        });
    }catch (error) {
        return res.status(500).json({error: 'Error al actualizar la factura', error:error.message});
    }
};

//eliminar un factura
export const eliminarFact = async (req, res) => {
    const {id} = req.params;
    try {
        const {data, error} = await eliminarFactura(id);
        if(error){
            return res.status(400).json({error: 'Error al eliminar la factura', error:error.message});
        }
        //si el dato no tiene datos vacios 
        if(!data || data.length === 0){
            return res.status(404).json({error: 'factura no encontrado'});
        }
        return res.status(200).json({
            message: 'factura eliminado correctamente',
            usuario: data[0]
        });
    }catch (error) {
        return res.status(500).json({error: 'Error al eliminar la factura', error:error.message});
    }
};