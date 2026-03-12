import type {ReactNode} from 'react';
import { Header } from '../../shared/components/ui/Header';


interface Props {
  children: ReactNode;
}

export const MainLayout = ({ children }: Props) => {
  return (
    <div className="min-h-screen bg-page-bg text-slate-50">
      
      <Header/>

      {/* CONTENT */}
      <main className="pt-24 ">
        <div className=" px-4 md:px-6 lg:px-8">{children}</div>
      </main>
    </div>
  );
};