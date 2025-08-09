import PublicHeader from '@/components/public/header';
import PublicFooter from '@/components/public/footer';
import ChatButtons from '@/components/public/chat-buttons';
import PageTransition from '@/components/public/page-transition';
import { PublicThemeProvider } from '@/lib/theme';

export default function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <PublicThemeProvider>
      <div className="min-h-screen flex flex-col bg-white dark:bg-gray-900 transition-colors duration-200">
        <PublicHeader />
        <main className="flex-1">
          <PageTransition>
            {children}
          </PageTransition>
        </main>
        <PublicFooter />
        <ChatButtons />
      </div>
    </PublicThemeProvider>
  );
}
