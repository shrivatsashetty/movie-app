

const Search = ({searchTerm, setSearchTerm}) => {
  return (
    <div className="search rounded-full">
        <div>
            <img src="/search.svg" alt="search" />

            <input 
                type="text"
                name="txt-search"
                placeholder="Search through 300+ movies"
                value={searchTerm}
                onChange={ (e) => {setSearchTerm(e.target.value)} }
            />
        </div>

    </div>
  )
}

export default Search
