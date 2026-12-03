type TagFilterProps = {
  tags: string[];
  selectedTags: string[];
  onTagSelect: (tag: string) => void;
  onClear: () => void;
};

export default function TagFilter({
  tags,
  selectedTags,
  onTagSelect,
  onClear,
}: TagFilterProps) {
  return (
    <ul className="flex gap-2">
      {tags.map((tag) => (
        <li key={tag}>
          <button
            type="button"
            aria-pressed={selectedTags.includes(tag)}
            onClick={() => onTagSelect(tag)}
            className="aria-pressed:text-red"
          >
            {tag}
          </button>
        </li>
      ))}
      <li>
        <button
          className={selectedTags.length === 0 ? "text-text" : "bg-red"}
          type="button"
          onClick={onClear}
        >
          Reset
        </button>
      </li>
    </ul>
  );
}
