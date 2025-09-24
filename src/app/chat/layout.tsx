import { Layout } from '@/components/ui';

export default function ChatLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <Layout>{children}</Layout>;
}
