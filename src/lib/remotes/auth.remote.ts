import { query } from "$app/server";
import { redisSession } from "$lib/server/redis/connection";

export const getUserSession = query(async () => {
  const session = await redisSession.get('test');
  return { session }
})