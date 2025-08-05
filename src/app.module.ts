import { Module } from '@nestjs/common';
import { ProductModule } from './product/product.module';
import { SequelizeModule } from '@nestjs/sequelize/dist/sequelize.module';


@Module({
  imports: [
    ProductModule,
    SequelizeModule.forRoot({
      dialect : 'mysql',
      host: 'localhost',
      port: 3307,
      username: 'user_crud',
      password: 'root',
      database: 'db_crud',
      autoLoadModels: true,
      synchronize: true,
    }),

  ],
  controllers: [],
  providers: [],
})
export class AppModule {}
