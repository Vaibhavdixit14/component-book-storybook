import { useState } from "react";
import {
  AppSidebar,
  AppSidebarOrg,
  AppSidebarProfile,
  AppSidebarUpgrade,
  AppSidebarCreditAlert,
} from "component-book";
import { BOTTOM, Mark, NAV, PRODUCTS, Wordmark } from "./_navData.jsx";

function Demo({ brand, initialProduct, initialCollapsed = false, credit }) {
  const [collapsed, setCollapsed] = useState(initialCollapsed);
  const [product, setProduct] = useState(initialProduct);
  const runtime = brand === "runtime";
  return (
    <div className="h-[900px]">
      <AppSidebar
        collapsed={collapsed}
        onCollapsedChange={setCollapsed}
        logo={<Wordmark>{runtime ? "ZERO RUNTIME" : "videosdk"}</Wordmark>}
        logoMark={<Mark>{runtime ? "0" : "V"}</Mark>}
        org={(c) => <AppSidebarOrg name="ACME Inc" collapsed={c} />}
        products={PRODUCTS[brand]}
        product={product}
        onProductChange={setProduct}
        sections={NAV[product]}
        bottomItems={BOTTOM}
        footer={(c) => (
          <>
            {credit && <AppSidebarCreditAlert state={credit} amount={credit === "low" ? "$250 left" : "$0 left"} percent={credit === "low" ? 25 : 0} collapsed={c} />}
            <AppSidebarUpgrade plan="Pay-as-you-go" price="$999" collapsed={c} />
            <AppSidebarProfile name="John Doe" email="john@acmeinc.com" collapsed={c} />
          </>
        )}
      />
    </div>
  );
}

export default {
  title: "Navigation/App Sidebar",
  component: AppSidebar,
  tags: ["autodocs"],
  parameters: { layout: "fullscreen", controls: { disable: true } },
};

export const VideoSDKRtc = { render: () => <Demo brand="videosdk" initialProduct="rtc" /> };
export const VideoSDKAgents = { render: () => <Demo brand="videosdk" initialProduct="agents" credit="low" /> };
export const VideoSDKCollapsed = { render: () => <Demo brand="videosdk" initialProduct="rtc" initialCollapsed credit="empty" /> };

export const RuntimeAgents = {
  globals: { brand: "zeroruntime" },
  render: () => <Demo brand="runtime" initialProduct="runtimeAgents" />,
};
export const RuntimeRobotics = {
  globals: { brand: "zeroruntime" },
  render: () => <Demo brand="runtime" initialProduct="robotics" />,
};
export const RuntimeCollapsed = {
  globals: { brand: "zeroruntime" },
  render: () => <Demo brand="runtime" initialProduct="runtimeAgents" initialCollapsed />,
};
