import { type FC } from "react";
import { Button, Card, Layout, Space, Statistic, Tag, Typography } from "antd";
import { DemoProvider, useStore } from "./store";

const CountCard: FC = () => {
  const count = useStore((store) => store.count);

  return (
    <Card title="读取 count" size="small">
      <Space direction="vertical">
        <Typography.Text code>
          const count = useDemoStore((store) =&gt; store.count)
        </Typography.Text>
        <Statistic title="count" value={count} />
      </Space>
    </Card>
  );
};

const ColorCard: FC = () => {
  const color = useStore((store) => store.color);

  return (
    <Card title="读取 color" size="small">
      <Space direction="vertical">
        <Typography.Text code>
          const color = useDemoStore((store) =&gt; store.color)
        </Typography.Text>
        <Tag color={color}>{color}</Tag>
      </Space>
    </Card>
  );
};

const ActionCard: FC = () => {
  const increment = useStore((store) => store.increment);
  const cycleColor = useStore((store) => store.cycleColor);

  return (
    <Card title="调用 action" size="small">
      <Space direction="vertical">
        <Typography.Text code>
          const increment = useDemoStore((store) =&gt; store.increment)
        </Typography.Text>
        <Space wrap>
          <Button type="primary" onClick={increment}>
            count + 1
          </Button>
          <Button onClick={cycleColor}>change color</Button>
        </Space>
      </Space>
    </Card>
  );
};

const CurrentStoreCard: FC = () => {
  const count = useStore((store) => store.count);
  const color = useStore((store) => store.color);

  return (
    <Card title="当前 store 值" size="small">
      <Space wrap>
        <Tag color="blue">count: {count}</Tag>
        <Tag color={color}>color: {color}</Tag>
      </Space>
    </Card>
  );
};

const DemoContent: FC = () => {
  return (
    <Layout style={{ minHeight: "100vh", padding: 24 }}>
      <Layout.Content style={{ maxWidth: 720, width: "100%", margin: "0 auto" }}>
        <Space direction="vertical" size="large" style={{ width: "100%" }}>
          <Typography>
            <Typography.Text type="secondary">
              use-context-selector as store
            </Typography.Text>
            <Typography.Title level={2}>
              用 selector 直接把 Context 当 store 用
            </Typography.Title>
            <Typography.Paragraph>
              Provider 里集中放 state 和 action。组件侧统一用
              `useDemoStore(selector)` 读取自己关心的字段或 action。
            </Typography.Paragraph>
          </Typography>

          <CurrentStoreCard />
          <CountCard />
          <ColorCard />
          <ActionCard />
        </Space>
      </Layout.Content>
    </Layout>
  );
};

export const App: FC = () => {
  return (
    <DemoProvider>
      <DemoContent />
    </DemoProvider>
  );
};
