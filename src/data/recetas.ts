// src/data/recetas.ts
import type { CategoriaFiltro, Receta } from "../types/receta";

export const CATEGORIAS_FILTRO: CategoriaFiltro[] = [
  "Todas",
  "Peruana",
  "Rápida",
  "Saludable",
  "Económica",
];

export const recetasIniciales: Receta[] = [
  {
    id: "ceviche-clasico",
    titulo: "Ceviche Clásico de Pescado",
    descripcion: "Cubos frescos de pescado marinados en limón sutil, cebolla morada, ají limo y cilantro.",
    imagen: "/recetas/ceviche.jpg",
    categoria: "Peruana",
    tiempo: 20,
    porciones: 4,
    ingredientes: [
      { nombre: "Filete de pescado", cantidad: 500, unidad: "g", categoria: "Proteínas y lácteos" },
      { nombre: "Limones", cantidad: 8, unidad: "unid.", categoria: "Frutas y verduras" },
      { nombre: "Cebolla roja", cantidad: 1, unidad: "unid.", categoria: "Frutas y verduras" },
      { nombre: "Ají limo", cantidad: 2, unidad: "unid.", categoria: "Frutas y verduras" },
      { nombre: "Cilantro", cantidad: 1, unidad: "atado", categoria: "Frutas y verduras" },
    ],
  },
  {
    id: "lomo-saltado",
    titulo: "Lomo Saltado Criollo",
    descripcion: "Trozos de carne salteados al wok con cebolla, tomate, sillao y papas fritas doradas.",
    imagen: "/recetas/lomo-saltado.jpg",
    categoria: "Peruana",
    tiempo: 30,
    porciones: 3,
    ingredientes: [
      { nombre: "Lomo fino", cantidad: 400, unidad: "g", categoria: "Proteínas y lácteos" },
      { nombre: "Cebolla roja", cantidad: 2, unidad: "unid.", categoria: "Frutas y verduras" },
      { nombre: "Tomate", cantidad: 2, unidad: "unid.", categoria: "Frutas y verduras" },
      { nombre: "Sillao", cantidad: 3, unidad: "cdas.", categoria: "Abarrotes" },
      { nombre: "Papa amarilla", cantidad: 500, unidad: "g", categoria: "Frutas y verduras" },
    ],
  },
  {
    id: "pizza-casera-rapida",
    titulo: "Pizza Artesanal Express",
    descripcion: "Masa crocante con salsa de tomate natural, queso mozzarella derretido y hojas de albahaca.",
    imagen: "/recetas/pizza.jpg",
    categoria: "Rápida",
    tiempo: 25,
    porciones: 4,
    ingredientes: [
      { nombre: "Masa para pizza", cantidad: 1, unidad: "unid.", categoria: "Abarrotes" },
      { nombre: "Salsa de tomate", cantidad: 150, unidad: "ml", categoria: "Abarrotes" },
      { nombre: "Queso mozzarella", cantidad: 200, unidad: "g", categoria: "Proteínas y lácteos" },
      { nombre: "Albahaca fresca", cantidad: 1, unidad: "atado", categoria: "Frutas y verduras" },
    ],
  },
];