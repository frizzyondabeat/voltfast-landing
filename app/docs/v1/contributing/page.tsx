import type { Metadata } from 'next';

// Contributing is the same for every version; v1 shows the current page.
export { default } from '../../contributing/page';

export const metadata: Metadata = {
  title: 'Contributing (v1)',
  description:
    'Contribute to Voltfast: fork the repository, run the type check and tests with pnpm, and open a pull request.',
  alternates: { canonical: '/docs/contributing' },
};
