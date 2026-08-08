import { onboardingApi } from "@/service/onboarding/onboardingApi";
import sessionService from "@/service/session/sessionService";
import { makeAutoObservable } from "mobx";
import { closetStore } from "../closet";
import { prepareOnboardingRequest, prepareSessionPayload } from "./function";
import { OnBoardingState } from "./state";

export class OnBoardingAction {
  private state: OnBoardingState;

  constructor(state: OnBoardingState) {
    this.state = state;
    makeAutoObservable(this);
  }

  createWardrobe = async (state: OnBoardingState) => {
    const onboardingData = prepareOnboardingRequest(state);
    const imageFile = state.bodyImage;

    this.state.setLoading(true);

    try {
      const response = await onboardingApi.createGuestOnboarding(
        onboardingData,
        imageFile,
      );

      const sessionPayload = prepareSessionPayload(response);
      await sessionService.save(sessionPayload);
      closetStore.state.setSelectedCloset(response.data);

      return response.data;
    } catch (error) {
      throw error;
    } finally {
      this.state.setLoading(false);
    }
  };
}
