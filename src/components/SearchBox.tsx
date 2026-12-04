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
    <search>
      <label htmlFor="post-search">Search</label>
      <input
        id="post-search"
        type="search"
        value={query}
        onChange={(e) => onQueryChange(e.target.value)}
        placeholder={placeholder}
      />
    </search>
  );
}
