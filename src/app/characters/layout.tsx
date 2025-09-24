import { Layout } from '@/components/ui';

export default function CharactersLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <Layout>{children}</Layout>;
}
