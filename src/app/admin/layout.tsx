import { Providers } from '@/components/providers/Providers';

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-gray-50">
      <Providers>
        {children}
      </Providers>
    </div>
  );
}