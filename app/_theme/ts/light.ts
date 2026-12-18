import { baseColors } from "./baseColors";

const base = baseColors;

const colors = {
  Buttons: {
    primary: {
      priBtn: base.primary,
      priBtnHov: base["Tint-7"],
      priBtnAct: base["Shade-6"],
      priBtnDisBg: base["Tint-2"],
      priBtnDisTxt: base["Tint-6"],
    },
    default: {
      defBtn: base["Gray-9"],
      defBtnHov: base["Gray-8"],
      defBtnAct: base["Gray-10"],
      defBtnDisBg: base["Gray-3"],
      defBtnDisTxt: base["Gray-6"],
    },
  },
  Form: {
    reqIcon: base.Error,
    label: base["Gray-5"],
    labelHover: base["Gray-9"],
    labelFocus: base.black,
    formError: base.Error,
    disabled: base["Gray-4"],
  },
  Inputs: {
    borderHov: base["Gray-9"],
    borderFocus: base.black,
    placeholder: base["Gray-6"],
  },
  Upload: {
    defBorderColor: base["Gray-5"],
    defBgColor: base["Gray-9"],
    errBorderColor: base.Error,
  },
  Select: {
    borderHov: base["Gray-9"],
    borderFocus: base.black,
  },
  Text: {
    primaryText: base.black,
    whiteText: base.white,
  },
};

export const lightColors = { base, ...colors };
