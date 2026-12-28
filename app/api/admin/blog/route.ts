import { contentHandler } from '@/lib/contentApi';
import { saveArticle } from '@/lib/contentStore';

// Drafts are read only by the authenticated admin page.
export const POST = contentHandler(saveArticle);
export const PUT = POST;
export const DELETE = POST;
