import { closetStore } from "@/store/closet";
import sessionService from "./session/sessionService";

export const initializeApp = async () => {
  try {
    const session = await sessionService.get();

    if (!session) {
      return;
    }

    await closetStore.getClosetById(session.closetId);
  } catch (error) {
    console.error("Failed to initialize app:", error);
  }
};
