import type { HTMLMotionProps } from 'motion/react'
import * as m from 'motion/react-m'
import type { FC } from 'react'

type AnimatedViewProps = HTMLMotionProps<'div'> & {}

const AnimatedView: FC<AnimatedViewProps> = ({ children, ...props }) => {
  return (
    <m.div
      animate={{ opacity: 1, translateX: 0 }}
      initial={{ opacity: 0, translateX: -10 }}
      transition={{ ease: 'easeInOut' }}
      {...props}
    >
      {children}
    </m.div>
  )
}

export default AnimatedView
