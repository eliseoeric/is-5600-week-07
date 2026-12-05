import React from "react";
export default function Search({ handleSearch }) {
  const [search, setSearch] = React.useState("");
  return (
    <form
      role="search"
      className="pv3"
      onSubmit={(event) => {
        event.preventDefault();
        handleSearch(search.trim().toLowerCase());
      }}
    >
      <label htmlFor="tag" className="db fw6 mb2">
        Filter by tag
      </label>
      <input
        id="tag"
        type="search"
        className="pa2 ba br2 mr2"
        placeholder="e.g. texture"
        value={search}
        onChange={(event) => setSearch(event.target.value)}
      />
      <button className="pa2 ba br2 bg-white pointer" type="submit">
        Search
      </button>
      <small className="db gray mt2">
        Enter an exact tag, or search with an empty field to show all products.
      </small>
    </form>
  );
}
