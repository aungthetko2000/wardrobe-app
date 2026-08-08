import { makeAutoObservable } from "mobx";

export interface RNImageFile {
  uri: string;
  name: string;
  type: string;
}

export class OnBoardingState {
  closetName: string = "";
  description: string = "";
  gender: string = "";
  loading: boolean = false;
  success: boolean = false;
  bodyImage: RNImageFile | null = null;
  errorMessage: string | null = null;

  constructor() {
    makeAutoObservable(this);
  }

  setClosetName(name: string) {
    this.closetName = name;
  }

  setDescription(description: string) {
    this.description = description;
  }

  setGender(gender: string) {
    this.gender = gender;
  }

  setLoading(loading: boolean) {
    this.loading = loading;
  }

  setSuccess(success: boolean) {
    this.success = success;
  }

  setBodyImage = (file: RNImageFile | null) => {
    this.bodyImage = file;
  };

  setErrorMessage = (errorMessage: string | null) => {
    this.errorMessage = errorMessage;
  };

  reset = () => {
    this.closetName = "";
    this.description = "";
    this.gender = "";
    this.loading = false;
    this.success = false;
  };

  prepareBodyImageForUpload = (result: any): void => {
    const asset = result.assets[0];

    const fileName =
      asset.fileName || asset.uri.split("/").pop() || "photo.jpg";

    const mimeType =
      asset.mimeType ||
      (fileName.endsWith(".png") ? "image/png" : "image/jpeg");

    this.setBodyImage({
      uri: asset.uri,
      name: fileName,
      type: mimeType,
    });
  };
}
