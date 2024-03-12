export interface Category {
  _id?: string;
  name: string;
  types:Type[];
}

export interface Type{
  _id?: string;
  typeName: string;
  subtypes:SubType[];
}

export interface SubType{
  _id?: string;
  subTypeName: string;
}
