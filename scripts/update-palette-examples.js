const fs = require('fs');
const path = require('path');

const projectRoot = path.resolve(__dirname, '..');
const cssPath = path.join(projectRoot, 'src/style.css');
const vuePath = path.join(projectRoot, 'src/components/PaletteExamples.vue');

// Security check: Ensure paths are within the project directory
if (!path.resolve(cssPath).startsWith(projectRoot) || !path.resolve(vuePath).startsWith(projectRoot)) {
    console.error('Security Error: Attempting to access files outside of the project directory.');
    process.exit(1);
}

try {
    const cssContent = fs.readFileSync(cssPath, 'utf-8');
    const vueContent = fs.readFileSync(vuePath, 'utf-8');

    // 1. Parse Full Palettes
    const paletteRegex = /--color-(?<paletteName>primary|secondary|tertiary|surface)-(?<shade>\d+):\s*(?<hex>#[0-9a-fA-F]{6})/g;
    const paletteGroups = { primary: {}, secondary: {}, tertiary: {}, surface: {} };
    let match;
    while ((match = paletteRegex.exec(cssContent)) !== null) {
        const { paletteName, shade, hex } = match.groups;
        if (paletteGroups[paletteName]) {
            paletteGroups[paletteName][shade] = { name: `--color-${paletteName}-${shade}`, hex };
        }
    }
    const palettes = Object.keys(paletteGroups).map(name => ({
        name: name.charAt(0).toUpperCase() + name.slice(1),
        colors: Object.keys(paletteGroups[name]).sort((a, b) => a - b).map(shade => paletteGroups[name][shade])
    }));

    // 2. Parse Semantic Mappings
    const fullPalettesMap = Object.values(paletteGroups).flatMap(group => Object.values(group)).reduce((acc, { name, hex }) => {
        acc[name] = hex;
        return acc;
    }, {});

    const themeDefinitions = [
        { name: 'Light Theme', selector: ':root:not(.dark)' },
        { name: 'Dark Theme', selector: ':root.dark' },
        { name: 'High Contrast Light Theme', selector: ':root.high-contrast:not(.dark)' },
        { name: 'High Contrast Dark Theme', selector: ':root.high-contrast.dark' }
    ];

    const themes = themeDefinitions.map(({ name, selector }) => {
        const themeBlockRegex = new RegExp(`${selector.replace('.', '\\.')}\s*\{([\s\S]*?)\}`, 'g');
        const themeMatch = themeBlockRegex.exec(cssContent);
        if (!themeMatch) return { name, semanticColors: [] };

        const themeContent = themeMatch[1];
        const colorRegex = /--([\w-]+):\s*(var\(--[\w-]+\)|#[0-9a-fA-F]{6})/g;
        const semanticColors = [];
        let colorMatch;
        while ((colorMatch = colorRegex.exec(themeContent)) !== null) {
            const varName = `--${colorMatch[1]}`;
            let hex = colorMatch[2];
            if (hex.startsWith('var')) {
                const refVar = hex.slice(4, -1);
                hex = fullPalettesMap[refVar] || '#FFFFFF'; // Default to white if var not found
            }
            semanticColors.push({ name: varName, hex });
        }
        return { name, semanticColors };
    });

    // 3. Generate new data block
    const newData = `data() {
    return {
      loading: false,
      palettes: ${JSON.stringify(palettes, null, 2)},
      themes: ${JSON.stringify(themes, null, 2)},
    };
  }`;

    // 4. Update Vue component
    const updatedVueContent = vueContent.replace(/data\s*\(\)\s*\{[\s\S]*?return\s*\{[\s\S]*?\}\s*\}/, newData);

    fs.writeFileSync(vuePath, updatedVueContent, 'utf-8');

    console.log('PaletteExamples.vue has been updated successfully.');

} catch (error) {
    console.error('Failed to update PaletteExamples.vue:', error);
    process.exit(1);
}
