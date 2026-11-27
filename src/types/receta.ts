export type CategoriaFiltro =
  | "Todas"
  | "Peruana"
  | "Rápida"
  | "Saludable"
  | "Económica";

export type CategoriaIngrediente =
  | "Frutas y verduras"
  | "Proteínas y lácteos"
  | "Abarrotes";

export interface Ingrediente {
  nombre: string;
  cantidad: number;
  unidad: string;
  categoria: CategoriaIngrediente;
}

export interface Receta {
  id: string;
  titulo: string;
  descripcion: string;
  imagen: string;
  categoria: Exclude<CategoriaFiltro, "Todas">;
  tiempo: number;
  porciones: number;
  ingredientes: Ingrediente[];
}