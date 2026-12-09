import type { ReactNode } from 'react';
import { Header } from './Header';
import { type PageId } from './navigation';

interface Props {
    children: ReactNode
    activePage: PageId
    navigateTo: (page: PageId) => void
}

export const Frame = ({ children, activePage, navigateTo }: Props) => {
  return (
    <div className="h-dvh flex flex-col">
      <Header activePage={activePage} navigateTo={navigateTo} />
      <main className="flex-1 min-h-0 overflow-y-auto">
        {children}
      </main>
    </div>
  );
}

export default Frame;