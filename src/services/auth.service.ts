import { APIError } from "@/lib/error-handler";
import { supabase } from "@/lib/supabase";

export const authService = {
  async getUser(accessToken?: string) {
    const { data } = await supabase.auth.getUser(accessToken);
    return data.user;
  },

  async signUp(email: string, password: string) {
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
    });

    if (error) {
      throw new APIError(error.message, error.status, error);
    }

    return data.session;
  },

  async signIn(email: string, password: string) {
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      throw new APIError(error.message, error.status, error);
    }

    return data.session;
  },

  async signOut() {
    const { error } = await supabase.auth.signOut();

    if (error) {
      throw new APIError(error.message, error.status, error);
    }

    return true;
  },
};
