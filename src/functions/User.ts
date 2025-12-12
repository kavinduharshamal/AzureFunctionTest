import { UserController } from "../controllers/user.controller";
import { HttpRequest, HttpResponseInit, app } from "@azure/functions";

const controller = new UserController();

export async function handler(req: HttpRequest): Promise<HttpResponseInit> {
  try {
    if (req.method === "GET" && req.params.id) {
      return { jsonBody: await controller.get(req) };
    }

    if (req.method === "GET") {
      return { jsonBody: await controller.list(req) };
    }

    if (req.method === "POST") {
      const body = await req.json();
      return { jsonBody: await controller.create(body) };
    }

    return { status: 400, body: "Bad request" };
  } catch (error) {
    console.error("Error:", error);
    return {
      status: 500,
      body: JSON.stringify({
        error: error instanceof Error ? error.message : String(error),
      }),
    };
  }
}

app.http("UsersFunction", {
  route: "users/{id?}",
  methods: ["GET", "POST"],
  handler: handler,
});
