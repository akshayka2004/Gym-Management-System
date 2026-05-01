import { PrismaClient } from '@prisma/client';
import { hashPassword } from '../lib/auth';

const prisma = new PrismaClient();

async function main() {
  console.log('[v0] Starting comprehensive seed with updated schema...');

  // Clear existing data in correct order
  await prisma.pTSession.deleteMany();
  await prisma.trainerAssignment.deleteMany();
  await prisma.notificationLog.deleteMany();
  await prisma.attendanceLog.deleteMany();
  await prisma.payment.deleteMany();
  await prisma.membership.deleteMany();
  await prisma.trainer.deleteMany();
  await prisma.membershipPlan.deleteMany();
  await prisma.member.deleteMany();
  await prisma.user.deleteMany();

  // 1. Create Users
  const adminPass = await hashPassword('admin@123');
  const staffPass = await hashPassword('staff@123');

  await prisma.user.createMany({
    data: [
      { email: 'admin@gym.com', passwordHash: adminPass, name: 'Admin User', role: 'ADMIN' },
      { email: 'staff@gym.com', passwordHash: staffPass, name: 'Staff Member', role: 'STAFF' },
    ],
  });
  console.log('[v0] Users created');

  // 2. Create Membership Plans
  const plans = await Promise.all([
    prisma.membershipPlan.create({ data: { name: 'Basic Monthly', durationDays: 30, price: 1000, description: 'Access to gym floor', features: ['Gym Floor', 'Locker Room'] } }),
    prisma.membershipPlan.create({ data: { name: 'Quarterly Pro', durationDays: 90, price: 2500, description: 'Gym + Group Classes', features: ['Gym Floor', 'Group Classes', 'Locker Room'] } }),
    prisma.membershipPlan.create({ data: { name: 'Half Yearly Elite', durationDays: 180, price: 4500, description: 'Gym + Classes + Sauna', features: ['Gym Floor', 'Group Classes', 'Sauna', 'Locker Room'] } }),
    prisma.membershipPlan.create({ data: { name: 'Annual VIP', durationDays: 365, price: 8000, description: 'Full Access + PT sessions', features: ['All Access', '2 PT Sessions/mo', 'Priority Support'] } }),
  ]);
  console.log('[v0] Membership plans created');

  // 3. Create Trainers
  const trainers = await Promise.all([
    prisma.trainer.create({ data: { firstName: 'Alex', lastName: 'Johnson', phone: '9000000001', specialization: 'Bodybuilding', hourlyRate: 800, isActive: true } }),
    prisma.trainer.create({ data: { firstName: 'Sarah', lastName: 'Miller', phone: '9000000002', specialization: 'Yoga', hourlyRate: 600, isActive: true } }),
    prisma.trainer.create({ data: { firstName: 'David', lastName: 'Chen', phone: '9000000003', specialization: 'Crossfit', hourlyRate: 700, isActive: true } }),
  ]);
  console.log('[v0] Trainers created');

  // 4. Create Members
  const memberData = [
    { firstName: 'John', lastName: 'Doe', email: 'john@example.com', phone: '9876543210', gender: 'male', city: 'Mumbai', isActive: true },
    { firstName: 'Jane', lastName: 'Smith', email: 'jane@example.com', phone: '9876543211', gender: 'female', city: 'Delhi', isActive: true },
    { firstName: 'Mike', lastName: 'Ross', email: 'mike@example.com', phone: '9876543212', gender: 'male', city: 'Bangalore', isActive: true },
    { firstName: 'Rachel', lastName: 'Zane', email: 'rachel@example.com', phone: '9876543213', gender: 'female', city: 'Bangalore', isActive: true },
    { firstName: 'Harvey', lastName: 'Specter', email: 'harvey@example.com', phone: '9876543214', gender: 'male', city: 'Mumbai', isActive: true },
    { firstName: 'Donna', lastName: 'Paulsen', email: 'donna@example.com', phone: '9876543215', gender: 'female', city: 'Mumbai', isActive: true },
    { firstName: 'Louis', lastName: 'Litt', phone: '9876543216', gender: 'male', city: 'Delhi', isActive: true },
    { firstName: 'Expired', lastName: 'User', phone: '9876543217', gender: 'male', isActive: true },
    { firstName: 'Inactive', lastName: 'User', phone: '9876543218', isActive: false },
  ];

  const members = await Promise.all(memberData.map(d => prisma.member.create({ data: d })));
  console.log('[v0] Members created');

  // 5. Create Memberships
  const now = new Date();
  const thirtyDaysAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);
  const tenDaysAgo = new Date(now.getTime() - 10 * 24 * 60 * 60 * 1000);

  await Promise.all([
    // Active memberships
    prisma.membership.create({ data: { memberId: members[0].id, planId: plans[0].id, startDate: tenDaysAgo, expiryDate: new Date(now.getTime() + 20 * 24 * 60 * 60 * 1000), status: 'active' } }),
    prisma.membership.create({ data: { memberId: members[1].id, planId: plans[1].id, startDate: thirtyDaysAgo, expiryDate: new Date(now.getTime() + 60 * 24 * 60 * 60 * 1000), status: 'active' } }),
    prisma.membership.create({ data: { memberId: members[2].id, planId: plans[2].id, startDate: thirtyDaysAgo, expiryDate: new Date(now.getTime() + 150 * 24 * 60 * 60 * 1000), status: 'active' } }),
    prisma.membership.create({ data: { memberId: members[3].id, planId: plans[3].id, startDate: now, expiryDate: new Date(now.getTime() + 365 * 24 * 60 * 60 * 1000), status: 'active' } }),
    
    // Expired membership
    prisma.membership.create({ data: { memberId: members[7].id, planId: plans[0].id, startDate: new Date(now.getTime() - 40 * 24 * 60 * 60 * 1000), expiryDate: tenDaysAgo, status: 'expired' } }),
  ]);
  console.log('[v0] Memberships created');

  // 6. Payments
  await prisma.payment.createMany({
    data: [
      { memberId: members[0].id, amount: 1000, paymentMethod: 'UPI', receiptNumber: 'R-101', status: 'completed' },
      { memberId: members[1].id, amount: 2500, paymentMethod: 'CASH', receiptNumber: 'R-102', status: 'completed' },
      { memberId: members[2].id, amount: 4500, paymentMethod: 'CARD', receiptNumber: 'R-103', status: 'completed' },
      { memberId: members[3].id, amount: 8000, paymentMethod: 'UPI', receiptNumber: 'R-104', status: 'completed' },
    ],
  });
  console.log('[v0] Payments created');

  // 7. Attendance (Last 7 days)
  for (let i = 0; i < 7; i++) {
    const date = new Date(now.getTime() - i * 24 * 60 * 60 * 1000);
    date.setHours(9, 0, 0, 0);
    
    await prisma.attendanceLog.createMany({
      data: [
        { memberId: members[0].id, checkedInAt: new Date(date.getTime() + Math.random() * 2 * 60 * 60 * 1000), method: 'qr' },
        { memberId: members[1].id, checkedInAt: new Date(date.getTime() + Math.random() * 2 * 60 * 60 * 1000), method: 'manual' },
        { memberId: members[2].id, checkedInAt: new Date(date.getTime() + Math.random() * 2 * 60 * 60 * 1000), method: 'qr' },
      ],
    });
  }
  console.log('[v0] Attendance logs created');

  // 8. Trainer Assignments & PT Sessions
  await prisma.trainerAssignment.create({ data: { trainerId: trainers[0].id, memberId: members[0].id, startDate: now } });
  await prisma.trainerAssignment.create({ data: { trainerId: trainers[1].id, memberId: members[1].id, startDate: now } });

  await prisma.pTSession.create({ 
    data: { 
      trainerId: trainers[0].id, 
      memberId: members[0].id, 
      sessionDate: new Date(now.getTime() - 2 * 24 * 60 * 60 * 1000), 
      durationMinutes: 60, 
      completed: true 
    } 
  });
  console.log('[v0] Trainer data created');

  // 9. Notification Logs
  await prisma.notificationLog.create({ 
    data: { 
      memberId: members[7].id, 
      type: 'membership_expiry', 
      message: 'Your membership expired 10 days ago.', 
      status: 'sent' 
    } 
  });

  console.log('[v0] Seed completed successfully!');
}

main()
  .catch((e) => {
    console.error('[v0] Seed error:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
