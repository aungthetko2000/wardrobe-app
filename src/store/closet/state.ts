import { makeAutoObservable } from "mobx";

export interface Closet {
  userId: string;
  closetId: string;
  closetName: string;
  isGuest: boolean;
  imageUrl: string;
}

export class ClosetState {
  selectedCloset: Closet | null = null;
  loading: boolean = false;

  constructor() {
    makeAutoObservable(this);
  }

  setSelectedCloset(closet: Closet) {
    this.selectedCloset = closet;
  }

  setLoading(loading: boolean) {
    this.loading = loading;
  }

  reset = () => {
    this.selectedCloset = null;
    this.loading = false;
  };
}
