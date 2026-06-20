import Button from "../atoms/button";
import type { TableHeaderProps } from "../types/types";

export const TableHeader = ({ title, subtitle, filters }: TableHeaderProps) => {
  return (
    <div>
      <h1>{title}</h1>
      <h3>{subtitle}</h3>

      <div className="flex mt-1">
        {filters.map((filter) => {
          return (
            <div key={filter.label} className="px-1">
              <Button
                label={filter.label}
                action={filter.action}
                border={true}
              />
            </div>
          );
        })}
      </div>
    </div>
  );
};
