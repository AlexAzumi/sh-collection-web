import type { FC } from 'react'
import { Link } from 'react-router'

import type { Collection } from '@/types/collections.types'

type CollectionCardProps = Collection & {}

const CollectionCard: FC<CollectionCardProps> = ({
  id,
  name,
  description,
  image,
  itemsCount,
}) => {
  return (
    <Link to={`/collections/${id}`}>
      <div
        className='flex gap-2 rounded-lg bg-white p-4 transition-all duration-300 hover:cursor-pointer hover:shadow-lg'
        key={id}
      >
        <img
          src={image}
          alt={name}
          className='mr-2 aspect-square w-[30%] rounded-lg object-cover'
        />
        <div className='flex flex-1 flex-col'>
          <h2 className='text-primary text-xl font-extrabold'>{name}</h2>
          <p className='text-sm text-gray-500'>{description}</p>
          <p className='text-md mt-auto ml-auto text-gray-500'>
            <b>{itemsCount}</b> items
          </p>
        </div>
      </div>
    </Link>
  )
}

export default CollectionCard
