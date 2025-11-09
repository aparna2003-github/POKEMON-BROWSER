import React from 'react'

function Pagination({ currentPage, setCurrentPage }) {
return (
    <div className="pagination">
      <button className='pagination-btn' onClick={() => setCurrentPage((p) => Math.max(p - 1, 0))} disabled={currentPage === 0}> Previous</button>
      <span> Page {currentPage + 1} </span>
      <button className='pagination-btn'  onClick={() => setCurrentPage((p) => p + 1)}> Next</button>
    </div>
  );
}

export default Pagination;