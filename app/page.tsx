import Link from "next/link";

export default function Home() {
  return (
    <main>
      <div>
        <h2>Welcome to My Digital Product Jam Project</h2>

        <p>
          This site presents three assignments created as part of the
          Digital Product Jam course: a React-based game, an API-driven
          art gallery, and a design implementation based on a Figma
          prototype.
        </p>

        <div>
          <h2>Project Sections</h2>

          <p>
            The site includes three pages, each highlighting a different
            component of the project:
          </p>

          <ul>
            <li>
              <strong>Tic-Tac-Toe:</strong> A simple React implementation of the classic X–O game.
              <br />
              <Link href="/tic-tac-toe" className="button-link">
                Go to Tic-Tac-Toe →
              </Link>
            </li>

            <li>
              <strong>Art Gallery:</strong> A gallery that retrieves and displays artwork from the
              Metropolitan Museum API.
              <br />
              <Link href="/art" className="button-link">
                Go to Art Gallery →
              </Link>
            </li>

            <li>
              <strong>Design Page:</strong> A layout implementing a Figma design, adapted for both desktop
              and mobile displays.
              <br />
              <Link href="/design" className="button-link">
                Go to Design Page →
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </main>
  );
}
