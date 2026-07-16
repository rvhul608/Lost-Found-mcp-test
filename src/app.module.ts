import { McpApp, Module, ConfigModule } from '@nitrostack/core';
import { LostFoundModule } from './modules/lost-found/lost-found.module.js';

/**
 * Root Application Module
 *
 * Campus Lost & Found finder — practice MCP server for learning
 * NitroStack's schema-first, service/tool-separated module pattern.
 */
@McpApp({
    module: AppModule,
    server: {
        name: 'lost-found-finder',
        version: '1.0.0'
    },
    logging: {
        level: 'info'
    }
})
@Module({
    name: 'lost-found-finder',
    description: 'Campus lost & found finder',
    imports: [
        ConfigModule.forRoot(),
        LostFoundModule
    ],
})
export class AppModule { }