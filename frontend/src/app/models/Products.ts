import { Category } from "./Categories";

export class Product {
  id!: number;
  title!: string;
  ephitet!: string;
  ref!: string;
  imgDirectory!: string;
  prize!: number;
  amount!: number;
  isPromotion?:boolean;
  category!: Category[];
  tipo!:string[];
  subType?: string[];
  //la posivilidad de clasificar por estrellas;
  stock?:number;
  favorite?:boolean;
  starts?:number;
  origins?:string[];
  cookTime?:string;
}

