import { collection, getDocs, doc, getDoc, addDoc, updateDoc, deleteDoc } from 'firebase/firestore';
import { db } from '../config/firebase.js';

export async function obtenerProductos() {
  const resultado = await getDocs(collection(db, 'products'));
  return resultado.docs.map((documento) => ({ ...documento.data(), id: documento.id }));
}

export async function obtenerProductoPorId(id) {
  const documento = await getDoc(doc(db, 'products', id));
  return documento.exists() ? { ...documento.data(), id: documento.id } : null;
}

export async function crearProducto(datos) {
  const referencia = await addDoc(collection(db, 'products'), datos);
  return { ...datos, id: referencia.id };
}

export async function actualizarProducto(id, datos) {
  await updateDoc(doc(db, 'products', id), datos);
  return { ...datos, id };
}

export async function eliminarProducto(id) {
  await deleteDoc(doc(db, 'products', id));
}
