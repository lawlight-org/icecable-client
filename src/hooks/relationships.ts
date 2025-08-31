import { POST } from "../api/api";
import { sha256 } from "../utils/crypto";

export function useRelationships() {
  async function inviteFriend(friendsUsername: string): Promise<boolean> {
    try {
      const res = await POST("friend/invite", {
        friendsUsername: await sha256(friendsUsername),
      });

      if (res.status !== 201) return false;

      return true;
    } catch (e) {
      console.error(e);
      return false;
    }
  }

  return { inviteFriend };
}
