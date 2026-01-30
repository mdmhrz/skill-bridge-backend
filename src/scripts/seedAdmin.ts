import { Role, UserStatus } from '../../generated/prisma/client';
import bcrypt from 'bcryptjs';
import { prisma } from '../../lib/prisma';

async function main() {
  console.log('🌱 Starting database seeding...');

  // Create Admin User
  const adminPassword = await bcrypt.hash('admin123', 10);
  const admin = await prisma.user.upsert({
    where: { email: 'admin@skillbridge.com' },
    update: {},
    create: {
      email: 'admin@skillbridge.com',
      password: adminPassword,
      firstName: 'Admin',
      lastName: 'User',
      role: Role.ADMIN,
      status: UserStatus.ACTIVE,
    },
  });
  console.log('✅ Admin user created:', admin.email);

  // Create Categories
  const categories = [
    {
      name: 'Mathematics',
      slug: 'mathematics',
      description: 'Algebra, Calculus, Geometry, Statistics, and more',
      icon: '🔢',
    },
    {
      name: 'Programming',
      slug: 'programming',
      description: 'Web Development, Mobile Apps, Data Science, AI/ML',
      icon: '💻',
    },
    {
      name: 'Languages',
      slug: 'languages',
      description: 'English, Spanish, French, Mandarin, and more',
      icon: '🌍',
    },
    {
      name: 'Science',
      slug: 'science',
      description: 'Physics, Chemistry, Biology, Environmental Science',
      icon: '🔬',
    },
    {
      name: 'Business',
      slug: 'business',
      description: 'Marketing, Finance, Accounting, Management',
      icon: '💼',
    },
    {
      name: 'Music',
      slug: 'music',
      description: 'Piano, Guitar, Vocal Training, Music Theory',
      icon: '🎵',
    },
    {
      name: 'Art & Design',
      slug: 'art-design',
      description: 'Drawing, Painting, Graphic Design, UI/UX',
      icon: '🎨',
    },
    {
      name: 'Test Preparation',
      slug: 'test-preparation',
      description: 'SAT, ACT, GRE, GMAT, IELTS, TOEFL',
      icon: '📝',
    },
  ];

  for (const category of categories) {
    await prisma.category.upsert({
      where: { slug: category.slug },
      update: {},
      create: category,
    });
  }
  console.log('✅ Categories created');

  // Create Sample Tutor Users with Profiles
  const tutorPassword = await bcrypt.hash('tutor123', 10);

  // Tutor 1 - Math Expert
  const tutor1 = await prisma.user.upsert({
    where: { email: 'john.doe@example.com' },
    update: {},
    create: {
      email: 'john.doe@example.com',
      password: tutorPassword,
      firstName: 'John',
      lastName: 'Doe',
      role: Role.TUTOR,
      status: UserStatus.ACTIVE,
      phone: '+1234567890',
    },
  });

  const mathCategory = await prisma.category.findUnique({
    where: { slug: 'mathematics' },
  });

  await prisma.tutorProfile.upsert({
    where: { userId: tutor1.id },
    update: {},
    create: {
      userId: tutor1.id,
      bio: 'Mathematics professor with 10+ years of experience. Specializing in Calculus, Linear Algebra, and Statistics.',
      title: 'Mathematics Expert',
      experience: 10,
      hourlyRate: 45.00,
      rating: 4.8,
      totalReviews: 156,
      isVerified: true,
      languages: ['English', 'Spanish'],
      education: 'Ph.D. in Mathematics from MIT',
      categories: {
        create: mathCategory
          ? [{ categoryId: mathCategory.id }]
          : [],
      },
      availability: {
        create: [
          {
            dayOfWeek: 'MONDAY',
            startTime: '09:00',
            endTime: '17:00',
          },
          {
            dayOfWeek: 'WEDNESDAY',
            startTime: '09:00',
            endTime: '17:00',
          },
          {
            dayOfWeek: 'FRIDAY',
            startTime: '09:00',
            endTime: '17:00',
          },
        ],
      },
    },
  });
  console.log('✅ Tutor 1 (Math) created');

  // Tutor 2 - Programming Expert
  const tutor2 = await prisma.user.upsert({
    where: { email: 'sarah.smith@example.com' },
    update: {},
    create: {
      email: 'sarah.smith@example.com',
      password: tutorPassword,
      firstName: 'Sarah',
      lastName: 'Smith',
      role: Role.TUTOR,
      status: UserStatus.ACTIVE,
      phone: '+1234567891',
    },
  });

  const programmingCategory = await prisma.category.findUnique({
    where: { slug: 'programming' },
  });

  await prisma.tutorProfile.upsert({
    where: { userId: tutor2.id },
    update: {},
    create: {
      userId: tutor2.id,
      bio: 'Full-stack developer and coding instructor. Teaching JavaScript, Python, React, and Node.js.',
      title: 'Senior Software Engineer & Instructor',
      experience: 8,
      hourlyRate: 60.00,
      rating: 4.9,
      totalReviews: 203,
      isVerified: true,
      languages: ['English'],
      education: 'B.S. Computer Science from Stanford University',
      categories: {
        create: programmingCategory
          ? [{ categoryId: programmingCategory.id }]
          : [],
      },
      availability: {
        create: [
          {
            dayOfWeek: 'TUESDAY',
            startTime: '10:00',
            endTime: '18:00',
          },
          {
            dayOfWeek: 'THURSDAY',
            startTime: '10:00',
            endTime: '18:00',
          },
          {
            dayOfWeek: 'SATURDAY',
            startTime: '09:00',
            endTime: '15:00',
          },
        ],
      },
    },
  });
  console.log('✅ Tutor 2 (Programming) created');

  // Create Sample Student
  const studentPassword = await bcrypt.hash('student123', 10);
  const student = await prisma.user.upsert({
    where: { email: 'student@example.com' },
    update: {},
    create: {
      email: 'student@example.com',
      password: studentPassword,
      firstName: 'Jane',
      lastName: 'Student',
      role: Role.STUDENT,
      status: UserStatus.ACTIVE,
    },
  });
  console.log('✅ Sample student created:', student.email);

  console.log('🎉 Database seeding completed!');
  console.log('\n📋 Login Credentials:');
  console.log('Admin: admin@skillbridge.com / admin123');
  console.log('Tutor 1: john.doe@example.com / tutor123');
  console.log('Tutor 2: sarah.smith@example.com / tutor123');
  console.log('Student: student@example.com / student123');
}

main()
  .catch((e) => {
    console.error('❌ Error during seeding:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });