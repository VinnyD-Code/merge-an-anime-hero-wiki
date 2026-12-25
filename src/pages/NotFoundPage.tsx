import { Link } from "react-router-dom";
import { Page } from "../components/Page";

export function NotFoundPage() {
  return (
    <Page title="Page not found">
      <p>
        That page does not exist. Try the search above, or go <Link to="/">home</Link>.
      </p>
    </Page>
  );
}
