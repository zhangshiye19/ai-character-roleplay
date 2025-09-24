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

// 临时的静态数据，用于演示
const mockCharacters = [
  {
    id: '1',
    name: '哈利·波特',
    description: '霍格沃茨魔法学校的学生，著名的"大难不死的男孩"',
    category: 'fictional',
    avatar: '/avatars/harry-potter.jpg',
  },
  {
    id: '2',
    name: '苏格拉底',
    description: '古希腊哲学家，西方哲学的奠基人之一',
    category: 'philosopher',
    avatar: '/avatars/socrates.jpg',
  },
  {
    id: '3',
    name: '爱因斯坦',
    description: '20世纪最伟大的物理学家，相对论的提出者',
    category: 'scientist',
    avatar: '/avatars/einstein.jpg',
  },
];

export default function CharactersPage() {
  const characters = mockCharacters;

  return (
    <PageLayout title="角色列表" description="选择一个角色开始对话">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {characters.map((character) => (
          <Card
            key={character.id}
            className="hover:shadow-lg transition-shadow"
          >
            <CardHeader>
              <div className="flex items-center space-x-4">
                <div className="h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center overflow-hidden">
                  {character.avatar ? (
                    <Image
                      src={character.avatar}
                      alt={character.name}
                      width={64}
                      height={64}
                      className="h-16 w-16 rounded-full object-cover"
                    />
                  ) : (
                    <span className="text-2xl font-bold text-primary">
                      {character.name.charAt(0)}
                    </span>
                  )}
                </div>
                <div className="flex-1">
                  <CardTitle className="text-lg">{character.name}</CardTitle>
                  <p className="text-sm text-muted-foreground capitalize">
                    {character.category}
                  </p>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <CardDescription className="line-clamp-3">
                {character.description}
              </CardDescription>
              <div className="flex justify-between items-center">
                <Link href={`/characters/${character.id}`}>
                  <Button variant="outline" size="sm">
                    查看详情
                  </Button>
                </Link>
                <Link href={`/chat?character=${character.id}`}>
                  <Button size="sm">开始对话</Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {characters.length === 0 && (
        <div className="text-center py-12">
          <p className="text-muted-foreground mb-4">
            暂无角色数据，请先运行数据库种子文件
          </p>
          <code className="bg-muted px-3 py-1 rounded text-sm">
            npm run db:seed
          </code>
        </div>
      )}
    </PageLayout>
  );
}
