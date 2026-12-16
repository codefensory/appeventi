import handler from "../../api/generate.ts";

// Netlify Function (v2) que expone la misma función que se usa en Vercel.
export const config = { path: "/api/generate" };

type VercelRequest = Parameters<typeof handler>[0];
type VercelResponse = Parameters<typeof handler>[1];

export default async (request: Request) => {
  let status = 200;
  const headers = new Headers({ "content-type": "application/json" });
  let payload: unknown;

  const response = {
    setHeader: (name: string, value: string) => headers.set(name, value),
    status(code: number) {
      status = code;
      return response;
    },
    json(data: unknown) {
      payload = data;
      return response;
    },
  };

  await handler(
    {
      method: request.method,
      body: await request.text(),
    } as unknown as VercelRequest,
    response as unknown as VercelResponse,
  );

  return new Response(JSON.stringify(payload ?? null), { status, headers });
};
