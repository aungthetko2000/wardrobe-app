import { categoryStore } from "./category";
import { closetStore } from "./closet";
import { onboardingStore } from "./onboarding";

export class RootStore {
  onboardingStore = onboardingStore;
  closetStore = closetStore;
  categoryStore = categoryStore;
}

export const rootStore = new RootStore();
