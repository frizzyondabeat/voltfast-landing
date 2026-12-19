import { DocsMobileNav } from 'components/docs/docs-mobile-nav';
import { DocsToc } from 'components/docs/docs-toc';
import { DocsSidebar } from 'components/docs/scroll-spy';
import { SearchModal } from 'components/docs/search-modal';
import { MainLayout } from 'components/layout/main-layout';
import { versionLabels } from 'lib/docs-versions';
import { getBetaVersion, getLatestVersion } from 'lib/utils';
import { ReactNode } from 'react';

export default async function DocsLayout({
  children,
}: {
  children: ReactNode;
}) {
  const [version, beta] = await Promise.all([
    getLatestVersion(),
    getBetaVersion(),
  ]);
  const labels = versionLabels(version, beta);

  return (
    <MainLayout stickyNav>
      <SearchModal />
      {/* Mobile-only horizontal doc nav — sticks below the navbar */}
      <DocsMobileNav labels={labels} />
      <div className="relative flex w-full max-w-[1440px] flex-1 items-start">
        {/* Left Sidebar — path-based navigation, desktop only */}
        <DocsSidebar labels={labels} />

        {/* Main Content Area */}
        <div className="max-w-[1024px] min-w-0 flex-1 px-[20px] py-[32px] sm:px-[32px] md:px-[80px] md:py-[48px]">
          {children}
        </div>

        {/* Right Sidebar — per-page TOC, self-managed via usePathname */}
        <DocsToc version={version} />
      </div>
    </MainLayout>
  );
}
