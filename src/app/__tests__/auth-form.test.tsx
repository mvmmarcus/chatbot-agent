import { render, screen } from "@testing-library/react";
import { userEvent } from "@testing-library/user-event";
import { AuthForm } from "@/components/auth-form";

const onSubmit = jest.fn();

describe("AuthForm Component", () => {
  test("renders correctly", () => {
    render(
      <AuthForm
        title="Sign in form"
        description="Add your credentials"
        onSubmit={onSubmit}
      />
    );

    const emailInput = screen.getByLabelText("Email");
    const passwordInput = screen.getByLabelText("Password");

    expect(screen.getByText("Sign in form")).toBeInTheDocument();
    expect(screen.getByText("Add your credentials")).toBeInTheDocument();
    expect(emailInput).toBeInTheDocument();
    expect(passwordInput).toBeInTheDocument();
  });

  test("renders with sign-up type", () => {
    render(
      <AuthForm
        type="sign-up"
        title="Sign up form"
        description="Add your credentials"
        onSubmit={onSubmit}
      />
    );

    expect(screen.getByText("Sign up form")).toBeInTheDocument();
    expect(screen.getByText("Add your credentials")).toBeInTheDocument();
  });

  test("calls onSubmit when form is submitted", async () => {
    render(
      <AuthForm
        title="Sign in form"
        description="Add your credentials"
        onSubmit={onSubmit}
      />
    );

    const emailInput = screen.getByLabelText("Email");
    const passwordInput = screen.getByLabelText("Password");

    await userEvent.type(emailInput, "test@gmail.com");
    await userEvent.type(passwordInput, "12345678");

    await userEvent.click(screen.getByText("Sign in"));

    expect(onSubmit).toHaveBeenCalled();
  });
});
