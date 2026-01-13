import type { FC } from 'react'

type TitleProps = {
  title: string
}

const Title: FC<TitleProps> = ({ title }) => {
  return (
    <div className='pt-6 pb-4 text-3xl font-black'>
      <h1>{title}</h1>
    </div>
  )
}

export default Title
