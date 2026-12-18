import { useTheme } from "@/app/_theme";
import { OverrideToken } from "antd/es/theme/interface";
import { useMemo } from "react";

export const useOverride = () => {
  const {
    theme: { colors },
  } = useTheme();
  const Override: OverrideToken = useMemo(() => {
    return {
      Button: {
        borderRadius: 8,
        // colorPrimary: colors.buttons.primary.priBtn,
        // colorPrimaryHover: colors.buttons.primary.priBtnHov,
        // colorPrimaryActive: colors.buttons.primary.priBtnAct,
        // colorPrimaryBg: "none",
        // colorActiv: "none",
        // textHoverBg: "transparent",
        // colorBgTextActive: "transparent",
      },
      Form: {
        labelColor: colors.Form.label,
        labelHeight: 24,
        labelRequiredMarkColor: colors.Form.reqIcon,
              },
      Input: {
        hoverBorderColor: colors.Inputs.borderHov,
        activeBorderColor: colors.Inputs.borderFocus,
      },
      Select: {
        hoverBorderColor: colors.Select.borderHov,
        activeBorderColor: colors.Select.borderFocus
      }
    };
  }, [colors]);

  return Override;
};
