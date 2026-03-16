const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
  // Seed announcements
  await prisma.announcement.createMany({
    data: [
      {
        title: 'Welcome Back to School!',
        message: 'Term 1 starts on January 15th. All students report at 8:00 AM.',
      },
      {
        title: 'Parent-Teacher Meetings',
        message: 'Scheduled for February 20th. Check parent portal for your slot.',
      },
      {
        title: 'Sports Day Announcement',
        message: 'Annual Sports Day on March 10th. Practice sessions start next week.',
      },
    ],
  });

  console.log('Seeding completed!');
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  });
