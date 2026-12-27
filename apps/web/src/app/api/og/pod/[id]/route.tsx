import { NextRequest } from 'next/server';

export const runtime = 'edge';

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const title = searchParams.get('title') || 'Bumpo Pod';
  const category = searchParams.get('category') || 'startup';

  const categoryColors: Record<string, string> = {
    startup: '#1444F5',
    creator: '#FF5A1F',
    sprint: '#0E7A4F',
  };
  const bgColor = categoryColors[category] || '#1444F5';

  const svg = `
    <svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg">
      <rect width="1200" height="630" fill="${bgColor}" />
      <text x="600" y="280" font-family="Arial, sans-serif" font-size="64" font-weight="bold" fill="white" text-anchor="middle">${title}</text>
      <text x="600" y="360" font-family="Arial, sans-serif" font-size="32" fill="white" text-anchor="middle" opacity="0.9">Bumpo — Find teammates, ship projects</text>
    </svg>
  `;

  return new Response(svg, {
    headers: {
      'Content-Type': 'image/svg+xml',
      'Cache-Control': 'public, max-age=31536000, immutable',
    },
  });
}
