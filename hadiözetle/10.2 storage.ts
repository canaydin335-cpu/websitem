const KEY = 'pptr-usage'
export const getUsage = () => Number(localStorage.getItem(KEY) || '0')
export const bumpUsage = () => localStorage.setItem(KEY, String(getUsage()+1))
export const canUseMoreFree = () => getUsage() < 5