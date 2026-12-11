import { BaseApp } from '@flexent/stack-cli';
import { dep } from 'mesh-ioc';

import { GeneratePaletteCommand } from './commands/GeneratePaletteCommand.js';

export class App extends BaseApp {

    @dep() private generatePalette!: GeneratePaletteCommand;

    constructor(version: string) {
        super();
        this.mesh.service(GeneratePaletteCommand);
        this.program
            .name('nightshade')
            .description('Nightshade UI tools')
            .version(version);
        this.program.command('palette')
            .description('Emit OKLCH color ramps and one tone context per ramp')
            .option('-f, --file <path>', 'read JSON palette spec from file (stdin if "-")')
            .option('-o, --output <path>', 'write to file instead of stdout')
            .option('-s, --selector <selector>', 'selector that holds the ramps', ':root')
            .option('--raw', 'emit bare ramp declarations, without a selector or tone contexts')
            .action(options => this.generatePalette.execute(options));
    }

}
