import React from "react";
import { Card, CardContent, CardTitle } from "@/components/ui/card";
import { RadioGroup } from "@/components/ui/radio-group";
import { SubscriptionCycle } from "@/types";

interface SubscriptionSelectorProps {
  value: SubscriptionCycle;
  onChange: (value: SubscriptionCycle) => void;
  className?: string;
}

const subscriptionOptions = [
  { value: "1 month", label: "1 month" },
  { value: "3 months", label: "3 months" },
  { value: "12 months", label: "12 months", badge: "Save 20%" },
];

export const SubscriptionSelector: React.FC<SubscriptionSelectorProps> = ({
  value,
  onChange,
  className,
}) => {
  return (
    <Card className={className}>
      <CardContent>
        <CardTitle className="mb-4">Select subscription cycle</CardTitle>
        <RadioGroup
          value={value}
          onChange={(value) => onChange(value as SubscriptionCycle)}
          options={subscriptionOptions}
        />
      </CardContent>
    </Card>
  );
};
