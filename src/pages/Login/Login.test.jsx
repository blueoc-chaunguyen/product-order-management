import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import React from "react";
import { MemoryRouter } from "react-router-dom";
import { AuthProvider } from "../../state/AuthContext";
import Login from "./Login";

test("login form validates email in real-time", async () => {
  const user = userEvent.setup();

  render(
    <MemoryRouter>
      <AuthProvider>
        <Login />
      </AuthProvider>
    </MemoryRouter>
  );

  const email = screen.getByLabelText("Email");
  await user.clear(email);
  await user.type(email, "bad");
  await user.tab();

  expect(screen.getByText("Email is invalid.")).toBeInTheDocument();
  expect(screen.getByRole("button", { name: /sign in/i })).toBeDisabled();
});

