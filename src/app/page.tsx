import Link from 'next/link';
import {
  Button,
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  Container,
} from '@/components/ui';

export default function Home() {
  return (
    <Container className="py-12">
      <div className="text-center space-y-8">
        {/* 主标题 */}
        <div className="space-y-4">
          <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-6xl">
            AI 角色扮演
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            与历史人物、虚构角色进行智能对话，体验沉浸式的语音角色扮演
          </p>
        </div>

        {/* 功能特性 */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
          <Card>
            <CardHeader>
              <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">🎭</span>
              </div>
              <CardTitle className="text-center">丰富角色</CardTitle>
              <CardDescription className="text-center">
                与哈利·波特、苏格拉底、爱因斯坦等经典角色对话
              </CardDescription>
            </CardHeader>
          </Card>

          <Card>
            <CardHeader>
              <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">🎙️</span>
              </div>
              <CardTitle className="text-center">语音对话</CardTitle>
              <CardDescription className="text-center">
                支持语音识别和语音合成，真实的对话体验
              </CardDescription>
            </CardHeader>
          </Card>

          <Card>
            <CardHeader>
              <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">🤖</span>
              </div>
              <CardTitle className="text-center">AI 驱动</CardTitle>
              <CardDescription className="text-center">
                基于 GPT-4 的智能对话，保持角色一致性
              </CardDescription>
            </CardHeader>
          </Card>
        </div>

        {/* 行动按钮 */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center mt-12">
          <Link href="/characters">
            <Button size="lg" className="w-full sm:w-auto">
              开始对话
            </Button>
          </Link>
          <Link href="/ui-demo">
            <Button variant="outline" size="lg" className="w-full sm:w-auto">
              查看组件演示
            </Button>
          </Link>
        </div>

        {/* 状态信息 */}
        <div className="mt-16 p-6 bg-muted/50 rounded-lg">
          <h3 className="text-lg font-semibold mb-4">项目进度</h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm">
            <div className="flex items-center space-x-2">
              <span className="text-green-500">✅</span>
              <span>项目初始化完成</span>
            </div>
            <div className="flex items-center space-x-2">
              <span className="text-green-500">✅</span>
              <span>数据库设计完成</span>
            </div>
            <div className="flex items-center space-x-2">
              <span className="text-green-500">✅</span>
              <span>UI组件库完成</span>
            </div>
            <div className="flex items-center space-x-2">
              <span className="text-yellow-500">🔄</span>
              <span>用户认证开发中</span>
            </div>
            <div className="flex items-center space-x-2">
              <span className="text-gray-400">⏳</span>
              <span>角色管理待开发</span>
            </div>
            <div className="flex items-center space-x-2">
              <span className="text-gray-400">⏳</span>
              <span>语音功能待开发</span>
            </div>
          </div>
        </div>
      </div>
    </Container>
  );
}
