import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, it, expect, vi } from "vitest";
import "@testing-library/jest-dom";
import { axe } from "vitest-axe";

import { Button } from "./Button";

describe("Button component", () => {

  it("renders the button with label text", () => {
    render(<Button label="Click Me!" />);
    const button = screen.getByRole("button", { name: /click me/i });
    expect(button).toBeInTheDocument();
  });

  it("renders with the correct type attribute", () => {
    render(<Button label="Submit" type="submit" />);
    const button = screen.getByRole("button", { name: /submit/i });
    expect(button).toHaveAttribute("type", "submit");
  });

  it("calls onClick when clicked", async () => {
    const handleClick = vi.fn();
    render(<Button label="onClick" onClick={handleClick} />);
    await userEvent.click(screen.getByRole("button", { name: /onclick/i }));
    expect(handleClick).toHaveBeenCalled();
  });

  it("doesnt call onclick when disabled", async () => {
    const handleClick = vi.fn();
    render(<Button label="noClick" onClick={handleClick} disabled={true} />);
    await userEvent.click(screen.getByRole("button", { name: /noclick/i }));
    expect(handleClick).not.toHaveBeenCalled();
  });

  it("renders an accessibly aria-label when label is missing", () => {
    render(<Button ariaLabel="aria button" />);
    const button = screen.getByRole("button", { name: /aria button/i });
    expect(button).toBeInTheDocument();
  });

  it("renders icon before label by default", () => {
    render(<Button label="flower" icon={true} />);
    const button = screen.getByRole("button", { name: /flower/i });
    const icon = button.querySelector("svg");
    expect(button.firstChild).toBe(icon);
  });

  it("renders icon after label when iconEnd is true", () => {
    render(<Button label="flower" icon={true} iconEnd={true} />);
    const button = screen.getByRole("button", { name: /flower/i });
    const icon = button.querySelector("svg");
    expect(button.lastChild).toBe(icon);
  });

  it("applies correct size and variant classes", () => {
    render(<Button label="variants" size="l" variant="secondary" />);
    const button = screen.getByRole("button", { name: /variants/i });
    expect(button.className).toMatch(/l/);
    expect(button.className).toMatch(/secondary/);
  });

  it("is focusable and keyboard accessible", async () => {
    render(<Button label="focusable" />);
    const button = screen.getByRole("button", { name: /focusable/i });
    await userEvent.tab();
    expect(button).toHaveFocus();
  });

  it("is disabled with proper accessibility state", () => {
    render(<Button label="disabled" disabled={true} />);
    const button = screen.getByRole("button", { name: /disabled/i });
    expect(button).toBeDisabled();
  });

  it("has no accessability violations", async () => {
    const { container } = render(<Button label="Accessible button" />)
    const results = await axe(container);
    expect(results.violations).toHaveLength(0);;
  })

});