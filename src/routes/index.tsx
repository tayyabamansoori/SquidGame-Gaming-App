import { createFileRoute } from '@tanstack/react-router';
import SquidApp from '@/components/squid/App';

export const Route = createFileRoute('/')({
  head: () => ({
    meta: [
      { title: 'Squid Game — Survival Experience' },
      { name: 'description', content: '456 strangers entered. Only one walked out alive. Now it is your turn.' },
    ],
  }),
  component: SquidApp,
});
