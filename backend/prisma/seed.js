const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
  await prisma.resident.createMany({
    data: [
      { name: "Баранов Никита", photo: "/uploads/residents/nikita.jpg" },
      { name: "Лаптев Тимофей", photo: "/uploads/residents/tima.jpg" },
      { name: "Михальский Кирилл", photo: null },
      { name: "Воронов Александр", photo: "/uploads/residents/sasha.jpg" },
      { name: "Комаров Владимир", photo: "/uploads/residents/vova.jpg" },
      { name: "Манукян Захар", photo: "/uploads/residents/zahar.jpg" },
      { name: "Бобров Никита", photo: "/uploads/residents/zetnik.jpg" }
    ]
  });

  await prisma.performance.createMany({
    data: [
      { title: "Голубой огонек", date: new Date("2024-12-19"), place: "Городской зал", image: null },
      { title: "Студент года", date: new Date("2025-04-29"), place: "Университетская сцена", image: null },
      { title: "Банановый дебют", date: new Date("2025-10-21"), place: "Клуб «Банан»", image: "/uploads/performances/debut.jpg" },
      { title: "ДР СКЭФ", date: new Date("2025-11-10"), place: "Площадка СКЭФ", image: "/uploads/performances/skef.jpg" }
    ]
  });

  console.log("Seed finished.");
}

main()
  .catch(e => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });