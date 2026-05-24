function Navbar({ searchTerm, setSearchTerm }) {
  return (
    <div className="navbar bg-base-100 shadow-lg px-4 lg:px-20 fixed top-0 z-50">
      <div className="flex-1">
        <a className="btn btn-ghost text-xl font-bold text-primary">MyStore</a>
      </div>
      <div className="flex-none gap-2">
        <div className="form-control">
          <input 
            type="text" 
            placeholder="Search products..." 
            className="input input-bordered w-24 md:w-auto" 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>
    </div>
  );
}

export default Navbar;