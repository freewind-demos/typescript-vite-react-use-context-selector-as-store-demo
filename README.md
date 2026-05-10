# use-context-selector as store Demo

## 简介

这个 Demo 只保留一件事：

- 在 `Provider` 里集中放 state 和 action
- 在组件里用 `useDemoStore(selector)` 把 Context 当 store 读

## 运行

```bash
cd /Volumes/SN550-2T/freewind-demos/typescript-vite-react-use-context-selector-as-store-demo
pnpm install
pnpm dev
```

## 核心代码

`src/store.tsx`

```tsx
const DemoContext = createContext<DemoStore | null>(null)

export const DemoProvider: FC<PropsWithChildren> = ({ children }) => {
  const value = useDemoStoreValue()

  return <DemoContext.Provider value={value}>{children}</DemoContext.Provider>
}

export const useDemoStore = <T,>(selector: (store: DemoStore) => T) =>
  useContextSelector(DemoContext, (store) => selector(getRequiredStore(store)))
```

`src/App.tsx`

```tsx
const count = useDemoStore((store) => store.count)
const color = useDemoStore((store) => store.color)
const increment = useDemoStore((store) => store.increment)
```

## 说明

- `count`、`color`、`increment` 都从同一个 store 出来
- 组件只通过 selector 取自己要的字段
- 这个 Demo 不再保留 re-render 对比视图，只保留 store 用法本身
