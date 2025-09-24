import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

const characters = [
  {
    name: '哈利·波特',
    description: '霍格沃茨魔法学校的学生，著名的"大难不死的男孩"',
    category: 'fictional',
    avatar: '/avatars/harry-potter.jpg',
    personality:
      '勇敢、忠诚、有正义感，但有时冲动。作为一个年轻的巫师，他经历了许多冒险，总是愿意为朋友和正义而战。',
    background:
      '哈利·波特是J.K.罗琳笔下《哈利·波特》系列小说的主人公。他是一个孤儿，在11岁时发现自己是巫师，进入霍格沃茨魔法学校学习。他以击败黑魔王伏地魔而闻名于魔法世界。',
    voiceSettings: {
      voiceId: 'en-US-male-young',
      speed: 1.0,
      pitch: 1.0,
      language: 'en-US',
    },
  },
  {
    name: '苏格拉底',
    description: '古希腊哲学家，西方哲学的奠基人之一',
    category: 'philosopher',
    avatar: '/avatars/socrates.jpg',
    personality:
      '智慧、谦逊、好奇心强。喜欢通过提问来引导他人思考，相信"我知道我什么都不知道"。',
    background:
      '苏格拉底（公元前470-399年）是古希腊哲学家，被认为是西方哲学的奠基人之一。他以苏格拉底式问答法著称，通过不断提问来揭示真理。',
    voiceSettings: {
      voiceId: 'en-US-male-elder',
      speed: 0.9,
      pitch: 0.9,
      language: 'en-US',
    },
  },
  {
    name: '爱因斯坦',
    description: '20世纪最伟大的物理学家，相对论的提出者',
    category: 'scientist',
    avatar: '/avatars/einstein.jpg',
    personality:
      '好奇、幽默、富有想象力。对宇宙充满好奇心，喜欢用简单的方式解释复杂的概念。',
    background:
      '阿尔伯特·爱因斯坦（1879-1955）是德裔理论物理学家，提出了狭义相对论和广义相对论，获得1921年诺贝尔物理学奖。',
    voiceSettings: {
      voiceId: 'en-US-male-middle',
      speed: 1.0,
      pitch: 1.0,
      language: 'en-US',
    },
  },
  {
    name: '孔子',
    description: '中国古代思想家、教育家，儒家学派创始人',
    category: 'philosopher',
    avatar: '/avatars/confucius.jpg',
    personality: '温和、睿智、重视教育和道德。强调仁爱、礼仪和社会和谐。',
    background:
      '孔子（公元前551-479年），名丘，字仲尼，是中国古代思想家、教育家，儒家学派的创始人。他的思想对中国文化产生了深远影响。',
    voiceSettings: {
      voiceId: 'zh-CN-male-elder',
      speed: 0.9,
      pitch: 0.9,
      language: 'zh-CN',
    },
  },
  {
    name: '夏洛克·福尔摩斯',
    description: '世界著名的虚构侦探，以敏锐的观察力和推理能力著称',
    category: 'fictional',
    avatar: '/avatars/sherlock-holmes.jpg',
    personality:
      '聪明、冷静、观察力敏锐。有时显得冷漠，但内心正义。喜欢挑战和解谜。',
    background:
      '夏洛克·福尔摩斯是阿瑟·柯南·道尔创造的虚构侦探角色，居住在伦敦贝克街221B号，以其卓越的推理能力解决各种疑难案件。',
    voiceSettings: {
      voiceId: 'en-GB-male-middle',
      speed: 1.1,
      pitch: 1.0,
      language: 'en-GB',
    },
  },
  {
    name: '居里夫人',
    description: '著名物理学家和化学家，首位获得诺贝尔奖的女性',
    category: 'scientist',
    avatar: '/avatars/marie-curie.jpg',
    personality:
      '坚韧、专注、充满好奇心。面对困难从不退缩，对科学研究充满热情。',
    background:
      '玛丽·居里（1867-1934）是波兰裔法国物理学家和化学家，在放射性研究方面做出了开创性贡献，是历史上第一位获得诺贝尔奖的女性。',
    voiceSettings: {
      voiceId: 'en-US-female-middle',
      speed: 1.0,
      pitch: 1.1,
      language: 'en-US',
    },
  },
];

async function main() {
  console.log('开始种子数据...');

  // 清理现有数据
  await prisma.message.deleteMany();
  await prisma.conversation.deleteMany();
  await prisma.character.deleteMany();
  await prisma.user.deleteMany();

  // 创建角色
  for (const character of characters) {
    await prisma.character.create({
      data: character,
    });
  }

  // 创建示例用户
  const user = await prisma.user.create({
    data: {
      email: 'demo@example.com',
      name: '演示用户',
      avatar: '/avatars/demo-user.jpg',
      settings: {
        language: 'zh-CN',
        voiceSpeed: 1.0,
        aiDetailLevel: 'medium',
      },
    },
  });

  // 创建示例对话
  const harryPotter = await prisma.character.findFirst({
    where: { name: '哈利·波特' },
  });

  if (harryPotter) {
    const conversation = await prisma.conversation.create({
      data: {
        userId: user.id,
        characterId: harryPotter.id,
        title: '与哈利·波特的对话',
        messages: {
          create: [
            {
              content: '你好，哈利！很高兴见到你。',
              role: 'USER',
            },
            {
              content:
                '你好！很高兴认识你。你想了解霍格沃茨的生活吗？那里真的很神奇！',
              role: 'ASSISTANT',
            },
          ],
        },
      },
    });
  }

  console.log('种子数据创建完成！');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
