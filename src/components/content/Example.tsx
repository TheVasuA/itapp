// Example: the optional worked example rendered last in a ConceptBlock.
// Re-uses CodeBlock (same dark surface + copy affordance) with an "Example"
// header label.

import CodeBlock from './CodeBlock';

export default function Example({
  code,
  lang,
  blockId,
}: {
  code: string;
  lang?: string;
  blockId?: string;
}) {
  return (
    <div className="my-5">
      <CodeBlock
        code={code}
        lang={lang}
        blockId={blockId}
        title={lang ? `Example · ${lang}` : 'Example'}
      />
    </div>
  );
}
