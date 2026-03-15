function SearchBar({searchTerm,setsearchTerm}){

return(
<input
type="text"
value={searchTerm}
placeholder="Search task"
onChange={(e)=>setsearchTerm(e.target.value)}
/>
)

}

export default SearchBar