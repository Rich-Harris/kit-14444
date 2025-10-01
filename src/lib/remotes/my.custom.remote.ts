import { form } from "$app/server"
import config from "$lib/server/env";
import { getUserSession } from "$lib/remotes/auth.remote";

export const testForm = form('unchecked', async () => {
  const session = await getUserSession();
  console.log(`config: ${JSON.stringify(config)}`);
  return { success: session }
})