// Fetches artworks from The Met Museum API
export async function getArtData(departmentId: string, count: number) {
  try {
    // Get all object IDs from the selected department
    const res = await fetch(
      `https://collectionapi.metmuseum.org/public/collection/v1/objects?departmentIds=${departmentId}`
    );
    if (!res.ok) throw new Error("Failed to fetch object IDs");
    const data = await res.json();

    if (!data.objectIDs || data.objectIDs.length === 0) {
      throw new Error("No artworks found for this department.");
    }

    // Select a random subset of artworks
    const randomIds = data.objectIDs
      .sort(() => 0.5 - Math.random())
      .slice(0, count);

    // Fetch details for each artwork
    const artItems = await Promise.all(
      randomIds.map(async (id: number) => {
        const itemRes = await fetch(
          `https://collectionapi.metmuseum.org/public/collection/v1/objects/${id}`
        );
        if (!itemRes.ok) throw new Error(`Failed to fetch item ${id}`);
        return itemRes.json();
      })
    );

    return artItems;
  } catch (error) {
    console.error("Error in getArtData:", error);
    throw error;
  }
}
