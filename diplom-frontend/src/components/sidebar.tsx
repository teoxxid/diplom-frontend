import { useState } from 'react';
import { menu, type MenuItem } from '../data/menu';

interface SidebarProps {
  currentId: string;
  onNavigate: (id: string) => void;
  requestedSection: string | null;
}

interface TreeNodeProps {
  item: MenuItem;
  currentId: string;
  depth: number;
  onNavigate: (id: string) => void;
  requestedSection: string | null;
}

function containsId(item: MenuItem, id: string): boolean {
  return item.id === id || (item.children?.some((child) => containsId(child, id)) ?? false);
}

function TreeNode({ item, currentId, depth, onNavigate, requestedSection }: TreeNodeProps) {
  const hasChildren = Boolean(item.children?.length);
  const [expandedByUser, setExpandedByUser] = useState<boolean | null>(null);
  const expanded =
    expandedByUser ??
    (hasChildren && (containsId(item, currentId) || (depth === 0 && requestedSection === item.title)));

  function onClick() {
    if (item.id) onNavigate(item.id);
    if (hasChildren) setExpandedByUser((previous) => !(previous ?? expanded));
  }

  return (
    <div className={`tree-node ${depth === 0 ? 'tree-root' : ''}`}>
      <div className={`tree-row ${item.id === currentId ? 'active' : ''}`}>
        <button
          className="tree-link"
          type="button"
          onClick={onClick}
          aria-current={item.id === currentId ? 'page' : undefined}
          style={{ paddingLeft: depth > 0 ? '9px' : '12px' }}
        >
          <span className="tree-link-label">{item.title}</span>
        </button>
        {hasChildren ? (
          <button
            type="button"
            className="tree-toggle"
            onClick={() => setExpandedByUser((previous) => !(previous ?? expanded))}
            aria-label={`${expanded ? 'Свернуть' : 'Раскрыть'} раздел ${item.title}`}
            aria-expanded={expanded}
          >
            <span className={`chevron ${expanded ? 'expanded' : ''}`}>›</span>
          </button>
        ) : (
          <span className="tree-spacer" />
        )}
      </div>
      {hasChildren && expanded && (
        <div className="tree-children">
          {item.children?.map((child) => (
            <TreeNode
              key={`${child.title}-${child.id ?? 'group'}`}
              item={child}
              currentId={currentId}
              depth={depth + 1}
              onNavigate={onNavigate}
              requestedSection={requestedSection}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export function Sidebar({ currentId, onNavigate, requestedSection }: SidebarProps) {
  return (
    <aside className="sidebar">
      <div className="sidebar-heading">Навигация</div>
      <nav className="navigation" aria-label="Разделы веб-платформы">
        {menu.filter((item) => item.id !== 'login').map((item) => (
          <TreeNode
            key={item.title}
            item={item}
            currentId={currentId}
            onNavigate={onNavigate}
            requestedSection={requestedSection}
            depth={0}
          />
        ))}
      </nav>
      <button type="button" className="sidebar-login" onClick={() => onNavigate('login')}>Вход в систему <span aria-hidden="true">↗</span></button>
      <div className="sidebar-footer">
        <span className="sidebar-company">СДТУ АО «НТЭК»</span>
      </div>
    </aside>
  );
}
