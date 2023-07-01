import { Category } from "../models/Categories";
import { Product } from "../models/Products";


export const sample_products: Product[] = [
  {
    id: 1,
    title: 'Brownie Dark',
    ephitet: 'Lorem Ipsum es simplemente el texto de relleno de las imprentas y archivos de texto. Lorem Ipsum ha sido el texto de relleno estándar de las industrias desde el año 1500, cuando un impresor (N. del T. persona que se dedica a la imprenta) desconocido usó una galería de textos y los mezcló de tal manera que logró hacer un libro de textos especimen. No sólo sobrevivió 500 años, sino que tambien ingresó como texto de relleno en documentos electrónicos, quedando esencialmente igual al original. Fue popularizado en los 60s con la creación de las hojas "Letraset", las cuales contenian pasajes de Lorem Ipsum, y más recientemente con software de autoedición, como por ejemplo Aldus PageMaker, el cual incluye versiones de Lorem Ipsum.',
    category: ['clásicas','brownies'],
    ref: '',
    imgDirectory: 'assets/products/BROWNIE DARK 1.svg',
    prize: 1800,
    amount: 0,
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
    category: ['rellenas','clásicas'],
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
    category: ['clásicas','brownies','temáticas'],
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
    category: ['piñata','brownies'],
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
    category: ['clásicas','brownies'],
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
    category: ['clásicas'],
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


export const sample_categories : Category[]=[
  { name: 'Clásicas'},
  { name: 'Number/Letter'},
  { name: 'Rellenas'},
  { name: 'Brownies'},
  { name: 'Temáticas'},
  { name: 'Piñatas'}
]
