import { OnboardingPayload } from "@/service/onboarding/onboardingApi";
import { Session } from "@/service/session/sessionService";
import { OnBoardingState } from "./state";

export const prepareOnboardingRequest = (
  state: OnBoardingState,
): OnboardingPayload => {
  return {
    closetName: state.closetName,
    description: state.description,
    gender: state.gender.toUpperCase() as "MALE" | "FEMALE",
  };
};

export const prepareSessionPayload = (response: any): Session => {
  return {
    userId: response.data.userId,
    closetId: response.data.closetId,
    sessionId: response.data.sessionId,
    isGuest: response.data.isGuest,
  };
};
