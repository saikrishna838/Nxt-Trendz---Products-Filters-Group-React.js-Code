import './index.css'

const categoryOptions = [
  {name: 'Clothing', categoryId: '1'},
  {name: 'Electronics', categoryId: '2'},
  {name: 'Appliances', categoryId: '3'},
  {name: 'Grocery', categoryId: '4'},
  {name: 'Toys', categoryId: '5'},
]

const ratingsList = [
  {
    ratingId: '4',
    imageUrl: 'https://assets.ccbp.in/frontend/react-js/rating-four-stars-img.png',
  },
  {
    ratingId: '3',
    imageUrl: 'https://assets.ccbp.in/frontend/react-js/rating-three-stars-img.png',
  },
  {
    ratingId: '2',
    imageUrl: 'https://assets.ccbp.in/frontend/react-js/rating-two-stars-img.png',
  },
  {
    ratingId: '1',
    imageUrl: 'https://assets.ccbp.in/frontend/react-js/rating-one-star-img.png',
  },
]

const FiltersGroup = props => {
  const {
    searchInput,
    updateSearchInput,
    enterSearchInput,
    category,
    changeCategory,
    rating,
    changeRating,
    clearFilters,
  } = props

  const onChangeSearchInput = event => {
    updateSearchInput(event.target.value)
  }

  const onEnterSearchInput = event => {
    if (event.key === 'Enter') {
      enterSearchInput()
    }
  }

  const renderSearchInput = () => (
    <div className="search-input-container">
      <input
        type="search"
        className="search-input"
        placeholder="Search"
        value={searchInput}
        onChange={onChangeSearchInput}
        onKeyDown={onEnterSearchInput}
      />
    </div>
  )

  const renderCategories = () => (
    <>
      <h1 className="filter-heading">Category</h1>
      <ul className="category-list">
        {categoryOptions.map(each => (
          <li key={each.categoryId}>
            <button
              type="button"
              className={`category-item ${
                category === each.categoryId ? 'active-category' : ''
              }`}
              onClick={() => changeCategory(each.categoryId)}
            >
              <p>{each.name}</p>
            </button>
          </li>
        ))}
      </ul>
    </>
  )

  const renderRatings = () => (
    <>
      <h1 className="filter-heading">Rating</h1>
      <ul className="ratings-list">
        {ratingsList.map(each => (
          <li key={each.ratingId}>
            <button
              type="button"
              className="rating-button"
              onClick={() => changeRating(each.ratingId)}
            >
              <img
                src={each.imageUrl}
                alt={`rating ${each.ratingId}`}
                className="rating-img"
              />
            </button>
          </li>
        ))}
      </ul>
    </>
  )

  return (
    <div className="filters-group-container">
      {renderSearchInput()}
      {renderCategories()}
      {renderRatings()}
      <button
        type="button"
        className="clear-filters-btn"
        onClick={clearFilters}
      >
        Clear Filters
      </button>
    </div>
  )
}

export default FiltersGroup
