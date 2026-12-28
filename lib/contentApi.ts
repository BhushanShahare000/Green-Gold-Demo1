import type { saveHeritage } from './heritageStore';
import type { saveCoupon } from './couponStore';
import { NextResponse } from 'next/server';
import { getAdminSession, unauthorizedAdminResponse } from './adminAuth';
import { ContentError, saveCategory, saveArticle } from './contentStore';

// Admin editors use the same authenticated create, update and delete contract.
export function contentHandler(
  save: typeof saveCategory | typeof saveArticle | typeof saveCoupon | typeof saveHeritage,
) {
  return async function handle(request: Request) {
    if (!getAdminSession().authenticated) return unauthorizedAdminResponse();
    try {
      const body = await request.json();
      if (!body || typeof body !== 'object' || Array.isArray(body)) throw new ContentError('Invalid form.');
      save(body, request.method);
      return NextResponse.json({ success: true });
    } catch (error) {
      const invalid = error instanceof ContentError || error instanceof SyntaxError;
      return NextResponse.json(
        {
          success: false,
          message:
            error instanceof ContentError
              ? error.message
              : invalid
                ? 'Invalid form.'
                : 'Unable to save changes.',
        },
        { status: invalid ? 400 : 500 },
      );
    }
  };
}
