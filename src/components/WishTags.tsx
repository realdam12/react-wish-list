import type { TagEditor } from '../hooks/useWishEditor'
import TagInput from './TagInput'
import './WishTags.css'

type WishTagsProps =
  | { editor: TagEditor; tags?: never; filter?: never; onFilter?: never }
  | { editor?: never; tags: string[]; filter: string; onFilter: (tag: string) => void }

export default function WishTags({ tags = [], editor, filter, onFilter }: WishTagsProps) {
  if (!editor && !tags.length) return null
  return (
    <div className="WishTags">
      {editor ? (
        <>
          {editor.tags.map((tag, index) => (
            <span key={tag} className="tag-chip">
              <span># {tag}</span>
              <button
                type="button"
                aria-label={tag + ' 태그 삭제'}
                onMouseDown={(e) => e.preventDefault()}
                onClick={() => editor.remove(index)}
              >
                ×
              </button>
            </span>
          ))}
          <TagInput editor={editor} />
        </>
      ) : (
        tags.map((tag) => (
          <button
            key={tag}
            type="button"
            className="tag-chip filterTag"
            title={filter === tag ? '태그 필터 해제' : '#' + tag + ' 위시만 보기'}
            aria-pressed={filter === tag}
            onClick={() => onFilter?.(filter === tag ? '' : tag)}
          >
            # {tag}
          </button>
        ))
      )}
    </div>
  )
}
