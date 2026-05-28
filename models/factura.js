//importamos la conexion a la base de datos
import { supabase } from '../db/db.js';

//obtener todos los pedidos
export const facturaModel = {
    obtenerTodos: async () =>{
        const {data, error} = await supabase
        .from('factura')
        .select('*');
        return {data,error};
    }
};
export const crearFactura = async (id_factura, usuario, descripcion_pedido, fecha, tota, id_pedido ) =>{
    const {data,error} = await supabase
    .from ('factura')
    .insert({id_factura, usuario, descripcion_pedido, fecha, tota, id_pedido})
    .select('*')
    .single();
    return {data, error};
};

//actualizar pedido
export const actualizarFactura = async (id_factura, usuario, descripcion_pedido, fecha, tota, id_pedido ) =>{
    const {data,error} = await supabase
    .from('factura')
    .update({id_factura, usuario, descripcion_pedido, fecha, tota, id_pedido })
    .eq('id', id)
    .select("*")
    .single();
    return {data, error};
};
//eliminar factura
export const eliminarFactura = async (id) => {
    const {data, error} = await supabase
    .from('factura')
    .delete()
    .eq('id', id)
    .select("*")
    .single();
    return {data, error};
};