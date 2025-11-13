"use client";
import { useMemo, useState } from 'react';

type AtlasNode = {
  id: string;
  title: string;
  description?: string;
  children?: AtlasNode[];
};

const SAMPLE_ATLAS: AtlasNode = {
  id: 'root',
  title: 'Knowledge Atlas',
  description: 'A simple graph of topics to explore',
  children: [
    {
      id: 'ai',
      title: 'AI',
      description: 'Artificial Intelligence topics',
      children: [
        { id: 'nlp', title: 'NLP', description: 'Language models and text' },
        { id: 'cv', title: 'Computer Vision', description: 'Images and video' },
        { id: 'rl', title: 'Reinforcement Learning', description: 'Agents and policies' }
      ]
    },
    {
      id: 'web',
      title: 'Web',
      description: 'Web technologies',
      children: [
        { id: 'react', title: 'React', description: 'UI library' },
        { id: 'next', title: 'Next.js', description: 'React framework' },
        { id: 'css', title: 'CSS', description: 'Styling the web' }
      ]
    },
    {
      id: 'data',
      title: 'Data',
      description: 'Data engineering and analysis',
      children: [
        { id: 'sql', title: 'SQL', description: 'Relational databases' },
        { id: 'etl', title: 'ETL', description: 'Pipelines and orchestration' },
        { id: 'viz', title: 'Viz', description: 'Visualization techniques' }
      ]
    }
  ]
};

function NodeView({ node, depth, onSelect, expanded, setExpanded }: {
  node: AtlasNode;
  depth: number;
  onSelect: (n: AtlasNode) => void;
  expanded: Set<string>;
  setExpanded: (next: Set<string>) => void;
}) {
  const isOpen = expanded.has(node.id);
  const hasChildren = (node.children?.length ?? 0) > 0;

  const toggle = () => {
    const next = new Set(expanded);
    if (isOpen) next.delete(node.id); else next.add(node.id);
    setExpanded(next);
  };

  return (
    <div className="node" style={{ marginLeft: depth * 16 }}>
      <div className="node-row">
        {hasChildren && (
          <button className="toggle" onClick={toggle} aria-label={isOpen ? 'Collapse' : 'Expand'}>
            {isOpen ? '?' : '+'}
          </button>
        )}
        <button className="node-title" onClick={() => onSelect(node)}>
          {node.title}
        </button>
      </div>
      {isOpen && hasChildren && (
        <div className="children">
          {node.children!.map((c) => (
            <NodeView
              key={c.id}
              node={c}
              depth={depth + 1}
              onSelect={onSelect}
              expanded={expanded}
              setExpanded={setExpanded}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default function Page() {
  const [expanded, setExpanded] = useState<Set<string>>(new Set(['root', 'ai', 'web', 'data']));
  const [selected, setSelected] = useState<AtlasNode | null>(null);
  const atlas = useMemo(() => SAMPLE_ATLAS, []);

  return (
    <div className="grid">
      <section>
        <h2>Atlas</h2>
        <div className="tree">
          <NodeView
            node={atlas}
            depth={0}
            onSelect={setSelected}
            expanded={expanded}
            setExpanded={setExpanded}
          />
        </div>
      </section>
      <aside>
        <h2>Details</h2>
        {selected ? (
          <div className="card">
            <h3>{selected.title}</h3>
            <p>{selected.description ?? 'No description available.'}</p>
            {selected.children && selected.children.length > 0 && (
              <div>
                <h4>Children</h4>
                <ul>
                  {selected.children.map((c) => (
                    <li key={c.id}>{c.title}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        ) : (
          <p>Select a node to see details.</p>
        )}
        <div className="card muted">
          <p>
            API health: <a href="/api/ping" target="_blank" rel="noreferrer">/api/ping</a>
          </p>
        </div>
      </aside>
    </div>
  );
}
