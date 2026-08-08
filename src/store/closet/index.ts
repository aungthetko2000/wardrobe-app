import { ClosetAction } from "./action";
import { ClosetState } from "./state";

const state = new ClosetState();
const action = new ClosetAction(state);

export const closetStore = {
  state,
  getClosetById: action.getClosetById,
};
