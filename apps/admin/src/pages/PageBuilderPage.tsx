import { useEffect, useState } from 'react';
import { cmsApi, recordsApi } from '../services/api';
import './pages.css';

type Section = {
  type: string;
  sortOrder: number;
  visible: boolean;
  config: Record<string, unknown>;
};

const BLOCK_TYPES = [
  'hero',
  'rich_text',
  'image_text',
  'gallery',
  'destination_grid',
  'package_grid',
  'testimonials',
  'faqs',
  'cta',
  'stats',
];

export function PageBuilderPage() {
  const [pages, setPages] = useState<Array<{ id: string; title: string; status: string }>>([]);
  const [pageId, setPageId] = useState('');
  const [sections, setSections] = useState<Section[]>([]);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    recordsApi.list('pages', { pageSize: 50 }).then((res) => {
      setPages(res.data.data);
      if (res.data.data[0]) setPageId(res.data.data[0].id);
    });
  }, []);

  useEffect(() => {
    if (!pageId) return;
    cmsApi.preview(pageId).then((res) => {
      setSections(
        (res.data.sections || []).map((s: any, i: number) => ({
          type: s.type,
          sortOrder: s.sortOrder ?? i,
          visible: s.visible ?? true,
          config: s.config || {},
        })),
      );
    });
  }, [pageId]);

  function addBlock(type: string) {
    setSections((s) => [
      ...s,
      { type, sortOrder: s.length, visible: true, config: { title: `${type} block` } },
    ]);
  }

  function move(index: number, dir: -1 | 1) {
    setSections((list) => {
      const next = [...list];
      const j = index + dir;
      if (j < 0 || j >= next.length) return list;
      [next[index], next[j]] = [next[j], next[index]];
      return next.map((s, i) => ({ ...s, sortOrder: i }));
    });
  }

  async function save() {
    setError('');
    setMessage('');
    try {
      await cmsApi.saveSections(pageId, sections);
      setMessage('Sections saved');
    } catch {
      setError('Save failed');
    }
  }

  async function publish() {
    setError('');
    try {
      await cmsApi.publish(pageId);
      setMessage('Published — public API serves published status only');
    } catch {
      setError('Publish failed (need cms.publish)');
    }
  }

  async function unpublish() {
    try {
      await cmsApi.unpublish(pageId);
      setMessage('Unpublished');
    } catch {
      setError('Unpublish failed');
    }
  }

  return (
    <div className="page">
      <header className="page__header">
        <div>
          <p className="breadcrumb">CMS / Page Builder</p>
          <h1>Page Builder</h1>
          <p className="page__sub">
            Controlled block schema — no free HTML/JS injection.
          </p>
        </div>
        <div className="toolbar">
          <select value={pageId} onChange={(e) => setPageId(e.target.value)}>
            {pages.map((p) => (
              <option key={p.id} value={p.id}>
                {p.title} ({p.status})
              </option>
            ))}
          </select>
          <button type="button" onClick={() => void save()}>
            Save sections
          </button>
          <button type="button" onClick={() => void publish()}>
            Publish
          </button>
          <button type="button" className="secondary" onClick={() => void unpublish()}>
            Unpublish
          </button>
        </div>
      </header>

      {!pages.length ? (
        <p className="state">Create a CMS page first under Website Pages.</p>
      ) : null}

      <div className="builder">
        <aside className="panel">
          <h2>Blocks</h2>
          {BLOCK_TYPES.map((t) => (
            <button key={t} type="button" className="block-btn" onClick={() => addBlock(t)}>
              + {t}
            </button>
          ))}
        </aside>
        <div className="builder__canvas">
          {sections.map((s, i) => (
            <article key={`${s.type}-${i}`} className="panel">
              <div className="toolbar">
                <strong>{s.type}</strong>
                <button type="button" className="linkish" onClick={() => move(i, -1)}>
                  Up
                </button>
                <button type="button" className="linkish" onClick={() => move(i, 1)}>
                  Down
                </button>
                <button
                  type="button"
                  className="linkish"
                  onClick={() => setSections((list) => list.filter((_, idx) => idx !== i))}
                >
                  Remove
                </button>
              </div>
              <label>
                Title / text
                <input
                  value={String(s.config.title || s.config.text || '')}
                  onChange={(e) =>
                    setSections((list) =>
                      list.map((row, idx) =>
                        idx === i
                          ? { ...row, config: { ...row.config, title: e.target.value, text: e.target.value } }
                          : row,
                      ),
                    )
                  }
                />
              </label>
            </article>
          ))}
        </div>
      </div>
      {message ? <p className="state">{message}</p> : null}
      {error ? <p className="form-error">{error}</p> : null}
    </div>
  );
}
