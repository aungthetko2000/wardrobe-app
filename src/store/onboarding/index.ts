import { OnBoardingAction } from "./action";
import { OnBoardingState } from "./state";

const state = new OnBoardingState();
const action = new OnBoardingAction(state);

export const onboardingStore = {
  state,
  createWardrobe: action.createWardrobe,
};
