import type { StatusTagProps } from "../types/types";

export const StatusTag = ({ status }: StatusTagProps) => {
  const bgColor = {
    completed: "bg-green-500",
    failed: "bg-red-500",
    pending: "bg-yellow-500",
    running: "bg-blue-500",
  }[status];

  return (
    <div className={`p-2 ${bgColor} w-fit rounded`}>
      {status}
    </div>
  );
};

export default StatusTag;