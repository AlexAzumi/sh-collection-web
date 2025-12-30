import type { FC } from 'react'

const Breadcrumbs: FC = () => {
  return (
    <div className='w-full border-b-2 border-b-neutral-200 p-4'>
      <ul className="container mx-auto flex *:not-last-of-type:after:px-2 *:not-last-of-type:after:content-['>']">
        <li>Collections</li>
      </ul>
    </div>
  )
}

export default Breadcrumbs
