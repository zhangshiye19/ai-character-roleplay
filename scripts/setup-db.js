const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

console.log('🚀 开始设置数据库...');

// 检查环境变量文件
const envPath = path.join(__dirname, '..', '.env.local');
if (!fs.existsSync(envPath)) {
  console.log(
    '❌ .env.local 文件不存在，请先复制 .env.example 并配置数据库连接'
  );
  process.exit(1);
}

try {
  // 生成 Prisma 客户端
  console.log('📦 生成 Prisma 客户端...');
  execSync('npm run db:generate', { stdio: 'inherit' });

  // 推送数据库架构
  console.log('🗄️ 推送数据库架构...');
  execSync('npm run db:push', { stdio: 'inherit' });

  // 运行种子数据
  console.log('🌱 运行种子数据...');
  execSync('npm run db:seed', { stdio: 'inherit' });

  console.log('✅ 数据库设置完成！');
  console.log('');
  console.log('📊 数据库包含以下示例数据:');
  console.log('- 6个角色 (哈利·波特、苏格拉底、爱因斯坦等)');
  console.log('- 1个演示用户');
  console.log('- 1个示例对话');
  console.log('');
  console.log('🎉 现在可以启动开发服务器: npm run dev');
} catch (error) {
  console.error('❌ 数据库设置失败:', error.message);
  console.log('');
  console.log('💡 请检查:');
  console.log('1. PostgreSQL 服务是否运行');
  console.log('2. .env.local 中的 DATABASE_URL 是否正确');
  console.log('3. 数据库是否存在且有访问权限');
  process.exit(1);
}
