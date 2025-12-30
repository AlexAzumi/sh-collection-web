import type { FC } from 'react'

const Breadcrumbs: FC = () => {
  return (
    <div className='p-4 border-b-2 border-b-neutral-200 w-full'>
      <ul className="flex *:not-last-of-type:after:content-['>'] *:not-last-of-type:after:px-2 container mx-auto">
        <li>Home</li>
      </ul>
    </div>
  )
}

export default Breadcrumbs
