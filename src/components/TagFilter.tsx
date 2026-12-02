type TagFilterProps = {
  tags: string[];
  selectedTag: string | null;
  onTagSelect: (tag: string) => void;
  onClear: () => void;
};

export default function TagFilter({
  tags,
  selectedTag,
  onTagSelect,
  onClear,
}: TagFilterProps) {
  return (
    <ul className="flex gap-2">
      {tags.map((tag) => (
        <li key={tag}>
          <button
            type="button"
            aria-pressed={selectedTag === tag}
            onClick={() => onTagSelect(tag)}
            className="aria-pressed:text-red"
          >
            {tag}
          </button>
        </li>
      ))}
      <li>
        <button
          className={selectedTag === null ? "text-text" : "bg-red"}
          type="button"
          onClick={onClear}
        >
          Reset
        </button>
      </li>
    </ul>
  );
}
