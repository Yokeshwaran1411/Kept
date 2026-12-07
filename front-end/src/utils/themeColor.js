export const THEME_COLORS = [
    {
        id: 'emerald',
        name: 'Emerald (Default)',
        accent: '#3ddc97',
        dim: '#22c17e',
        deep: '#0f7a52',
        glow: 'rgba(61, 220, 151, 0.16)'
    },
    {
        id: 'crimson',
        name: 'Crimson Red',
        accent: '#e5695f',
        dim: '#cc4d43',
        deep: '#8c2820',
        glow: 'rgba(229, 105, 95, 0.16)'
    },
    {
        id: 'ocean',
        name: 'Ocean Blue',
        accent: '#4da3ff',
        dim: '#2b82e3',
        deep: '#134b8a',
        glow: 'rgba(77, 163, 255, 0.16)'
    },
    {
        id: 'purple',
        name: 'Royal Purple',
        accent: '#9b6dff',
        dim: '#7d4ce6',
        deep: '#482199',
        glow: 'rgba(155, 109, 255, 0.16)'
    },
    {
        id: 'amber',
        name: 'Amber Gold',
        accent: '#e5a95f',
        dim: '#cc8d3d',
        deep: '#855416',
        glow: 'rgba(229, 169, 95, 0.16)'
    }
];

export function applyThemeColor(colorId = 'emerald') {
    const preset = THEME_COLORS.find(c => c.id === colorId) || THEME_COLORS[0];
    const root = document.documentElement;
    root.style.setProperty('--accent', preset.accent);
    root.style.setProperty('--accent-dim', preset.dim);
    root.style.setProperty('--accent-deep', preset.deep);
    root.style.setProperty('--accent-glow', preset.glow);
    localStorage.setItem('kept_theme_color', preset.id);
    return preset.id;
}
