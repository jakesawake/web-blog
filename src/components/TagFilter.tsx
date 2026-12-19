type TagFilterProps = {
  tags: string[];
  selectedTags: string[];
  onTagToggle: (tag: string) => void;
  onClear: () => void;
};

export default function TagFilter({
  tags,
  selectedTags,
  onTagToggle,
  onClear,
}: TagFilterProps) {
  return (
    <ul className="flex gap-2">
      {tags.map((tag) => (
        <li key={tag}>
          <button
            type="button"
            aria-pressed={selectedTags.includes(tag)}
            onClick={() => onTagToggle(tag)}
            className="aria-pressed:text-accent aria-pressed:underline"
          >
            {tag}
          </button>
        </li>
      ))}
      <li>
        <button
          className={
            selectedTags.length === 0
              ? "text-text"
              : "bg-accent text-background"
          }
          type="button"
          onClick={onClear}
        >
          Reset
        </button>
      </li>
    </ul>
  );
}
