import { NextRequest } from 'next/server';

// DETETE /api/products/:productId
export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ productId: string }> }
) {
  const { productId } = await params;

  return Response.json({ message: `Product id is ${productId}` });
}
