import type { FC } from 'react'

import { AnimatedView } from '@/components/AnimatedView'
import { CollectionCard } from '@/components/CollectionCard'
import { Title } from '@/components/Title'

import type { Collection } from '@/types/collections.types'

const testCollections: Collection[] = [
  {
    id: 1,
    name: 'Collection 1',
    description: 'Description 1',
    image: 'https://placehold.co/400',
    itemsCount: 100,
  },
  {
    id: 2,
    name: 'Collection 2',
    description: 'Description 2',
    image: 'https://placehold.co/400',
    itemsCount: 100,
  },
  {
    id: 3,
    name: 'Collection 3',
    description: 'Description 3',
    image: 'https://placehold.co/400',
    itemsCount: 100,
  },
]

const HomeView: FC = () => {
  return (
    <AnimatedView key='home-view' className='container mx-auto flex flex-col'>
      <Title title='Collections' />
      <div className='grid min-h-0 grid-cols-1 gap-4 overflow-y-auto pb-4 md:grid-cols-2 lg:grid-cols-3'>
        {Array(10)
          .fill(testCollections)
          .flat()
          .map((collection) => (
            <CollectionCard key={collection.id} {...collection} />
          ))}
      </div>
    </AnimatedView>
  )
}

export default HomeView
