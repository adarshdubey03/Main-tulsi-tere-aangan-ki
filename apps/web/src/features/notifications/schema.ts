import { z } from "zod";

// Each update must also be scoped to the logged-in recipient on the server.
export const markRead = z.strictObject({ notificationId: z.uuid() });
