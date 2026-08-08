import { makeAutoObservable } from "mobx";

export interface Category {
  id: string;
  name: string;
  displayOrder: number;
}

export class CategoryState {
  categories: Category[] | null = null;

  constructor() {
    makeAutoObservable(this);
  }

  setCategories(categories: Category[]) {
    this.categories = categories;
  }

  reset = () => {
    this.categories = null;
  };
}
