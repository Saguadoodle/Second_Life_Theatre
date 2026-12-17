import { type FormEvent, useCallback, useEffect, useState } from 'react';
import {
  Check,
  Cloud,
  Heart,
  Lock,
  Pencil,
  RefreshCw,
  Send,
  ShieldCheck,
  Sparkles,
  Trash2,
  Unlock,
  X,
} from 'lucide-react';
import { wishlistStore } from '../services/wishlistStore';
import type { WishlistEntry } from '../types/playbill';

interface WishlistSectionProps {
  showSlug: string;
}

const ADMIN_SESSION_KEY = 'fourseasons.secondlife.adminToken';

export function WishlistSection({ showSlug }: WishlistSectionProps) {
  const [entries, setEntries] = useState<WishlistEntry[]>([]);
  const [mode, setMode] = useState<'local-preview' | 'remote'>('local-preview');
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  // All form inputs start strictly empty (placeholders guide input).
  const [songTitle, setSongTitle] = useState('');
  const [artist, setArtist] = useState('');
  const [note, setNote] = useState('');
  const [authorId, setAuthorId] = useState('');
  const [authorSignature, setAuthorSignature] = useState('');
  const [feedback, setFeedback] = useState<string | null>(null);

  // Admin state
  const [adminOpen, setAdminOpen] = useState(false);
  const [adminInput, setAdminInput] = useState('');
  const [adminToken, setAdminToken] = useState<string>(() => {
    try {
      return window.sessionStorage.getItem(ADMIN_SESSION_KEY) || '';
    } catch {
      return '';
    }
  });
  const [adminUnlocked, setAdminUnlocked] = useState(false);
  const [adminMsg, setAdminMsg] = useState<string | null>(null);

  // Inline edit state for admin
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editTitle, setEditTitle] = useState('');
  const [editArtist, setEditArtist] = useState('');
  const [editNote, setEditNote] = useState('');

  const loadList = useCallback(async () => {
    setLoading(true);
    try {
      const result = await wishlistStore.list(showSlug);
      setEntries(result.entries);
      setMode(result.mode);
    } finally {
      setLoading(false);
    }
  }, [showSlug]);

  useEffect(() => {
    void loadList();
  }, [loadList]);

  useEffect(() => {
    if (!adminToken) return;
    let active = true;
    void wishlistStore.verifyAdmin(adminToken).then((res) => {
      if (!active) return;
      if (res.ok) {
        setAdminUnlocked(true);
      } else {
        setAdminUnlocked(false);
      }
    });
    return () => {
      active = false;
    };
  }, [adminToken]);

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    if (!songTitle.trim()) {
      setFeedback('请先填写你想在下次展演听到的音乐剧或曲目名称。');
      return;
    }

    setSubmitting(true);
    setFeedback(null);
    try {
      const result = await wishlistStore.add(showSlug, {
        songTitle: songTitle.trim(),
        artist: artist.trim() || '音乐剧原声',
        note: note.trim() || undefined,
        authorId: authorId.trim() || undefined,
        authorSignature: authorSignature.trim() || undefined,
      });
      setEntries(result.entries);
      setMode(result.mode);
      setSongTitle('');
      setArtist('');
      setNote('');
      setFeedback('已投递进剧团返场心愿单！');
    } catch (err) {
      setFeedback(err instanceof Error ? err.message : '提交失败，请稍后重试。');
    } finally {
      setSubmitting(false);
    }
  };

  const handleVote = async (id: string) => {
    try {
      const result = await wishlistStore.toggleVote(showSlug, id);
      setEntries(result.entries);
      setMode(result.mode);
    } catch (err) {
      setFeedback(err instanceof Error ? err.message : '投票失败，请稍后重试。');
    }
  };

  const handleAdminUnlock = async (event: FormEvent) => {
    event.preventDefault();
    if (!adminInput.trim()) return;
    setAdminMsg(null);
    const res = await wishlistStore.verifyAdmin(adminInput.trim());
    if (res.ok) {
      const token = adminInput.trim();
      setAdminToken(token);
      setAdminUnlocked(true);
      setAdminInput('');
      setAdminMsg('管理员模式已解锁，可编辑或删除云端心愿单条目。');
      try {
        window.sessionStorage.setItem(ADMIN_SESSION_KEY, token);
      } catch {
        // Ignore storage errors
      }
    } else {
      setAdminMsg(res.error || '管理员口令不正确。');
    }
  };

  const handleAdminLock = () => {
    setAdminToken('');
    setAdminUnlocked(false);
    setEditingId(null);
    setAdminMsg(null);
    try {
      window.sessionStorage.removeItem(ADMIN_SESSION_KEY);
    } catch {
      // Ignore storage errors
    }
  };

  const startEdit = (item: WishlistEntry) => {
    setEditingId(item.id);
    setEditTitle(item.songTitle);
    setEditArtist(item.artist);
    setEditNote(item.note || '');
  };

  const saveEdit = async (id: string) => {
    if (!editTitle.trim()) return;
    try {
      const res = await wishlistStore.adminUpdate(showSlug, adminToken, {
        id,
        songTitle: editTitle.trim(),
        artist: editArtist.trim() || '音乐剧原声',
        note: editNote.trim(),
      });
      setEntries(res.entries);
      setEditingId(null);
      setAdminMsg('已保存修改并同步至云端。');
    } catch (err) {
      const status = (err as { status?: number })?.status;
      if (status === 401) {
        handleAdminLock();
      }
      setAdminMsg(err instanceof Error ? err.message : '修改失败。');
    }
  };

  const deleteEntry = async (item: WishlistEntry) => {
    if (!window.confirm(`确定从云端心愿单删除「${item.songTitle}」吗？`)) {
      return;
    }
    try {
      const res = await wishlistStore.adminDelete(showSlug, adminToken, item.id);
      setEntries(res.entries);
      setAdminMsg('已从云端删除该条目。');
    } catch (err) {
      const status = (err as { status?: number })?.status;
      if (status === 401) {
        handleAdminLock();
      }
      setAdminMsg(err instanceof Error ? err.message : '删除失败。');
    }
  };

  return (
    <section
      id="wishlist"
      className="feature-section"
      aria-labelledby="wishlist-heading"
    >
      <div className="container">
        <header className="section-header">
          <div>
            <p className="section-header__kicker">ENCORE WISHLIST · NEXT SEASON</p>
            <h2 id="wishlist-heading" className="section-header__title">
              下一场展演 · 返场心愿单
            </h2>
            <p className="section-header__desc">
              还想在「校四季音乐剧团」的下一期舞台上听到哪部音乐剧或经典唱段？写下你的心愿并为喜欢的剧目投票，实时统计人气排名。
            </p>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
            <span className="status-badge">
              {mode === 'remote' ? <Cloud size={13} /> : <Sparkles size={13} />}
              <span>{mode === 'remote' ? '云端实时同步' : '本地预览模式'}</span>
            </span>

            <button
              type="button"
              className="top-pill"
              onClick={() => void loadList()}
              aria-label="刷新心愿单"
            >
              <RefreshCw size={13} />
              <span>刷新</span>
            </button>

            <button
              type="button"
              className="top-pill"
              onClick={() => setAdminOpen((prev) => !prev)}
            >
              {adminUnlocked ? <Unlock size={13} /> : <Lock size={13} />}
              <span>{adminUnlocked ? '管理员已解锁' : '管理员'}</span>
            </button>
          </div>
        </header>

        {adminOpen && (
          <div className="admin-unlock-bar">
            {adminUnlocked ? (
              <>
                <span
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 6,
                    fontSize: 13,
                    color: 'var(--text-accent)',
                    fontWeight: 600,
                  }}
                >
                  <ShieldCheck size={16} />
                  <span>管理员权限已开启：可直接编辑或删除右侧任意心愿单条目</span>
                </span>
                <button
                  type="button"
                  className="btn btn--ghost"
                  style={{ height: 34, marginLeft: 'auto' }}
                  onClick={handleAdminLock}
                >
                  退出管理
                </button>
              </>
            ) : (
              <form
                onSubmit={handleAdminUnlock}
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: 10,
                  width: '100%',
                  alignItems: 'center',
                }}
              >
                <input
                  type="password"
                  className="field__input"
                  value={adminInput}
                  onChange={(e) => setAdminInput(e.target.value)}
                  placeholder="输入剧团管理员口令（仅剧团管理员可编辑或删除云端记录）"
                  autoComplete="off"
                />
                <button type="submit" className="btn btn--primary" style={{ height: 40 }}>
                  验证解锁
                </button>
              </form>
            )}
            {adminMsg && (
              <p
                style={{
                  width: '100%',
                  margin: '4px 0 0',
                  fontSize: 12,
                  color: 'var(--text-accent)',
                }}
              >
                {adminMsg}
              </p>
            )}
          </div>
        )}

        <div className="wishlist-grid">
          <form className="ticket-form-card" onSubmit={handleSubmit}>
            <label className="field">
              <span className="field__label">想听的音乐剧 / 唱段名 *</span>
              <input
                type="text"
                className="field__input"
                value={songTitle}
                onChange={(e) => setSongTitle(e.target.value)}
                maxLength={60}
                placeholder="例如：Defying Gravity / 《悲惨世界》One Day More"
                required
              />
            </label>

            <label className="field">
              <span className="field__label">所属剧目 / 原唱</span>
              <input
                type="text"
                className="field__input"
                value={artist}
                onChange={(e) => setArtist(e.target.value)}
                maxLength={40}
                placeholder="例如：《魔法坏女巫》Wicked / 法扎"
              />
            </label>

            <div className="field-row-2">
              <label className="field">
                <span className="field__label">你的 ID / 昵称（选填）</span>
                <input
                  type="text"
                  className="field__input"
                  value={authorId}
                  onChange={(e) => setAuthorId(e.target.value)}
                  maxLength={24}
                  placeholder="例如：@临港观众"
                />
              </label>

              <label className="field">
                <span className="field__label">个人签名（选填）</span>
                <input
                  type="text"
                  className="field__input"
                  value={authorSignature}
                  onChange={(e) => setAuthorSignature(e.target.value)}
                  maxLength={32}
                  placeholder="例如：音乐剧狂热粉"
                />
              </label>
            </div>

            <label className="field">
              <span className="field__label">想听的理由或给演员的悄悄话（选填）</span>
              <textarea
                className="field__textarea"
                rows={3}
                value={note}
                onChange={(e) => setNote(e.target.value)}
                maxLength={120}
                placeholder="例如：超想在现场听大合唱，今晚大家唱得太棒了！"
              />
            </label>

            {feedback && (
              <p
                style={{
                  margin: 0,
                  fontSize: 12.5,
                  color: 'var(--text-accent)',
                }}
              >
                {feedback}
              </p>
            )}

            <button
              type="submit"
              className="btn btn--primary"
              disabled={submitting}
            >
              <Send size={14} />
              <span>{submitting ? '正在投递...' : '投递到返场心愿单'}</span>
            </button>
          </form>

          <div className="wishlist-list" aria-live="polite">
            {loading ? (
              <div className="wishlist-empty">正在读取返场心愿单...</div>
            ) : entries.length === 0 ? (
              <div className="wishlist-empty">
                <p style={{ margin: '0 0 8px', fontWeight: 600, color: 'var(--text-primary)' }}>
                  本场返场心愿单虚位以待
                </p>
                <p style={{ margin: 0 }}>
                  成为第一位投递心愿的观众吧——票数实时统计，高票剧目有机会登上校四季音乐剧团下一期舞台。
                </p>
              </div>
            ) : (
              entries.map((item, idx) => {
                const isEditing = adminUnlocked && editingId === item.id;
                return (
                  <article key={item.id} className="wish-card">
                    <span className="wish-card__rank">
                      {String(idx + 1).padStart(2, '0')}
                    </span>

                    <div className="wish-card__info">
                      {isEditing ? (
                        <div className="admin-edit-stack">
                          <input
                            type="text"
                            className="field__input"
                            value={editTitle}
                            onChange={(e) => setEditTitle(e.target.value)}
                            maxLength={60}
                            aria-label="编辑曲目名"
                          />
                          <input
                            type="text"
                            className="field__input"
                            value={editArtist}
                            onChange={(e) => setEditArtist(e.target.value)}
                            maxLength={40}
                            aria-label="编辑剧目或原唱"
                          />
                          <input
                            type="text"
                            className="field__input"
                            value={editNote}
                            onChange={(e) => setEditNote(e.target.value)}
                            maxLength={120}
                            aria-label="编辑备注"
                          />
                          <div style={{ display: 'flex', gap: 8 }}>
                            <button
                              type="button"
                              className="btn btn--primary"
                              style={{ height: 32, padding: '0 12px', fontSize: 12 }}
                              onClick={() => void saveEdit(item.id)}
                            >
                              <Check size={13} />
                              <span>保存</span>
                            </button>
                            <button
                              type="button"
                              className="btn btn--ghost"
                              style={{ height: 32, padding: '0 12px', fontSize: 12 }}
                              onClick={() => setEditingId(null)}
                            >
                              <X size={13} />
                              <span>取消</span>
                            </button>
                          </div>
                        </div>
                      ) : (
                        <>
                          <h3 className="wish-card__title">
                            {item.songTitle}
                            <span className="wish-card__artist">{item.artist}</span>
                          </h3>
                          {item.note && <p className="wish-card__note">{item.note}</p>}
                          {(item.authorId || item.authorSignature) && (
                            <div className="wish-card__author">
                              {item.authorId && (
                                <span className="wish-card__author-id">
                                  {item.authorId}
                                </span>
                              )}
                              {item.authorId && item.authorSignature && <span>·</span>}
                              {item.authorSignature && (
                                <span>{item.authorSignature}</span>
                              )}
                            </div>
                          )}
                        </>
                      )}
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                      {adminUnlocked && !isEditing && (
                        <>
                          <button
                            type="button"
                            className="admin-icon-btn"
                            onClick={() => startEdit(item)}
                            aria-label="编辑该心愿条目"
                            title="编辑"
                          >
                            <Pencil size={13} />
                          </button>
                          <button
                            type="button"
                            className="admin-icon-btn admin-icon-btn--danger"
                            onClick={() => void deleteEntry(item)}
                            aria-label="删除该心愿条目"
                            title="删除"
                          >
                            <Trash2 size={13} />
                          </button>
                        </>
                      )}

                      <button
                        type="button"
                        className={`vote-btn ${item.votedByMe ? 'vote-btn--voted' : ''}`}
                        onClick={() => void handleVote(item.id)}
                        aria-pressed={Boolean(item.votedByMe)}
                        aria-label={`为 ${item.songTitle} 投票，当前 ${item.votes} 票`}
                      >
                        <Heart
                          size={13}
                          fill={item.votedByMe ? 'currentColor' : 'none'}
                        />
                        <span>{item.votes}</span>
                      </button>
                    </div>
                  </article>
                );
              })
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
