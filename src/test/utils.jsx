import { render } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";

// For components that contain links.
export function renderWithRouter(ui, { route = "/" } = {}) {
  return render(<MemoryRouter initialEntries={[route]}>{ui}</MemoryRouter>);
}
