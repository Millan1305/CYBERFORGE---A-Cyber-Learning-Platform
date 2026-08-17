import React from "react";

export default function SearchBar({ search, setSearch }) {
  return (
    <section className="search-section">
      <input
        placeholder="Search attacks..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
    </section>
  );
}