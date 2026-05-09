import fs from 'fs';

let content = fs.readFileSync('../solemate-your-perfect-fit-main/src/data/products.ts', 'utf-8');

// Strip TypeScript interfaces and imports
content = content.replace(/import.*?;\n/g, '');
content = content.replace(/export interface[\s\S]*?}\n\n/g, '');
content = content.replace(/export const products: Product\[\] =/g, 'const products =');
content = content.replace(/const defaultSizeChart: SizeChartEntry\[\] =/g, 'const defaultSizeChart =');

// Replace image variables with actual strings
content = content.replace(/\bshoe1\b/g, '"/images/shoe-1.jpg"');
content = content.replace(/\bshoe2\b/g, '"/images/shoe-2.jpg"');
content = content.replace(/\bshoe3\b/g, '"/images/shoe-3.jpg"');
content = content.replace(/\bshoe4\b/g, '"/images/shoe-4.jpg"');

content += '\nexport default products;\n';

fs.writeFileSync('data/products.js', content);
console.log('Conversion complete!');
