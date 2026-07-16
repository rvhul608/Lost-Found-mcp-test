import { Module } from '@nitrostack/core';
import { LostFoundService } from './lost-found.service.js';
import { LostFoundTools } from './lost-found.tools.js';

@Module({
    name: 'lost-found',
    description: 'Campus lost & found finder module',
    controllers: [LostFoundTools],
    providers: [LostFoundService],
})
export class LostFoundModule { }