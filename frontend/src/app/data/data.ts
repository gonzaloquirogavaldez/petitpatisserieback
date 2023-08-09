import { Category, Type, subType } from "../models/Categories";
import { Product } from "../models/Products";


/*export const sample_products: Product[] = [
  {
    id: 1,
    title: 'Brownie Dark',
    ephitet: 'Lorem Ipsum es simplemente el texto de relleno de las imprentas y archivos de texto. Lorem Ipsum ha sido el texto de relleno estándar de las industrias desde el año 1500, cuando un impresor (N. del T. persona que se dedica a la imprenta) desconocido usó una galería de textos y los mezcló de tal manera que logró hacer un libro de textos especimen. No sólo sobrevivió 500 años, sino que tambien ingresó como texto de relleno en documentos electrónicos, quedando esencialmente igual al original. Fue popularizado en los 60s con la creación de las hojas "Letraset", las cuales contenian pasajes de Lorem Ipsum, y más recientemente con software de autoedición, como por ejemplo Aldus PageMaker, el cual incluye versiones de Lorem Ipsum.',
    ref: '',
    imgDirectory: 'assets/products/BROWNIE DARK 1.svg',
    prize: 1800,
    amount: 0,
    category: [{ id: 1, name: 'Pastelería' },
    { id: 2, name: 'Café' },],
    tipo:['Pastelería', 'Number / Letter Cake'],
    subType: ['Clásicas'],
    //la posivilidad de clasificar por estrellas;
    favorite: false,
    starts: 4.0,
    //origins: string[],
    cookTime: '20-40'
  },
  {
    id: 2,
    title: 'Brownie Banana',
    ephitet: 'Lorem Ipsum es simplemente el texto de relleno de las imprentas ',
    category: [{ id: 1, name: 'Pastelería' },
    { id: 2, name: 'Café' },],
    tipo:['Pastelería', 'Number / Letter Cake'],
    subType: ['Clásicas'],
    ref: '',
    imgDirectory: 'assets/products/BROWIE BANANA SPLIT 1.svg',
    prize: 1500,
    amount: 0,
    //la posivilidad de clasificar por estrellas;
    favorite: false,
    starts: 3.0,
    //origins: string[],
    cookTime: '20-30'
  },
  {
    id: 3,
    title: 'Brownie Cuarteto',
    ephitet: 'Lorem Ipsum es simplemente el texto de relleno de las imprentas y archivos de texto. Lorem Ipsum ha sido el texto de relleno estándar de las industrias desde el año 1500, cuando un impresor (N. del T. persona que se dedica a la imprenta) desconocido usó una galería de textos y los mezcló de tal manera que logró hacer un libro de textos especimen. No sólo sobrevivió 500 años, sino que tambien ingresó como texto de relleno en documentos electrónicos, quedando esencialmente igual al original. Fue popularizado en los 60s con la creación de las hojas "Letraset", las cuales contenian pasajes de Lorem Ipsum, y más recientemente con software de autoedición, como por ejemplo Aldus PageMaker, el cual incluye versiones de Lorem Ipsum.',
    category: [{ id: 3, name: 'Desayunos' }],
    tipo:['Pastelería', 'Number / Letter Cake'],
    subType: ['Clásicas'],
    ref: '',
    imgDirectory: 'assets/products/BROWNIE CUARTETO 1.svg',
    prize: 800,
    amount: 0,
    //la posivilidad de clasificar por estrellas;
    favorite: false,
    starts: 5.0,
    //origins: string[],
    cookTime: '20-40'
  },
  {
    id: 4,
    title: 'Torta',
    ephitet: 'Lorem Ipsum es simplemente',
    category: [{ id: 4, name: 'Picadas' },
    { id: 5, name: 'Merchandising' },],
    tipo:['Pastelería', 'Number / Letter Cake'],
    subType: ['Clásicas'],
    ref: '',
    imgDirectory: 'assets/products/BROWNIE OREO 1.svg',
    prize: 1500,
    amount: 0,
    //la posivilidad de clasificar por estrellas;
    favorite: false,
    starts: 4.0,
    //origins: string[],
    cookTime: '20-40'
  },
  {
    id: 5,
    title: 'Brownie Clasico',
    ephitet: 'Lorem Ipsum es simplemente el texto de relleno de las imprentas y archivos de texto. Lorem Ipsum ha sido el texto de relleno estándar de las industrias desde el año 1500, cuando un impresor (N. del T. persona que se dedica a la imprenta) desconocido usó una galería de textos y los mezcló de tal manera que logró hacer un libro de textos especimen. No sólo sobrevivió 500 años, sino que tambien ingresó como texto de relleno en documentos electrónicos, quedando esencialmente igual al original. Fue popularizado en los 60s con la creación de las hojas "Letraset", las cuales contenian pasajes de Lorem Ipsum, y más recientemente con software de autoedición, como por ejemplo Aldus PageMaker, el cual incluye versiones de Lorem Ipsum.',
    category: [{ id: 4, name: 'Picadas' },
    { id: 5, name: 'Merchandising' },],
    tipo:['Pastelería', 'Number / Letter Cake'],
    subType: ['Clásicas'],
    ref: '',
    imgDirectory: 'assets/products/BROWNIE CHOCOTORTA 1.svg',
    prize: 1800,
    amount: 0,
    //la posivilidad de clasificar por estrellas;
    favorite: false,
    starts: 2.0,
    //origins: string[],
    cookTime: '20-40'
  },
  {
    id: 6,
    title: 'Brownie Clasico',
    ephitet: 'Lorem Ipsum es simplemente el texto de relleno de las imprentas y archivos de texto. Lorem Ipsum ha sido el texto de relleno estándar de las industrias desde el año 1500, cuando un impresor (N. del T. persona que se dedica a la imprenta) desconocido usó una galería de textos y los mezcló de tal manera que logró hacer un libro de textos especimen. No sólo sobrevivió 500 años, sino que tambien ingresó como texto de relleno en documentos electrónicos, quedando esencialmente igual al original. Fue popularizado en los 60s con la creación de las hojas "Letraset", las cuales contenian pasajes de Lorem Ipsum, y más recientemente con software de autoedición, como por ejemplo Aldus PageMaker, el cual incluye versiones de Lorem Ipsum.',
    category: [{ id: 4, name: 'Picadas' },
    { id: 5, name: 'Merchandising' },],
    tipo:['Pastelería', 'Number / Letter Cake'],
    subType: ['Clásicas'],
    ref: '',
    imgDirectory: 'assets/products/BROWNIE CHOCOTORTA 1.svg',
    prize: 1800,
    amount: 0,
    //la posivilidad de clasificar por estrellas;
    favorite: false,
    starts: 4.0,
    //origins: string[],
    cookTime: '20-40'
  }
]

export const sample_categories: Category[] = [
  {
    id: 1, name: 'Pastelería', type: [
      { id: 1, typeName: 'Tortas' },
      { id: 2, typeName: 'Shots' },
      { id: 3, typeName: 'Petit Four' },
      { id: 4, typeName: 'Bakery' },
      { id: 5, typeName: 'Franuí' }]
  },
  {
    id: 2, name: 'Café', type: [
      { id: 6, typeName: 'Promociones' },
      { id: 7, typeName: 'Nuestros Productos' },
    ]
  },
  {
    id: 3, name: 'Desayunos', type: [
      { id: 8, typeName: 'Completos' },
      { id: 9, typeName: 'Especiales' },
    ]
  },
  {
    id: 4, name: 'Picadas', type: [
      { id: 10, typeName: 'Bordó' },
      { id: 11, typeName: 'Azul' },
    ]
  },
  { id: 5, name: 'Merchandising', type: [] },
]

export const sample_type: Type[] = [
  {
    id: 1, typeName: 'Tortas', subType: [
      { id: 1, subTypeName: 'Clásicas' },
      { id: 2, subTypeName: 'Number / Letter Cake' },
      { id: 3, subTypeName: 'Rellenas' },
      { id: 4, subTypeName: 'Brownies' },
      { id: 5, subTypeName: 'Temáticas' },
      { id: 6, subTypeName: 'Piñatas' },
      { id: 7, subTypeName: 'Tartas' },]
  },
  {
    id: 2, typeName: 'Shots', subType: [{ id: 8, subTypeName: 'Shots Descartables 110 cc' },
    { id: 9, subTypeName: 'Shots Acrillico 110 cc' },
    { id: 10, subTypeName: 'Pote Descartable 250 cc' },]
  },
  { id: 3, typeName: 'Petit Four', subType: [] },
  { id: 4, typeName: 'Bakery', subType: [] },
  { id: 5, typeName: 'Franuí', subType: [] },
  { id: 6, typeName: 'Promociones', subType: [] },
  { id: 7, typeName: 'Nuestros Productos', subType: [] },
  { id: 6, typeName: 'Promociones', subType: [] },
  { id: 7, typeName: 'Nuestros Productos', subType: [] },
  { id: 8, typeName: 'Completos', subType: [] },
  { id: 9, typeName: 'Especiales', subType: [] },
  { id: 10, typeName: 'Bordó', subType: [] },
  { id: 11, typeName: 'Azul', subType: [] },
]

export const sample_subType: subType[] = [
  { id: 1, subTypeName: 'Clásicas' },
  { id: 2, subTypeName: 'Number / Letter Cake' },
  { id: 3, subTypeName: 'Rellenas' },
  { id: 4, subTypeName: 'Brownies' },
  { id: 5, subTypeName: 'Temáticas' },
  { id: 6, subTypeName: 'Piñatas' },
  { id: 7, subTypeName: 'Tartas' },
  { id: 8, subTypeName: 'Shots Descartables 110 cc' },
  { id: 9, subTypeName: 'Shots Acrillico 110 cc' },
  { id: 10, subTypeName: 'Pote Descartable 250 cc' },
  { id: 11, subTypeName: 'Dulces' },
  { id: 12, subTypeName: 'Salados' },
  { id: 13, subTypeName: 'Especiales' },
  { id: 14, subTypeName: 'Para compartir' },
  { id: 15, subTypeName: 'Sin TACC' },
  { id: 16, subTypeName: 'Vegano' },
  { id: 17, subTypeName: 'Panadería' },
  { id: 18, subTypeName: 'Bebidas' },
  { id: 20, subTypeName: 'Mini Cakes' },
  { id: 21, subTypeName: 'Budines' },
  { id: 22, subTypeName: 'Brushettas' },
  { id: 23, subTypeName: 'Almuerzos' },
  { id: 24, subTypeName: 'Menú Ejercicio' },
  { id: 25, subTypeName: 'Baguettes' },
  { id: 26, subTypeName: 'Ensaladas' },
  { id: 27, subTypeName: 'Tartines' },
  { id: 28, subTypeName: 'Postres' },
  { id: 29, subTypeName: 'Café Especial' },
  { id: 30, subTypeName: 'Té de autor' },
  { id: 31, subTypeName: 'Jugos y licuados' },
  { id: 32, subTypeName: 'Cocktails fríos' },
  { id: 34, subTypeName: 'Completos' },
  { id: 38, subTypeName: 'Infantil' },
  { id: 39, subTypeName: 'Dulce' },
  { id: 40, subTypeName: 'Salado' },
  { id: 42, subTypeName: 'Saludable' },
  { id: 43, subTypeName: 'Brunch' },
  { id: 45, subTypeName: 'Matero' },
  { id: 46, subTypeName: 'Taza Submarino' },
  { id: 47, subTypeName: 'Para Dos' },
  { id: 48, subTypeName: 'Bordó' },
  { id: 49, subTypeName: 'Azul' },
]


// enpoint

// http://localhost:3000/category?category=Desayunos

//http://localhost:3000/category/type?type=Completos&category=Desayunos

//http://localhost:3000/category/subtype?subtype=Café Especial&type=Completos*/
