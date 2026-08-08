import { RNImageFile } from "@/store/onboarding/state";
import api from "../api";

export interface OnboardingPayload {
  closetName: string;
  description: string;
  gender: "MALE" | "FEMALE";
}

export const onboardingApi = {
  createGuestOnboarding: (
    data: OnboardingPayload,
    imageFile?: RNImageFile | null,
  ) => {
    const formData = new FormData();
    formData.append("closetName", data.closetName);
    formData.append("description", data.description || "");
    formData.append("gender", data.gender);

    console.log(imageFile);
    if (imageFile) {
      formData.append("image", {
        uri: imageFile.uri,
        name: imageFile.name,
        type: imageFile.type,
      } as any);
    }
    return api.post("/onboarding/guest", formData);
  },
};
