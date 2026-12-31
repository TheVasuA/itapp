import DocHeader from "./DocHeader";
import ContentsSidebar, { ContentsToggle } from "./ContentsSidebar";

/* Layout for every cheat sheet route: the contents sidebar, the dark page
   header, then the content. The contents toggle button floats at the top of
   the main column so visitors can show/hide the "On this page" panel. */

export default function DocsShell({
  eyebrow,
  title,
  copy,
  current,
  hideTitle,
  children,
}: {
  eyebrow: string;
  title: string;
  copy: string;
  /** href of this route, so its chip in the doc header is highlighted. */
  current: string;
  /** Visually hide the page h1 (still present for screen readers / SEO). */
  hideTitle?: boolean;
  children: React.ReactNode;
}) {
  return (
    <>
      <ContentsSidebar />
      <main className="dc-doc">
        <div className="dc-doc-toolbar">
          <ContentsToggle />
        </div>
        <DocHeader
          eyebrow={eyebrow}
          title={title}
          copy={copy}
          current={current}
          hideTitle={hideTitle}
        />
        {children}
      </main>
    </>
  );
}
