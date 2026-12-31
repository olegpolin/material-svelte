import { createContext } from 'svelte';

export type AppBarSize = 'small' | 'medium' | 'large';

export const [getAppBar, setAppBar] = createContext<{ readonly size: AppBarSize }>();
