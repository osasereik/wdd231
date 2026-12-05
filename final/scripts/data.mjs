export async function getDishes() {
  try {
    const response = await fetch("data/dishes.json");
    if (!response.ok) {
      throw new Error(`HTTP error: ${response.status}`);
    }
    return await response.json();
  } catch (error) {
    console.error("Could not load dishes:", error);
    return [];
  }
}
