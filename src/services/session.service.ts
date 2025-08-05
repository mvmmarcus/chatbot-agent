import { supabase } from "@/lib/supabase";
import { v4 as uuidv4 } from "uuid";

export const sessionService = {
  async createSession(userId: string) {
    const sessionId = uuidv4();
    await supabase
      .from("sessions")
      .insert([{ user_id: userId, id: sessionId }]);
    return sessionId;
  },
};
