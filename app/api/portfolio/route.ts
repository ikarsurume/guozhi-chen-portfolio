import { portfolioData } from "../../model/portfolio";

export async function GET() {
  return Response.json(portfolioData, {
    headers: {
      "Cache-Control": "public, max-age=300, stale-while-revalidate=3600",
    },
  });
}
