import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  Button,
  PageLayout,
} from '@/components/ui';
import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';

// 临时的静态数据
const mockCharacters = {
  '1': {
    id: '1',
    name: '哈利·波特',
    description: '霍格沃茨魔法学校的学生，著名的"大难不死的男孩"',
    category: 'fictional',
    avatar: '/avatars/harry-potter.jpg',
    personality:
      '勇敢、忠诚、有正义感，但有时冲动。作为一个年轻的巫师，他经历了许多冒险，总是愿意为朋友和正义而战。',
    background:
      '哈利·波特是J.K.罗琳笔下《哈利·波特》系列小说的主人公。他是一个孤儿，在11岁时发现自己是巫师，进入霍格沃茨魔法学校学习。',
    voiceSettings: {
      voiceId: 'en-US-male-young',
      speed: 1.0,
      pitch: 1.0,
      language: 'en-US',
    },
  },
  '2': {
    id: '2',
    name: '苏格拉底',
    description: '古希腊哲学家，西方哲学的奠基人之一',
    category: 'philosopher',
    avatar: '/avatars/socrates.jpg',
    personality:
      '智慧、谦逊、好奇心强。喜欢通过提问来引导他人思考，相信"我知道我什么都不知道"。',
    background:
      '苏格拉底（公元前470-399年）是古希腊哲学家，被认为是西方哲学的奠基人之一。他以苏格拉底式问答法著称。',
    voiceSettings: {
      voiceId: 'en-US-male-elder',
      speed: 0.9,
      pitch: 0.9,
      language: 'en-US',
    },
  },
  '3': {
    id: '3',
    name: '爱因斯坦',
    description: '20世纪最伟大的物理学家，相对论的提出者',
    category: 'scientist',
    avatar: '/avatars/einstein.jpg',
    personality:
      '好奇、幽默、富有想象力。对宇宙充满好奇心，喜欢用简单的方式解释复杂的概念。',
    background:
      '阿尔伯特·爱因斯坦（1879-1955）是德裔理论物理学家，提出了狭义相对论和广义相对论。',
    voiceSettings: {
      voiceId: 'en-US-male-middle',
      speed: 1.0,
      pitch: 1.0,
      language: 'en-US',
    },
  },
};

interface CharacterDetailPageProps {
  params: {
    id: string;
  };
}

export default function CharacterDetailPage({
  params,
}: CharacterDetailPageProps) {
  const character = mockCharacters[params.id as keyof typeof mockCharacters];

  if (!character) {
    notFound();
  }

  const voiceSettings = character.voiceSettings as {
    language?: string;
    speed?: number;
    pitch?: number;
  };

  return (
    <PageLayout title={character.name} description={character.description}>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* 角色信息卡片 */}
        <div className="lg:col-span-1">
          <Card>
            <CardHeader>
              <div className="flex flex-col items-center space-y-4">
                <div className="h-32 w-32 rounded-full bg-primary/10 flex items-center justify-center overflow-hidden">
                  {character.avatar ? (
                    <Image
                      src={character.avatar}
                      alt={character.name}
                      width={128}
                      height={128}
                      className="h-32 w-32 rounded-full object-cover"
                    />
                  ) : (
                    <span className="text-4xl font-bold text-primary">
                      {character.name.charAt(0)}
                    </span>
                  )}
                </div>
                <div className="text-center">
                  <CardTitle className="text-2xl">{character.name}</CardTitle>
                  <p className="text-muted-foreground capitalize mt-1">
                    {character.category}
                  </p>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <h4 className="font-medium mb-2">语音设置</h4>
                <div className="text-sm text-muted-foreground space-y-1">
                  <p>语言: {voiceSettings?.language || 'zh-CN'}</p>
                  <p>语速: {voiceSettings?.speed || 1.0}x</p>
                  <p>音调: {voiceSettings?.pitch || 1.0}</p>
                </div>
              </div>
              <Link href={`/chat?character=${character.id}`} className="block">
                <Button className="w-full" size="lg">
                  开始对话
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>

        {/* 详细信息 */}
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>角色描述</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription className="text-base leading-relaxed">
                {character.description}
              </CardDescription>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>背景介绍</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground leading-relaxed">
                {character.background}
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>性格特征</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground leading-relaxed">
                {character.personality}
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </PageLayout>
  );
}
