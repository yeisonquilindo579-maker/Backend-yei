//importamos la conexion a la base de datos
import { supabase } from '../db/db.js';

//obtener todos los pedidos
export const PedidoModel = {
    obtenerTodos: async () =>{
    const {data, error} = await supabase
    .from('pedidos')
    .select('*');
    return {data, error};
}
};
export const crearPedido = async (id, nombre, descripcion, precio, fecha, id_usuario) => {
    const {data, error} = await supabase
    .from('pedidos')
    .insert({id, nombre, descripcion, precio, fecha, id_usuario})
    .select("*")
    .single();
    return {data, error};
};

//actualizar un pedido 
export const actualizarPedido = async (id, nombre, descripcion, precio, fecha, id_usuario) => {
    const {data, error} = await supabase
    .from('pedidos')
    .update({id, nombre, descripcion, precio, fecha, id_usuario})
    .eq('id', id)
    .select("*")
    .single();
    return {data, error};
};

//eliminar un pedido
export const eliminarPedido = async (id) => {
    const {data, error} = await supabase
    .from('pedidos')
    .delete()
    .eq('id', id)
    .select("*")
    .single();
    return {data, error};
};
