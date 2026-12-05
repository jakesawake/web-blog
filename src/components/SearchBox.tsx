type SearchBoxProps = {
  query: string;
  onQueryChange: (query: string) => void;
  placeholder?: string;
};
export default function SearchBox({
  query,
  onQueryChange,
  placeholder,
}: SearchBoxProps) {
  return (
    <search className="flex gap-3">
      <label htmlFor="post-search">Search</label>
      <input
        id="post-search"
        type="search"
        value={query}
        onChange={(e) => onQueryChange(e.target.value)}
        placeholder={placeholder}
        className="border border-reset p-2"
      />
    </search>
  );
}
