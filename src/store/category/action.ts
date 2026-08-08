import { categoryApi } from "@/service/category/categoryApi";
import { makeAutoObservable } from "mobx";
import { CategoryState } from "./state";

export class CategoryAction {
  private state: CategoryState;

  constructor(state: CategoryState) {
    this.state = state;
    makeAutoObservable(this);
  }

  getAllCategories = async () => {
    try {
      const response = await categoryApi.getAllCategories();
      this.state.setCategories(response.data);
    } catch (error) {
      console.error("Error fetching categories:", error);
    } finally {
      console.log("Finished fetching categories");
    }
  };
}
