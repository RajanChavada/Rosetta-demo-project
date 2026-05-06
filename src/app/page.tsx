import Dashboard from '@/components/Dashboard';
import Profile from '@/components/Profile';

export default function Home() {
  return (
    <div className="flex flex-col gap-12 py-12">
      <section>
        <Dashboard />
      </section>
      <section className="border-t border-zinc-900 pt-12">
        <Profile />
      </section>
      
      <footer className="text-center py-12 text-zinc-600 text-xs font-mono uppercase tracking-[0.3em]">
        Rosetta Demo Environment • Secure Node
      </footer>
    </div>
  );
}
