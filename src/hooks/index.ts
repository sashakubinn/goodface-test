import { useState, useCallback, useMemo } from "react";
import { ProxyConfiguration, SubscriptionCycle, Location } from "@/types";
import { LOCATIONS, SLIDER_CONFIG } from "@/constants";
import {
  calculateTotal,
  calculatePricePerIP,
  validateConfiguration,
} from "@/utils";

export const useProxyConfiguration = (
  initialConfig?: Partial<ProxyConfiguration>
) => {
  const [config, setConfig] = useState<ProxyConfiguration>({
    quantity: initialConfig?.quantity ?? SLIDER_CONFIG.defaultValue,
    cycle: initialConfig?.cycle ?? "3 months",
    location: initialConfig?.location ?? LOCATIONS[0],
  });

  const updateQuantity = useCallback((quantity: number) => {
    setConfig((prev) => ({ ...prev, quantity }));
  }, []);

  const updateCycle = useCallback((cycle: SubscriptionCycle) => {
    setConfig((prev) => ({ ...prev, cycle }));
  }, []);

  const updateLocation = useCallback((location: Location) => {
    setConfig((prev) => ({ ...prev, location }));
  }, []);

  const pricePerIP = useMemo(
    () => calculatePricePerIP(config.quantity),
    [config.quantity]
  );

  const total = useMemo(() => calculateTotal(config), [config]);

  const errors = useMemo(() => validateConfiguration(config), [config]);

  const isValid = useMemo(() => errors.length === 0, [errors]);

  return {
    config,
    updateQuantity,
    updateCycle,
    updateLocation,
    pricePerIP,
    total,
    errors,
    isValid,
  };
};

export const useDiscountCode = () => {
  const [code, setCode] = useState("");
  const [isApplied, setIsApplied] = useState(false);
  const [discount, setDiscount] = useState(0);

  const applyCode = useCallback((discountCode: string) => {
    const validCodes: Record<string, number> = {
      WELCOME10: 0.1,
      SAVE20: 0.2,
      NEWUSER: 0.15,
    };

    const discountValue = validCodes[discountCode.toUpperCase()];
    if (discountValue) {
      setCode(discountCode);
      setDiscount(discountValue);
      setIsApplied(true);
      return true;
    }
    return false;
  }, []);

  const removeCode = useCallback(() => {
    setCode("");
    setIsApplied(false);
    setDiscount(0);
  }, []);

  return {
    code,
    isApplied,
    discount,
    applyCode,
    removeCode,
  };
};
