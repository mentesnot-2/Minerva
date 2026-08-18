import { Link } from "react-router-dom";
import { Button } from "../components/Button";
import { EmptyState } from "../components/EmptyState";
export function NotFoundPage(){return <EmptyState title="Page not found" description="The requested workspace page does not exist." action={<Link to="/"><Button>Return to overview</Button></Link>} />;}
