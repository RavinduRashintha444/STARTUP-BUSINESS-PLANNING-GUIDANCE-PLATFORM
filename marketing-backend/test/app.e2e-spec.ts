import { INestApplication } from "@nestjs/common";
import { Test, TestingModule } from "@nestjs/testing";
import * as request from "supertest";
import { AppModule } from "../src/app.module";
import { PrismaService } from "../src/prisma/prisma.service";
import { RedisService } from "../src/redis/redis.service";

const MOCK_PROVIDERS = [
  {
    id: "creative-hub",
    name: "CreativeHub Agency",
    tagline: "Logos and brand kits",
    initials: "CH",
    logoBg: "#8e8e93",
    categories: ["Graphic design", "Content"],
    businessTypes: ["Products", "Services"],
    about: "Brand identities and visual assets.",
    services: [],
    contacts: { location: "Colombo 03" },
  },
  {
    id: "apex-digital",
    name: "Apex Digital Marketing",
    tagline: "Performance marketing and SEO",
    initials: "AD",
    logoBg: "#8e8e93",
    categories: ["Web development", "Content"],
    businessTypes: ["Products", "Services"],
    about: "SEO and paid search campaigns.",
    services: [],
    contacts: { location: "Colombo 04" },
  },
];

describe("Marketing Backend API (Supertest)", () => {
  let app: INestApplication;

  const mockPrisma = {
    serviceProvider: {
      findMany: jest.fn(({ where }) => {
        return Promise.resolve(
          MOCK_PROVIDERS.filter((p) => {
            if (where?.categories?.has && !p.categories.includes(where.categories.has)) {
              return false;
            }
            if (where?.businessTypes?.has && !p.businessTypes.includes(where.businessTypes.has)) {
              return false;
            }
            if (where?.OR) {
              const q = String(where.OR[0].name.contains).toLowerCase();
              return (
                p.name.toLowerCase().includes(q) ||
                p.tagline.toLowerCase().includes(q) ||
                p.about.toLowerCase().includes(q)
              );
            }
            return true;
          })
        );
      }),
      findUnique: jest.fn(({ where }) =>
        Promise.resolve(MOCK_PROVIDERS.find((p) => p.id === where.id) ?? null)
      ),
    },
    marketingPlan: {
      create: jest.fn(({ data }) =>
        Promise.resolve({
          id: "plan-1",
          ...data,
          channels: data.channels?.create ?? [],
          tasks: [],
        })
      ),
      findMany: jest.fn(() => Promise.resolve([])),
      findUnique: jest.fn(() => Promise.resolve(null)),
    },
  };

  const mockRedis = {
    getJson: jest.fn(() => Promise.resolve(null)),
    setJson: jest.fn(() => Promise.resolve()),
    delByPrefix: jest.fn(() => Promise.resolve()),
  };

  beforeAll(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    })
      .overrideProvider(PrismaService)
      .useValue(mockPrisma)
      .overrideProvider(RedisService)
      .useValue(mockRedis)
      .compile();

    app = moduleFixture.createNestApplication();
    await app.init();
  });

  afterAll(async () => {
    await app.close();
  });

  it("GET /api/providers filters by category and search query", async () => {
    const res = await request(app.getHttpServer())
      .get("/api/providers?category=Web%20development&search=Apex")
      .expect(200);

    expect(res.body.providers).toHaveLength(1);
    expect(res.body.providers[0].id).toBe("apex-digital");
    expect(res.body.cached).toBe(false);
  });

  it("GET /api/providers rejects invalid businessType via Zod", async () => {
    await request(app.getHttpServer())
      .get("/api/providers?businessType=InvalidType")
      .expect(400);
  });

  it("POST /api/plans validates budget band and creates recommended channels", async () => {
    const res = await request(app.getHttpServer())
      .post("/api/plans")
      .send({
        vision: "Build a trusted brand",
        mission: "Deliver quality products",
        ageRange: "31–45",
        location: "Colombo District",
        incomeLevel: "Middle income",
        selectedProblems: ["High product prices"],
        selectedPlatforms: ["Facebook", "WhatsApp"],
        monthlyBudget: 55000,
      })
      .expect(201);

    expect(res.body.id).toBe("plan-1");
    expect(res.body.budgetBand).toBe("Medium");
    expect(res.body.channels).toHaveLength(4);
  });

  it("POST /api/plans rejects monthlyBudget below 10,000 via Zod", async () => {
    await request(app.getHttpServer())
      .post("/api/plans")
      .send({
        vision: "Test",
        mission: "Test",
        ageRange: "18–30",
        location: "Colombo",
        incomeLevel: "Middle income",
        selectedProblems: ["Lack of time"],
        selectedPlatforms: ["Facebook"],
        monthlyBudget: 5000,
      })
      .expect(400);
  });

  it("POST /api/plans rejects a band inconsistent with the budget", async () => {
    await request(app.getHttpServer())
      .post("/api/plans")
      .send({
        vision: "Build a trusted brand",
        mission: "Deliver quality products",
        ageRange: "31–45",
        location: "Colombo District",
        incomeLevel: "Middle income",
        selectedProblems: ["High product prices"],
        selectedPlatforms: ["Facebook"],
        monthlyBudget: 55000,
        budgetBand: "Low",
      })
      .expect(400);
  });
});
