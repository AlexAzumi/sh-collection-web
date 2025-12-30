import type { FC } from 'react'

type TitleProps = {
  title: string
}

const Title: FC<TitleProps> = ({ title }) => {
  return (
    <div className='text py-4 text-2xl font-bold'>
      <h1>{title}</h1>
    </div>
  )
}

export default Title
