import { Injectable } from '@nestjs/common';
import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from '../generated/prisma/client.js';

@Injectable()
export class PrismaService extends PrismaClient /* get all PrismaClient features */ {
  constructor() /* constructor: runs when Nest creates it */ {
    super({
      adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL }), // adapter: tell PrismaClient how to connect
    });
  }
}
