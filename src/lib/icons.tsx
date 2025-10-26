import {
  IconBell,
  IconCirclePlus,
  IconLayoutDashboard,
  IconEye,
  IconChartBar,
  IconSquareCheck,
  IconClipboardList,
  IconUsers,
  IconBasket,
  IconKey,
  IconBrandHtml5,
  IconReceipt2,
  IconHelpCircle,
  IconUserPlus,
  IconCoin,
  IconDotsVertical,
  IconMenu2,
} from "@tabler/icons-react";

export type IconName =
  | "bell"
  | "circlePlus"
  | "layoutDashboard"
  | "eye"
  | "chartBar"
  | "squareCheck"
  | "clipboardList"
  | "users"
  | "basket"
  | "key"
  | "menu2"
  | "code"
  | "receipt"
  | "helpCircle"
  | "userPlus"
  | "coin"
  | "dotsVertical";

export const iconRegistry: Record<
  IconName,
  React.ComponentType<{ className?: string; size?: number }>
> = {
  bell: IconBell,
  circlePlus: IconCirclePlus,
  layoutDashboard: IconLayoutDashboard,
  eye: IconEye,
  chartBar: IconChartBar,
  squareCheck: IconSquareCheck,
  clipboardList: IconClipboardList,
  users: IconUsers,
  basket: IconBasket,
  key: IconKey,
  menu2: IconMenu2,
  code: IconBrandHtml5,
  receipt: IconReceipt2,
  helpCircle: IconHelpCircle,
  userPlus: IconUserPlus,
  coin: IconCoin,
  dotsVertical: IconDotsVertical,
};

export const getIcon = (
  name?: string
): React.ComponentType<{ className?: string; size?: number }> | null => {
  if (!name) return null;
  return iconRegistry[name as IconName] ?? null;
};
