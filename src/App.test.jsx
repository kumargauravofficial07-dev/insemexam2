import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import "@testing-library/jest-dom";
import App from "./App";

describe("Login Form Testing", () => {

  it("renders username input", () => {
    render(<App />);
    expect(screen.getByPlaceholderText("Enter Username")).toBeInTheDocument();
  });

  it("renders password input", () => {
    render(<App />);
    expect(screen.getByPlaceholderText("Enter Password")).toBeInTheDocument();
  });

  it("renders login button", () => {
    render(<App />);
    expect(screen.getByText("Login")).toBeInTheDocument();
  });

  it("simulates typing in username field", () => {
    render(<App />);
    const usernameInput = screen.getByPlaceholderText("Enter Username");

    fireEvent.change(usernameInput, { target: { value: "gaurav" } });

    expect(usernameInput.value).toBe("gaurav");
  });

  it("simulates login button click", () => {
    render(<App />);

    fireEvent.change(screen.getByPlaceholderText("Enter Username"), {
      target: { value: "gaurav" },
    });

    fireEvent.change(screen.getByPlaceholderText("Enter Password"), {
      target: { value: "1234" },
    });

    fireEvent.click(screen.getByText("Login"));

    expect(screen.getByText("Login Successful")).toBeInTheDocument();
  });

});