import StatusTag from "./components/atoms/statusTag";
import { TableHeader } from "./components/molecules/tableHeader";
import type { TableHeaderFilter } from "./components/types/types";

const tableHeaderFilters: TableHeaderFilter[] = [
  {
    label: "All",
    action: () => {},
  },
  {
    label: "Pending",
    action: () => {},
  },
  {
    label: "Running",
    action: () => {},
  },
  {
    label: "Completed",
    action: () => {},
  },
  {
    label: "Failed",
    action: () => {},
  },
];

function App() {
  return (
    <div >
      <TableHeader
        title="Jobs"
        filters={tableHeaderFilters}
        subtitle="12 jobs auto-refreshing"
      />
      <StatusTag status="completed" />
    </div>
  );
}

export default App;
