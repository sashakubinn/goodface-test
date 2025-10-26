import React from "react";
import { Card, CardContent, CardTitle } from "@/components/ui/card";
import { Select } from "@/components/ui/select";
import { Location } from "@/types";
import { LOCATIONS } from "@/constants";

interface LocationSelectorProps {
  value: Location;
  onChange: (location: Location) => void;
  className?: string;
}

export const LocationSelector: React.FC<LocationSelectorProps> = ({
  value,
  onChange,
  className,
}) => {
  const options = LOCATIONS.map((location) => ({
    value: location.code,
    label: `${location.flag} ${location.name}`,
  }));

  const handleChange = (locationCode: string) => {
    const selectedLocation = LOCATIONS.find((loc) => loc.code === locationCode);
    if (selectedLocation) {
      onChange(selectedLocation);
    }
  };

  return (
    <Card className={className}>
      <CardContent>
        <CardTitle className="mb-4">Select location</CardTitle>
        <Select
          value={value.code}
          onChange={(e) => handleChange(e.target.value)}
          options={options}
          className="text-black"
        />
      </CardContent>
    </Card>
  );
};
