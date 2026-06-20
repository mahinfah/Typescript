import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { SellerModule } from './Seller/seller.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  await app.listen(process.env.PORT ?? 2800);
}
bootstrap();
