import { closetApi } from "@/service/closet/closetApi";
import { makeAutoObservable } from "mobx";
import { ClosetState } from "./state";

export class ClosetAction {
  private state: ClosetState;

  constructor(state: ClosetState) {
    this.state = state;
    makeAutoObservable(this);
  }

  async getClosetById(closetId: string) {
    this.state.setLoading(true);

    try {
      const response = await closetApi.getClosetById(closetId);

      this.state.setSelectedCloset(response.data);

      return response.data;
    } finally {
      this.state.setLoading(false);
    }
  }
}
