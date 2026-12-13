// 1. Home page (Server Component)
import Link from "next/link";
import { student, MAX_CREDITS, MAX_SEATS } from "./data";

export default function RegistrationHomePage() {
  return (
    <main className="reg-main">
      <h1>Welcome, {student.name}</h1>
      <p>Student ID: {student.id}</p>
      <p>Completed courses: {student.completed.join(", ")}</p>

      <h2>Registration Rules</h2>
      <ol>
        <li>No duplicate: you cannot take the same course twice.</li>
        <li>Prerequisite: every prerequisite must be completed.</li>
        <li>Seat limit: a course can have at most {MAX_SEATS} students.</li>
        <li>Credit limit: total credits must be {MAX_CREDITS} or less.</li>
      </ol>

      <Link
        href={"/registration/register"}
        className="btn btn-start"
      >
        Start Registration
      </Link>
    </main>
  );
}
