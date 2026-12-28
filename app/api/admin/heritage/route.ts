import { contentHandler } from '@/lib/contentApi';
import { saveHeritage } from '@/lib/heritageStore';

// The protected admin page reads the current story directly on the server.
export const PUT = contentHandler(saveHeritage);
