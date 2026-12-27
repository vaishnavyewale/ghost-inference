import Link from "next/link";
import { ArrowUpRight, BookOpen, Code2, Tag } from "lucide-react";
import type { Study } from "./content";
export function Actions({
  project: p,
  detail = false,
}: {
  project: Study;
  detail?: boolean;
}) {
  return (
    <div className="actions">
      {!detail && (
        <Link className="btn" href={"/projects/" + p.slug}>
          <BookOpen />
          View Case Study
        </Link>
      )}
      <a className={detail ? "btn primary" : "text"} href={p.demo}>
        Live Demo
        <ArrowUpRight />
      </a>
      <a className="text" href={p.source}>
        <Code2 />
        Source Code
      </a>
      <a className="text" href={p.release}>
        <Tag />
        Official Release
      </a>
    </div>
  );
}
