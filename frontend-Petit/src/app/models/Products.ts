export class Product {
  id!: number;
  title!: string;
  ephitet!: string;
  category!: string[];
  ref!: string;
  imgDirectory!: string;
  prize!: number;
  amount!: number;
  //la posivilidad de clasificar por estrellas;
  favorite?:boolean;
  starts?:number;
  origins?:string[];
  cookTime?:string;
}
