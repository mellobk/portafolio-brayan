import "reflect-metadata";
import {
  Controller,
  Module,
  Post,
  Get,
  Body,
  BadRequestException,
  ConflictException,
  Headers,
  HttpCode,
} from "@nestjs/common";
import { NestFactory } from "@nestjs/core";

// Local sandbox. One in-memory ledger per process, synthetic amounts only.
@Controller()
class DemoController {
  private records = new Map<string, number>();
  @Get("payments")
  list() {
    const payments = Array.from(this.records, ([id, amount]) => ({
      id,
      amount,
    }));
    return {
      balance: 5000 - payments.reduce((n, r) => n + r.amount, 0),
      payments,
    };
  }
  @Post("payments")
  @HttpCode(200)
  pay(
    @Headers("idempotency-key") key: string,
    @Body() body: { amount?: number },
  ) {
    const amount = body?.amount;
    if (
      typeof key !== "string" ||
      !/^[-a-zA-Z0-9_]{1,80}$/.test(key) ||
      typeof amount !== "number" ||
      !Number.isSafeInteger(amount) ||
      amount < 1
    )
      throw new BadRequestException("Invalid key or amount");
    const prior = this.records.get(key);
    if (prior !== undefined && prior !== amount)
      throw new ConflictException("Key reused with a different amount");
    if (!prior && amount > this.list().balance)
      throw new ConflictException("Insufficient balance");
    this.records.set(key, amount);
    return {
      id: key,
      amount,
      duplicate: prior !== undefined,
      balance: this.list().balance,
    };
  }
}
@Module({ controllers: [DemoController] })
class AppModule {}
async function start() {
  const app = await NestFactory.create(AppModule);
  await app.listen(Number(process.env.PORT || 3100), "127.0.0.1");
}
void start();
