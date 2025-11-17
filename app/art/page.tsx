import { getArtData } from "./utils";
import styles from "./page.module.css";

export default async function Art() {
  const departmentId = "3"; // Selected department ID (Paintings)
  const count = 6; // Number of artworks to display

  try {
    // Fetch department list to get department name
    const depRes = await fetch(
      "https://collectionapi.metmuseum.org/public/collection/v1/departments"
    );
    if (!depRes.ok) throw new Error("Failed to fetch departments list");
    const depData = await depRes.json();

    const department = depData.departments.find(
      (d: any) => d.departmentId.toString() === departmentId
    );

    const departmentName = department
      ? department.displayName
      : `Department ${departmentId}`;

    // Fetch artworks from The Met API
    const artItems = await getArtData(departmentId, count);

    // Render artworks grid
    return (
      <main className={styles.container}>
        <h2>The Met Museum – {departmentName}</h2>
        <br />

        <div className={styles.grid}>
          {artItems.map((item: any) => (
            <div key={item.objectID} className={styles.card}>
              <img
                src={item.primaryImageSmall || "/no-image.png"}
                alt={item.title}
                className={styles.image}
              />
              <h3>{item.title || "Untitled"}</h3>

              {item.artistDisplayName && (
                <p>
                  <strong>Artist:</strong> {item.artistDisplayName}
                </p>
              )}

              {item.objectDate && (
                <p>
                  <strong>Year:</strong> {item.objectDate}
                </p>
              )}

              {item.culture && (
                <p>
                  <strong>Culture:</strong> {item.culture}
                </p>
              )}

              {item.medium && (
                <p>
                  <strong>Medium:</strong> {item.medium}
                </p>
              )}

              {item.country && (
                <p>
                  <strong>Country:</strong> {item.country}
                </p>
              )}
            </div>
          ))}
        </div>
      </main>
    );
  } catch (error: any) {
    // Error fallback
    return (
      <main className={styles.error}>
        <h2>⚠️ Error loading art data</h2>
        <p>{error.message || String(error)}</p>
      </main>
    );
  }
}
