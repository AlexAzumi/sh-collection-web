import { useState } from 'react'
import { useOutlet } from 'react-router'

const AnimatedRoute = () => {
  const o = useOutlet()
  const [outlet] = useState(o)

  return <> {outlet}</>
}

export default AnimatedRoute
