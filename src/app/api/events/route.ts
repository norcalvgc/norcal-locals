import { getEvents } from "@/lib/events";

export async function GET() {
  return Response.json(await getEvents(), {
    headers: {
      "Cache-Control": "private, no-cache, no-store, max-age=0, must-revalidate",
    },
  });
}
