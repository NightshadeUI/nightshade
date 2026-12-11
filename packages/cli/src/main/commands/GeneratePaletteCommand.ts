import { readFileSync, writeFileSync } from 'node:fs';

import { generatePaletteCss, PaletteSpecSchema } from '@nightshadeui/palette-generator';

interface PaletteOptions {
    file?: string;
    output?: string;
    selector?: string;
    raw?: boolean;
}

export class GeneratePaletteCommand {

    execute(options: PaletteOptions) {
        const spec = options.file ? this.readSpec(options.file) : {};
        const css = generatePaletteCss(spec, options.raw ? null : options.selector) + '\n';
        if (options.output) {
            writeFileSync(options.output, css, 'utf8');
        } else {
            process.stdout.write(css);
        }
    }

    private readSpec(file: string) {
        const json = readFileSync(file === '-' ? 0 : file, 'utf8');
        return PaletteSpecSchema.decode(JSON.parse(json));
    }

}
