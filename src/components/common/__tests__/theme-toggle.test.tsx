import { render, screen, waitFor } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { ThemeToggle } from "@/components/common/theme-toggle"
import { useThemeStore } from "@/store/theme-store"

describe("ThemeToggle", () => {
  beforeEach(() => {
    localStorage.clear()
    useThemeStore.setState({ theme: "light" })
  })

  it("toggles theme store from light to dark on click", async () => {
    render(<ThemeToggle />)

    const button = screen.getByRole("button", { name: /toggle theme/i })

    // Wait for mounted state (icon svg appears)
    await waitFor(() => {
      expect(button.querySelector("svg")).not.toBeNull()
    })

    await userEvent.click(button)

    expect(useThemeStore.getState().theme).toBe("dark")
  })
})