import { CategoryAction } from "./action";
import { CategoryState } from "./state";

const state = new CategoryState();
const action = new CategoryAction(state);

export const categoryStore = {
  state,
  getAllCategories: action.getAllCategories,
};
