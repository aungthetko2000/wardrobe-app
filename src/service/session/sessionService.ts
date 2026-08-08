import AsyncStorage from "@react-native-async-storage/async-storage";

const KEYS = {
  USER_ID: "user_id",
  CLOSET_ID: "closet_id",
  SESSION_ID: "session_id",
  IS_GUEST: "is_guest",
};

export interface Session {
  userId: string;
  closetId: string;
  sessionId: string;
  isGuest: boolean;
}

class SessionService {
  async save(session: Session) {
    await AsyncStorage.setItem(KEYS.USER_ID, session.userId);
    await AsyncStorage.setItem(KEYS.CLOSET_ID, session.closetId);
    await AsyncStorage.setItem(KEYS.SESSION_ID, session.sessionId);
    await AsyncStorage.setItem(KEYS.IS_GUEST, String(session.isGuest));
  }

  async get(): Promise<Session | null> {
    const userId = await AsyncStorage.getItem(KEYS.USER_ID);

    if (!userId) {
      return null;
    }

    return {
      userId,
      closetId: (await AsyncStorage.getItem(KEYS.CLOSET_ID)) ?? "",
      sessionId: (await AsyncStorage.getItem(KEYS.SESSION_ID)) ?? "",
      isGuest: (await AsyncStorage.getItem(KEYS.IS_GUEST)) === "true",
    };
  }

  async clear() {
    await AsyncStorage.removeItem(KEYS.USER_ID);
    await AsyncStorage.removeItem(KEYS.CLOSET_ID);
    await AsyncStorage.removeItem(KEYS.SESSION_ID);
    await AsyncStorage.removeItem(KEYS.IS_GUEST);
  }

  async hasSession() {
    return (await this.get()) !== null;
  }
}

export default new SessionService();
