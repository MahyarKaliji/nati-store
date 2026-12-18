import { FC } from "react";
import { Props } from "../types";

export const Youtube: FC<Props> = ({
  size = 32,
  className,
  color = "currentColor",
  ...props
}) => {
  const height = (size * 20) / 32;
  return (
    <svg
      width={size}
      height={height}
      viewBox="0 0 32 20"
      color={color}
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <g clipPath="url(#clip0_48_3409)">
        <rect width="32" height="20" rx="4" fill={color} />
        <path
          d="M31.3313 3.12307C30.9633 1.89371 29.8791 0.925646 28.5022 0.597097C26.0067 0 16 0 16 0C16 0 5.99333 0 3.4978 0.597097C2.12102 0.925646 1.03665 1.89371 0.668678 3.12307C0 5.35118 0 10 0 10C0 10 0 14.6488 0.668678 16.8771C1.03665 18.1063 2.12102 19.0743 3.4978 19.403C5.99333 20 16 20 16 20C16 20 26.0067 20 28.5022 19.403C29.8791 19.0743 30.9633 18.1063 31.3313 16.8771C32 14.6488 32 10 32 10C32 10 32 5.35118 31.3313 3.12307Z"
          fill={color}
        />
        <path
          d="M12.7275 14.2227L21.0912 10.0021L12.7275 5.78112V14.2227Z"
          fill="#242424"
        />
      </g>
      <defs>
        <clipPath id="clip0_48_3409">
          <rect width="32" height="20" rx="4" fill={color} />
        </clipPath>
      </defs>
    </svg>
  );
};
