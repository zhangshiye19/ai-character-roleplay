import { prisma } from './prisma';

export async function testDatabaseConnection(): Promise<boolean> {
  try {
    await prisma.$connect();
    console.log('✅ 数据库连接成功');
    return true;
  } catch (error) {
    console.error('❌ 数据库连接失败:', error);
    return false;
  } finally {
    await prisma.$disconnect();
  }
}

export async function getDatabaseInfo() {
  try {
    const userCount = await prisma.user.count();
    const characterCount = await prisma.character.count();
    const conversationCount = await prisma.conversation.count();
    const messageCount = await prisma.message.count();

    return {
      users: userCount,
      characters: characterCount,
      conversations: conversationCount,
      messages: messageCount,
    };
  } catch (error) {
    console.error('获取数据库信息失败:', error);
    return null;
  }
}
