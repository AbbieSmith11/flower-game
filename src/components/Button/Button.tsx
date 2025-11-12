import styles from "./Button.module.scss";
import React from "react";
import { FlowerTulipIcon } from "@phosphor-icons/react";

// Button types
export type ButtonTypes = "button" | "submit" | "reset";

// button size
export type ButtonSize = "s" | "m" | "l";

// styling
export type ButtonVariant = "primary" | "secondary";

export interface ButtonProps {
  // Button Types
  type?: ButtonTypes;

  // wordsdisoplayed on button
  label?: string;

  // function onclikc
  onClick?: () => void;

  // if button is disabled
  disabled?: boolean;

  // size
  size?: ButtonSize;

  // if there is an icon and what icon is it
  icon?: boolean;

  // if true place icon after string
  iconEnd?: boolean;

  // style of button
  variant?: ButtonVariant;

  // label for accessibility
  ariaLabel?: string;
}

export const Button: React.FC<ButtonProps> = (props: ButtonProps) => {
  const {
    type = "button",
    label,
    onClick,
    disabled,
    size = "M",
    icon = false,
    iconEnd = false,
    variant = "primary",
    ariaLabel,
  } = props;

  return (
    <button
      type={type}
      onClick={disabled ? undefined : onClick}
      disabled={disabled}
      className={`${styles.button} ${styles[size]} ${styles[variant]}`}
      aria-label={ariaLabel || label}
    >
      {icon ? (
        <>
          {!iconEnd && <FlowerTulipIcon size={32} />}
          {label}
          {iconEnd && <FlowerTulipIcon size={32} />}
        </>
      ) : (
        label
      )}
    </button>
  );
};

export default Button;
