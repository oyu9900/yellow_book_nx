import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import { PrismaClient } from '@prisma/client';
import { env } from '@yellow_book/config';
import { OrgSchema, EmployeeSchema } from '@yellow_book/contract';

const app = express();
const prisma = new PrismaClient();

// Middlewares
app.use(cors());
app.use(express.json());

// Health check endpoint
app.get('/health', (_req, res) => res.json({ ok: true }));

// Root endpoint
app.get('/', (_, res) => {
  res.send('🚀 API is running...');
});

// GET organizations
app.get('/api/orgs', async (req, res) => {
  try {
    const { q, city, category } = req.query as Record<string, string>;
    const items = await prisma.organization.findMany({
      where: {
        AND: [
          q ? { OR: [
            { name: { contains: q, mode: 'insensitive' } },
            { description: { contains: q, mode: 'insensitive' } }
          ] } : {},
          city ? { city } : {},
          category ? { category } : {},
        ]
      },
      include: { employees: true },
    });
    res.json(items);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch organizations' });
  }
});

// POST new organization
app.post('/api/orgs', async (req, res) => {
  const parsed = OrgSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json(parsed.error.format());
  }

  try {
    const created = await prisma.organization.create({ data: parsed.data });
    res.json(created);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to create organization' });
  }
});

// POST new employee
app.post('/api/employees', async (req, res) => {
  const parsed = EmployeeSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json(parsed.error.format());
  }

  try {
    const created = await prisma.employee.create({ data: parsed.data });
    res.json(created);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to create employee' });
  }
});

// Start server (✅ single listen)
const port = Number(env.PORT || 4000);
app.listen(port, () => {
  console.log(`✅ API running on http://localhost:${port}`);
});
