import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

async function main() {
  const u = await prisma.user.upsert({
    where: { email: 'admin@example.com' },
    update: {},
    create: { email: 'admin@example.com', password: 'admin123', name: 'Admin', role: 'ADMIN' }
  });

  const org = await prisma.organization.create({
    data: {
      name: 'Шар Ном ХХК',
      description: 'Дотоод лавлах',
      email: 'info@yellow.mn',
      phone: '99000000',
      city: 'Улаанбаатар',
      category: 'IT',
      employees: {
        create: [
          { fullName: 'Бат-Эрдэнэ', position: 'Инженер', email: 'bat@yellow.mn' },
          { fullName: 'Саруул', position: 'Менежер', email: 'saruul@yellow.mn' }
        ]
      }
    }
  });

  await prisma.review.create({
    data: { rating: 5, comment: 'Сайн үйлчилгээ', userId: u.id, orgId: org.id }
  });

  console.log('✅ Seed done');
}

main().finally(() => prisma.$disconnect());
