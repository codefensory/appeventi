import ReactDOM from "react-dom/client";
import React, { useEffect } from "react";
import View from "./lib/view-manager/View";
import useViewStore from "./lib/view-manager/view-manager-store";
import { HomeView } from "./views/HomeView";
import { PreviewView } from "./views/PreviewView";
import { CameraView } from "./views/CameraView";
import { GeneratingView } from "./views/GeneratingView";
import { SelectView } from "./views/SelectView";
import { DownloadView } from "./views/DownloadView";

const CustomView: typeof View = ({ viewId, children }) => (
  <View viewId={viewId} style={{ background: "#ffffff" }}>
    <div
      className="view-background"
      style={{ backgroundImage: "url(background.png)" }}
      aria-hidden="true"
    />
    <div className="view-content">{children}</div>
  </View>
);

const App = () => {
  const setView = useViewStore((store) => store.setView);

  useEffect(() => {
    setView("home");
  }, []);

  return (
    <main className="app-viewport">
      <div className="app-stage">
        <CustomView viewId="home">
          <HomeView />
        </CustomView>
        <CustomView viewId="preview">
          <PreviewView />
        </CustomView>
        <CustomView viewId="camera">
          <CameraView />
        </CustomView>
        <CustomView viewId="generating">
          <GeneratingView />
        </CustomView>
        <CustomView viewId="select">
          <SelectView />
        </CustomView>
        <CustomView viewId="download">
          <DownloadView />
        </CustomView>
        <button
          type="button"
          aria-label="Volver al inicio"
          className="home-hotspot"
          onClick={() => {
            const currentView = useViewStore.getState().currentView;

            if (currentView !== "home" && currentView !== "generating")
              setView("home");
          }}
        />
      </div>
    </main>
  );
};

const root = ReactDOM.createRoot(document.getElementById("app") as HTMLElement);

root.render(<App />);
