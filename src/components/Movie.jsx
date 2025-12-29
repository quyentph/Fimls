import React from 'react'
import NewFilm from './movie-child/NewFilm'
import TopFilm from './movie-child/TopFilm'

const Movie = () => {
  return (
    <>
      <div className='grid grid-cols-1 md:grid-cols-5 gap-2 bg-black '>
        <div className='col-span-1 md:col-span-4'>
          <NewFilm />
        </div>
        <div className='hidden md:block md:col-span-1'>
          <TopFilm />
        </div>
      </div>

    </>

  )
}

export default Movie