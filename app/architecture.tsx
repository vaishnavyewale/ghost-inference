"use client";
import { useState } from "react";
import type { Study } from "./content";
import { ArrowRight } from "lucide-react";
export function Architecture({ data }: { data: Study["architecture"] }) {
  const [node, select] = useState(data.flows[0][0]);
  return (
    <div className="diagram">
      <div>
        {data.flows.map((flow, i) => (
          <div key={i} className="flow">
            {flow.map((name, j) => (
              <span key={name}>
                {j > 0 && (
                  <>
                    <ArrowRight />
                    <span className="sr-only">to</span>
                  </>
                )}
                <button
                  aria-pressed={node === name}
                  onClick={() => select(name)}
                >
                  {name}
                </button>
              </span>
            ))}
          </div>
        ))}
      </div>
      <aside aria-live="polite">
        <h3>{node}</h3>
        <p>{data.nodes[node]}</p>
      </aside>
      <noscript>
        {Object.entries(data.nodes).map(([n, v]) => (
          <p key={n}>
            <strong>{n}</strong> {v}
          </p>
        ))}
      </noscript>
    </div>
  );
}
