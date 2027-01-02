import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import Button from "./Button";

describe("Button", () => {
  it("uses the shared pill button classes", () => {
    render(<Button variant="primary">Send</Button>);
    const button = screen.getByRole("button", { name: "Send" });
    expect(button.className).toContain("button");
    expect(button.className).toContain("button-primary");
    expect(button.className).not.toContain("rounded-lg");
  });
});
