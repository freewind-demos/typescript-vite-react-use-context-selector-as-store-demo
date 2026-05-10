import {type FC, type PropsWithChildren, useCallback, useState} from 'react'
import {createContext, useContextSelector} from 'use-context-selector'

const colors = ['volcano', 'gold', 'lime', 'cyan', 'geekblue']

const useDefineStore = () => {
  const [count, setCount] = useState(0)
  const [color, setColor] = useState(colors[0])

  const increment = useCallback(() => {
    setCount((prev) => prev + 1)
  }, [])

  const cycleColor = useCallback(() => {
    setColor((prev) => {
      const index = colors.indexOf(prev)
      const nextIndex = (index + 1) % colors.length

      return colors[nextIndex]
    })
  }, [])

  return {
    count,
    color,
    increment,
    cycleColor,
  }
}

type Store = ReturnType<typeof useDefineStore>

const StoreContext = createContext<Store | null>(null)

export const DemoProvider: FC<PropsWithChildren> = ({children}) => {
  const value = useDefineStore()

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
}

const getRequiredStore = (store: Store | null) => {
  if (!store) {
    throw new Error('DemoProvider is missing')
  }

  return store
}

export const useStore = <T, >(selector: (store: Store) => T) =>
  useContextSelector(StoreContext, (store) => selector(getRequiredStore(store)))
