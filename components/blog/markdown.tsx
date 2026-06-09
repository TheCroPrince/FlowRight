import type { ComponentPropsWithoutRef } from "react";
import Markdown from "react-markdown";
import remarkGfm from "remark-gfm";

const components = {
  h2: (props: ComponentPropsWithoutRef<"h2">) => (
    <h2 className="mt-12 font-display text-3xl font-black leading-tight text-flow-navy" {...props} />
  ),
  h3: (props: ComponentPropsWithoutRef<"h3">) => (
    <h3 className="mt-8 text-xl font-black text-flow-navy" {...props} />
  ),
  p: (props: ComponentPropsWithoutRef<"p">) => (
    <p className="mt-4 leading-8 text-slate-700" {...props} />
  ),
  ul: (props: ComponentPropsWithoutRef<"ul">) => (
    <ul className="mt-4 list-disc space-y-2 pl-6 leading-8 text-slate-700 marker:text-flow-blue" {...props} />
  ),
  ol: (props: ComponentPropsWithoutRef<"ol">) => (
    <ol className="mt-4 list-decimal space-y-2 pl-6 leading-8 text-slate-700 marker:font-black marker:text-flow-blue" {...props} />
  ),
  li: (props: ComponentPropsWithoutRef<"li">) => <li className="pl-1" {...props} />,
  strong: (props: ComponentPropsWithoutRef<"strong">) => (
    <strong className="font-black text-flow-navy" {...props} />
  ),
  a: (props: ComponentPropsWithoutRef<"a">) => (
    <a className="font-bold text-flow-blue underline decoration-flow-cyan underline-offset-2 hover:text-flow-navy" {...props} />
  ),
  table: (props: ComponentPropsWithoutRef<"table">) => (
    <div className="mt-6 overflow-x-auto rounded-lg border border-slate-200">
      <table className="w-full border-collapse text-left text-sm" {...props} />
    </div>
  ),
  thead: (props: ComponentPropsWithoutRef<"thead">) => <thead className="bg-flow-navy text-white" {...props} />,
  th: (props: ComponentPropsWithoutRef<"th">) => (
    <th className="px-4 py-3 font-black uppercase tracking-wide" {...props} />
  ),
  td: (props: ComponentPropsWithoutRef<"td">) => (
    <td className="border-t border-slate-200 px-4 py-3 align-top text-slate-700" {...props} />
  ),
  tr: (props: ComponentPropsWithoutRef<"tr">) => <tr className="even:bg-flow-cloud" {...props} />
};

export function ArticleBody({ children }: { children: string }) {
  return (
    <div className="text-lg">
      <Markdown remarkPlugins={[remarkGfm]} components={components}>
        {children}
      </Markdown>
    </div>
  );
}
