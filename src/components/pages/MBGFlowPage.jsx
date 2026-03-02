import { useState } from "react";
import MainLayout from "../templates/MainLayout";
import Header from "../organisms/Header";
import FlowChart from "../organisms/FlowChart";
import DetailedFlowDiagram from "../organisms/DetailedFlowDiagram";
import FlowList from "../organisms/FlowList";
import FlowModal from "../organisms/FlowModal";
import Legend from "../organisms/Legend";
import { flows, connector_colors } from "../../data/flowsData.jsx";

export default function MBGFlowPage() {
  const [selectedFlow, setSelectedFlow] = useState(null);

  return (
    <MainLayout>
      <Header />

      <FlowChart flows={flows} onNodeClick={setSelectedFlow} />

      {/* <DetailedFlowDiagram flows={flows} />

      <FlowList
        flows={flows}
        connectorColors={connector_colors}
        onFlowClick={setSelectedFlow}
      />

      <Legend /> */}

      {selectedFlow && (
        <FlowModal flow={selectedFlow} onClose={() => setSelectedFlow(null)} />
      )}
    </MainLayout>
  );
}
