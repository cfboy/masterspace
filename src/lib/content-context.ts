import { createContext, useContext } from 'react';

import { EMPTY_CONTENT, type SiteContent } from '@/lib/sanity';

export const ContentContext = createContext<SiteContent>(EMPTY_CONTENT);

export const useContent = () => useContext(ContentContext);
