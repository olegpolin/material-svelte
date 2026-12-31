import { createContext } from 'svelte';

export const [getNavigationRail, setNavigationRail] = createContext<{ expanded: boolean }>();
