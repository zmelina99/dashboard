import { PencilIcon, PlusIcon, TrashIcon } from "@heroicons/react/16/solid";
import type { ButtonProps } from "../types/types";

type IconComponent = React.ComponentType<React.SVGProps<SVGSVGElement>>;

const icons: Record<string, IconComponent> = {
  plus: PlusIcon,
  trash: TrashIcon,
  edit: PencilIcon,
};

export const Button = ({
  label,
  iconName,
  border,
  iconClassName,
  action
}: ButtonProps) => {
  const Icon = iconName ? icons[iconName] : null;

  return (
    <button
      className={`flex items-center gap-2 px-4 py-2 ${
        border ? "border border-gray-300" : ""
      }`}
      onClick={action}
    >
      {Icon && <Icon className={`h-4 w-4 ${iconClassName ?? ""}`} />}
      {label}
    </button>
  );
};

export default Button;
