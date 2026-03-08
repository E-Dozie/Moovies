import React from 'react'

export const Card = ({movie: {title, vote_average, genre_ids, poster_path, release_date, original_language}, genres, onClick}) => {

    const getGenreNames = (genreIds) => {
        return genreIds.map(id => genres[id]).filter(Boolean).join(', ') || 'N/A'
    }

  return (
    <div className='movie-card' onClick={onClick}>
        <img src={poster_path? `https://image.tmdb.org/t/p/w500/${poster_path}`
        : './No-Poster.png'} alt={title} />

        <div className="mt-4">
            <h3>{title}</h3>
            <div className="content">
                <div className="rating">
                    <img src="star.svg" alt="star icon" />
                    <p>{vote_average? vote_average.toFixed(1) : 'N/A'}</p>
                </div>
                <span>•</span>
                <p className="lang">{original_language}</p>
                <span>•</span>
                <p className="year">
                    {release_date? release_date.split('-')[0] : 'N/A'}
                </p>
            </div>
            <div className="content">
                <p className="year text-gray-600">{getGenreNames(genre_ids)}</p>
            </div>
        </div>
    </div>
  )
}
