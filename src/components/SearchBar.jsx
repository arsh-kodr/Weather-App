const SearchBar = ({ searchTerm, setSearchTerm }) => {
  return (
    <input 
      type="text"
      placeholder="Search state..."
      value={searchTerm}
      onChange={(e) => setSearchTerm(e.target.value)}
      className="w-full text-xl px-4 py-3 rounded-full shadow-md focus:outline-none focus:ring-2 focus:ring-indigo-300 transition"
    />
  );
};
export default SearchBar;
