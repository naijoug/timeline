import { useState, type ReactNode } from 'react';
import { Columns2, Link2, List } from 'lucide-react';
import type { ExplorerEvent, TimelineDefinition } from '../../core/types';
import '../../styles/comparison.css';

export function ReadingMode({ compare, onChange, query }: {
  compare: boolean;
  onChange: (compare: boolean) => void;
  query: string;
}) {
  const [message, setMessage] = useState({ query: '', text: '' });
  async function copy() {
    try {
      const year = location.hash.startsWith('#year-') ? location.hash : '';
      await navigator.clipboard.writeText(location.origin + location.pathname + query + year);
      setMessage({ query, text: '链接已复制' });
    } catch {
      setMessage({ query, text: '请复制浏览器地址栏中的链接' });
    }
  }
  return <div className="reading-mode">
    <div role="group" aria-label="阅读模式">
      <button aria-pressed={!compare} onClick={() => onChange(false)}><List size={16}/>合并阅读</button>
      <button aria-pressed={compare} onClick={() => onChange(true)}><Columns2 size={16}/>同年对读</button>
    </div>
    <button onClick={copy}><Link2 size={16}/>复制链接</button>
    <span role="status">{message.query === query && message.text}</span>
  </div>;
}

export function ComparisonYear({ shared, sides, renderEvent }: {
  shared: ExplorerEvent[];
  sides: { line: TimelineDefinition; hasYear: boolean; events: ExplorerEvent[] }[];
  renderEvent: (event: ExplorerEvent) => ReactNode;
}) {
  return <div className="comparison-grid">
    {shared.length > 0 && <div className="comparison-shared">
      <h3>两线共有</h3>
      <ol>{shared.map(renderEvent)}</ol>
    </div>}
    {sides.some(side => side.events.length) && sides.map(({ line, events, hasYear }) =>
      <div className="comparison-column" key={line.id} data-line={line.id}>
        <h3>{line.title}</h3>
        {events.length ? <ol>{events.map(renderEvent)}</ol> :
          <p>{shared.length ? '本年仅显示共有节点' : hasYear ? '当前筛选下无匹配' : '本年未收录'}</p>}
      </div>
    )}
  </div>;
}
